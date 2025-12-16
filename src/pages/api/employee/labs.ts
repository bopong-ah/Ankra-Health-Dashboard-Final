import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userBiometricRepository = AppDataSource.getRepository(UserBiometric);
    
    // Get all lab results for user (assuming userId 1 for demo)
    const labs = await userBiometricRepository.find({
      where: { userId: 1 },
      order: { createdWhen: 'DESC' }
    });

    const labResults = labs.map(lab => ({
      id: lab.id,
      testDate: lab.createdWhen,
      totalTests: Object.keys(lab).filter(key => 
        typeof lab[key as keyof UserBiometric] === 'number' && 
        !['id', 'userId'].includes(key)
      ).length,
      status: 'Complete'
    }));

    res.status(200).json(labResults);
  } catch (error) {
    console.error('Error fetching lab results:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}