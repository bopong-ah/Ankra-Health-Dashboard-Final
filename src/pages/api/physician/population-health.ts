import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { HealthScore } from '../../../entity/HealthScore';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository(User);
    const healthScoreRepo = AppDataSource.getRepository(HealthScore);

    // Get total patients
    const totalPatients = await userRepo.count();

    // Get latest health scores for average calculation
    const avgHealthScore = await healthScoreRepo
      .createQueryBuilder('hs')
      .select('AVG(hs.overallScore)', 'avg')
      .where('hs.overallScore IS NOT NULL')
      .getRawOne();

    // Count high risk patients (health score < 60)
    const highRiskPatients = await healthScoreRepo
      .createQueryBuilder('hs')
      .where('hs.overallScore < :score', { score: 60 })
      .getCount();

    // Calculate improving trend (simplified - patients with recent scores > 70)
    const improvingTrend = await healthScoreRepo
      .createQueryBuilder('hs')
      .where('hs.overallScore > :score', { score: 70 })
      .andWhere('hs.createdWhen > :date', { 
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) 
      })
      .getCount();

    res.status(200).json({
      totalPatients,
      avgHealthScore: Math.round(parseFloat(avgHealthScore?.avg || '0') * 10) / 10,
      highRiskPatients,
      improvingTrend
    });

  } catch (error) {
    console.error('Population health API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}