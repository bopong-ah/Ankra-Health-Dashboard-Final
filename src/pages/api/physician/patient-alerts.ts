import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { UserBiometric } from '../../../entity/UserBiometric';
import { UserInfo } from '../../../entity/UserInfo';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository(User);
    const biometricRepo = AppDataSource.getRepository(UserBiometric);

    // Get users with critical biomarker values
    const criticalAlerts = await biometricRepo
      .createQueryBuilder('ub')
      .leftJoinAndSelect('ub.user', 'user')
      .leftJoinAndSelect('user.userInfo', 'userInfo')
      .where('ub.hemoglobinA1c >= :hba1c', { hba1c: 6.5 })
      .orWhere('ub.totalCholesterol >= :chol', { chol: 240 })
      .orWhere('ub.glucose > :glucose', { glucose: 126 })
      .orderBy('ub.createdWhen', 'DESC')
      .limit(20)
      .getMany();

    // Get users missing recent biometric data
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const missingData = await userRepo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.userInfo', 'userInfo')
      .leftJoin('user.biometrics', 'biometrics', 'biometrics.createdWhen > :date', { date: thirtyDaysAgo })
      .where('biometrics.id IS NULL')
      .limit(10)
      .getMany();

    const recentAnomalies = [
      ...criticalAlerts.map(alert => ({
        patientId: `${alert.user.userInfo?.firstName} ${alert.user.userInfo?.lastName}`,
        issue: alert.hemoglobinA1c && alert.hemoglobinA1c >= 6.5 ? `HbA1c ${alert.hemoglobinA1c}% detected` :
               alert.totalCholesterol && alert.totalCholesterol >= 240 ? `Total cholesterol ${alert.totalCholesterol}` :
               `Glucose ${alert.glucose} mg/dL`,
        severity: 'High' as const
      })),
      ...missingData.map(user => ({
        patientId: `${user.userInfo?.firstName} ${user.userInfo?.lastName}`,
        issue: 'Missing biometric data',
        severity: 'Low' as const
      }))
    ];

    res.status(200).json({
      anomaliesDetected: recentAnomalies.length,
      criticalAlerts: criticalAlerts.length,
      routineFlags: missingData.length,
      recentAnomalies: recentAnomalies.slice(0, 15)
    });

  } catch (error) {
    console.error('Patient alerts API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}