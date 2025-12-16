import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../../data-source';
import { UserBiometric } from '../../../../entity/UserBiometric';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const { id } = req.query;
    
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    const labData = await biometricRepository.findOne({
      where: { id: Number(id) }
    });
    
    if (!labData) {
      return res.status(404).json({ error: 'Lab data not found' });
    }
    
    return res.status(200).json(labData);
    
  } catch (error) {
    console.error('Error fetching lab data:', error);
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