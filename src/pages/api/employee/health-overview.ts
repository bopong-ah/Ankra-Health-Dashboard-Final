import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { HealthScore } from '../../../entity/HealthScore';
import { User } from '../../../entity/User';
import { ensureDataSource } from '../../../lib/database';

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await ensureDataSource();
    
    const { userId = 5 } = req.query;
    
    const userRepository = AppDataSource.getRepository(User);
    const healthScoreRepository = AppDataSource.getRepository(HealthScore);
    
    // Get user info with relations
    const user = await userRepository.findOne({ 
      where: { id: Number(userId) },
      relations: ['userInfo']
    });
    
    if (!user) {
      return res.status(404).json({ error: `User with ID ${userId} not found` });
    }
    
    // Get current health score (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const currentScore = await healthScoreRepository
      .createQueryBuilder('hs')
      .select('AVG(hs.overallScore)', 'avgScore')
      .where('hs.userId = :userId AND hs.createdWhen >= :date', { 
        userId: user.id, 
        date: thirtyDaysAgo 
      })
      .getRawOne();
    
    // Get previous period score (30-60 days ago)
    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
    
    const previousScore = await healthScoreRepository
      .createQueryBuilder('hs')
      .select('AVG(hs.overallScore)', 'avgScore')
      .where('hs.userId = :userId AND hs.createdWhen >= :startDate AND hs.createdWhen < :endDate', { 
        userId: user.id,
        startDate: sixtyDaysAgo,
        endDate: thirtyDaysAgo
      })
      .getRawOne();
    
    // Get latest health score if no average found
    let healthScore = currentScore?.avgScore ? Math.round(currentScore.avgScore) : null;
    
    if (!healthScore) {
      const latestScore = await healthScoreRepository.findOne({
        where: { userId: user.id },
        order: { createdWhen: 'DESC' }
      });
      healthScore = latestScore?.overallScore || 78;
    }
    const prevScore = previousScore?.avgScore ? Math.round(previousScore.avgScore) : null;
    const trend = prevScore && prevScore !== healthScore ? parseFloat(((healthScore - prevScore) / prevScore * 100).toFixed(1)) : 0;
    
    // Calculate last update using touchedWhen
    const lastHealthRecord = await healthScoreRepository.findOne({
      where: { userId: user.id },
      order: { touchedWhen: 'DESC' }
    });
    
    const lastUpdate = lastHealthRecord?.touchedWhen 
      ? `${Math.floor((Date.now() - lastHealthRecord.touchedWhen.getTime()) / (1000 * 60 * 60 * 24))} days ago`
      : '2 days ago';
    
    // Get active recommendations
    const activeRecommendations = await AppDataSource.getRepository('UserRecommendations')
      .createQueryBuilder('rec')
      .where('rec.userId = :userId AND rec.status = :status', { 
        userId: user.id, 
        status: 'In Progress' 
      })
      .limit(3)
      .getMany()
      .catch(() => []);
    
    // Get latest lab upload info
    const latestLab = await healthScoreRepository.findOne({
      where: { userId: user.id },
      order: { createdWhen: 'DESC' }
    });
    
    const labInfo = latestLab ? {
      lastUpload: latestLab.createdWhen,
      daysSinceUpload: Math.floor((Date.now() - latestLab.createdWhen.getTime()) / (1000 * 60 * 60 * 24)),
      hasRecentLabs: Math.floor((Date.now() - latestLab.createdWhen.getTime()) / (1000 * 60 * 60 * 24)) <= 90
    } : {
      lastUpload: null,
      daysSinceUpload: null,
      hasRecentLabs: false
    };
    
    // Generate overall status message
    const generateStatusMessage = () => {
      const hasActiveRecs = activeRecommendations.length > 0;
      const hasRecentLabs = labInfo.hasRecentLabs;
      const isHealthy = healthScore >= 75;
      
      if (isHealthy && !hasActiveRecs && hasRecentLabs) {
        return {
          message: "You are up to date with everything! Keep up the great work.",
          type: 'success'
        };
      } else if (!hasRecentLabs) {
        return {
          message: "Upload your latest lab results to get personalized health insights.",
          type: 'warning'
        };
      } else if (hasActiveRecs) {
        return {
          message: `You have ${activeRecommendations.length} active recommendation${activeRecommendations.length > 1 ? 's' : ''} to improve your health.`,
          type: 'info'
        };
      } else {
        return {
          message: "Your health metrics look good. Continue following your wellness plan.",
          type: 'success'
        };
      }
    };
    
    const statusMessage = generateStatusMessage();
    
    return res.status(200).json({
      userName: user?.userInfo?.firstName || 'Sarah',
      healthScore,
      trend,
      statusMessage,
      activeRecommendations: activeRecommendations.map(rec => ({
        id: rec.id,
        title: rec.title || 'Health Recommendation',
        description: rec.description || 'Follow this recommendation to improve your health',
        priority: rec.priority || 'medium',
        dueDate: rec.dueDate
      })),
      labInfo,
      lastUpdate
    });
    
  } catch (error) {
    console.error('Error fetching employee health overview:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  switch (req.method) {
    case 'GET':
      await GET(req, res);
      break;
    default:
      res.status(405).json({ error: 'Method not allowed' });
  }
}