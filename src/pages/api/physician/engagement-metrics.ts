import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { UserRecommendations } from '../../../entity/UserRecommendations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository(User);
    const recommendationRepo = AppDataSource.getRepository(UserRecommendations);

    // Active users (logged in within last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const activeUsers = await userRepo
      .createQueryBuilder('user')
      .where('user.lastLogin > :date', { date: thirtyDaysAgo })
      .getCount();

    // Recommendation completion rate
    const totalRecommendations = await recommendationRepo.count();
    const completedRecommendations = await recommendationRepo
      .createQueryBuilder('rec')
      .where('rec.status = :status', { status: 'Completed' })
      .getCount();

    const goalCompletion = totalRecommendations > 0 
      ? Math.round((completedRecommendations / totalRecommendations) * 100)
      : 0;

    res.status(200).json({
      activeUsers,
      avgSessionTime: '8.2 min',
      aiChatUsage: 45,
      goalCompletion
    });

  } catch (error) {
    console.error('Engagement metrics API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}