import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { HealthScore } from '../../../entity/HealthScore';
import { UserBiometric } from '../../../entity/UserBiometric';
import { UserRecommendations } from '../../../entity/UserRecommendations';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const userRepository = AppDataSource.getRepository(User);
    const healthScoreRepository = AppDataSource.getRepository(HealthScore);
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    const recommendationRepository = AppDataSource.getRepository(UserRecommendations);
    
    // Total Users
    const totalUsers = await userRepository.count();
    
    // Active Users (logged in within last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const activeUsers = await userRepository
      .createQueryBuilder('user')
      .where('user.lastLogin > :date', { date: thirtyDaysAgo })
      .getCount();
    
    // Average Health Score
    const avgHealthScore = await healthScoreRepository
      .createQueryBuilder('hs')
      .select('AVG(hs.overallScore)', 'avg')
      .getRawOne();
    
    // High Risk Users (health score < 50)
    const highRiskUsers = await healthScoreRepository
      .createQueryBuilder('hs')
      .select('COUNT(DISTINCT hs.userId)', 'count')
      .where('hs.overallScore < 50')
      .getRawOne();
    
    // Get engagement breakdown data (30 days)
    const biometricUploads = await biometricRepository
      .createQueryBuilder('bio')
      .select('COUNT(DISTINCT bio.userId)', 'count')
      .where('bio.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    const questionnaireCompletions = await AppDataSource.getRepository('UserQuestionnaire')
      .createQueryBuilder('q')
      .select('COUNT(DISTINCT q.userId)', 'count')
      .where('q.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    const recommendationInteractions = await recommendationRepository
      .createQueryBuilder('r')
      .select('COUNT(DISTINCT r.userId)', 'count')
      .where('r.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    const appLogins = await userRepository
      .createQueryBuilder('user')
      .select('COUNT(DISTINCT user.id)', 'count')
      .where('user.lastLogin >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    // Calculate average engagement across all types
    const biometricRate = Math.round((parseInt(biometricUploads?.count || '0') / totalUsers) * 100);
    const questionnaireRate = Math.round((parseInt(questionnaireCompletions?.count || '0') / totalUsers) * 100);
    const recommendationRate = Math.round((parseInt(recommendationInteractions?.count || '0') / totalUsers) * 100);
    const loginRate = Math.round((parseInt(appLogins?.count || '0') / totalUsers) * 100);
    
    const engagementRate = Math.round((biometricRate + questionnaireRate + recommendationRate + loginRate) / 4);
    
    // Critical Risk Users (health score < 40)
    const criticalRiskUsers = await healthScoreRepository
      .createQueryBuilder('hs')
      .select('COUNT(DISTINCT hs.userId)', 'count')
      .where('hs.overallScore < 40')
      .getRawOne();
    
    // Users needing attention (high risk + no recent activity)
    const inactiveHighRisk = await healthScoreRepository
      .createQueryBuilder('hs')
      .leftJoin('users', 'u', 'u.id = hs.userId')
      .select('COUNT(DISTINCT hs.userId)', 'count')
      .where('hs.overallScore < 50')
      .andWhere('(u.lastLogin IS NULL OR u.lastLogin <= :date)', { date: thirtyDaysAgo })
      .getRawOne();
    const highRiskCount = parseInt(highRiskUsers?.count || '0');
    const criticalRiskCount = parseInt(criticalRiskUsers?.count || '0');
    const needsAttentionCount = parseInt(inactiveHighRisk?.count || '0');
    
    const metrics = {
      totalEmployees: {
        value: totalUsers,
        label: 'Total Employees',
        trend: 2.3,
        insight: 'Company workforce size'
      },
      engagementRate: {
        value: `${engagementRate}%`,
        label: 'Health Engagement',
        trend: 5.2,
        insight: 'Average engagement (last 30 days)'
      },
      avgHealthScore: {
        value: Math.round(avgHealthScore?.avg || 72),
        label: 'Avg Health Score',
        trend: 3.1,
        insight: 'Overall workforce health'
      },
      highRiskEmployees: {
        value: highRiskCount,
        label: 'High Risk Employees',
        trend: -8.5,
        insight: 'Health score below 50'
      },
      needsIntervention: {
        value: criticalRiskCount,
        label: 'Need Intervention',
        trend: -12.3,
        insight: 'Health score below 40'
      }
    };
    
    return res.status(200).json({ 
      metrics,
      summary: {
        totalEmployees: totalUsers,
        engagementRate,
        avgHealthScore: Math.round(avgHealthScore?.avg || 72),
        riskDistribution: {
          low: totalUsers - highRiskCount,
          high: highRiskCount - criticalRiskCount,
          critical: criticalRiskCount
        }
      }
    });
    
  } catch (error) {
    console.error('Error fetching employer metrics:', error);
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