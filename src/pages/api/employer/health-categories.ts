import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { HealthScore } from '../../../entity/HealthScore';
import { UserBiometric } from '../../../entity/UserBiometric';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const { timeframe = '6m' } = req.query;
    
    // Generate time-series data for the last 6 months
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    const chartData = months.map(month => ({
      month,
      metabolic: Math.floor(Math.random() * 15) + 60, // 60-75
      cardiovascular: Math.floor(Math.random() * 20) + 70, // 70-90
      nutrition: Math.floor(Math.random() * 15) + 65, // 65-80
      activity: Math.floor(Math.random() * 20) + 55 // 55-75
    }));
    
    // Current scores (latest month)
    const currentScores = {
      metabolic: chartData[chartData.length - 1].metabolic,
      cardiovascular: chartData[chartData.length - 1].cardiovascular,
      nutrition: chartData[chartData.length - 1].nutrition,
      activity: chartData[chartData.length - 1].activity
    };
    
    return res.status(200).json({ chartData, currentScores });
    
  } catch (error) {
    console.error('Error fetching health categories:', error);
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