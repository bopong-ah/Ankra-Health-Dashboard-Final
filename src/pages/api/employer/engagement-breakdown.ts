import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { UserBiometric } from '../../../entity/UserBiometric';
import { UserRecommendations } from '../../../entity/UserRecommendations';
import { UserQuestionnaire } from '../../../entity/UserQuestionnaire';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const userRepository = AppDataSource.getRepository(User);
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    const recommendationRepository = AppDataSource.getRepository(UserRecommendations);
    const questionnaireRepository = AppDataSource.getRepository(UserQuestionnaire);
    
    const totalUsers = await userRepository.count();
    
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    // Biometric data uploads (last 30 days)
    const biometricUploads = await biometricRepository
      .createQueryBuilder('bio')
      .select('COUNT(DISTINCT bio.userId)', 'count')
      .where('bio.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    // Questionnaire completions (last 30 days)
    const questionnaireCompletions = await questionnaireRepository
      .createQueryBuilder('q')
      .select('COUNT(DISTINCT q.userId)', 'count')
      .where('q.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    // Recommendation interactions (last 30 days)
    const recommendationInteractions = await recommendationRepository
      .createQueryBuilder('r')
      .select('COUNT(DISTINCT r.userId)', 'count')
      .where('r.createdWhen >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    // App logins (last 30 days)
    const appLogins = await userRepository
      .createQueryBuilder('user')
      .select('COUNT(DISTINCT user.id)', 'count')
      .where('user.lastLogin >= :date', { date: thirtyDaysAgo })
      .getRawOne();
    
    const biometricCount = parseInt(biometricUploads?.count || '0');
    const questionnaireCount = parseInt(questionnaireCompletions?.count || '0');
    const recommendationCount = parseInt(recommendationInteractions?.count || '0');
    const loginCount = parseInt(appLogins?.count || '0');
    
    const engagementTypes = [
      {
        name: 'Lab Data Uploads',
        count: biometricCount,
        percentage: Math.round((biometricCount / totalUsers) * 100)
      },
      {
        name: 'Health Assessments',
        count: questionnaireCount,
        percentage: Math.round((questionnaireCount / totalUsers) * 100)
      },
      {
        name: 'Recommendation Actions',
        count: recommendationCount,
        percentage: Math.round((recommendationCount / totalUsers) * 100)
      },
      {
        name: 'App Usage',
        count: loginCount,
        percentage: Math.round((loginCount / totalUsers) * 100)
      }
    ];
    
    // Calculate users with any engagement
    const activeUsers = Math.min(totalUsers, Math.max(biometricCount, questionnaireCount, recommendationCount, loginCount));
    const inactiveUsers = totalUsers - activeUsers;
    
    return res.status(200).json({
      types: engagementTypes,
      summary: {
        active: activeUsers,
        inactive: inactiveUsers,
        total: totalUsers
      }
    });
    
  } catch (error) {
    console.error('Error fetching engagement breakdown:', error);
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