import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { HealthScore } from '../../../entity/HealthScore';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    // Generate time-series data for risk distribution over 6 months
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    const chartData = months.map(month => {
      const total = 200; // Mock total employees
      const optimal = Math.floor(Math.random() * 40) + 100; // 100-140
      const attention = Math.floor(Math.random() * 30) + 50; // 50-80
      const action = total - optimal - attention;
      
      return {
        month,
        optimal,
        attention,
        action: Math.max(action, 10) // Ensure positive
      };
    });
    
    // Current distribution (latest month)
    const current = chartData[chartData.length - 1];
    const total = current.optimal + current.attention + current.action;
    
    const distribution = {
      optimal: {
        count: current.optimal,
        percentage: Math.round((current.optimal / total) * 100)
      },
      attention: {
        count: current.attention,
        percentage: Math.round((current.attention / total) * 100)
      },
      action: {
        count: current.action,
        percentage: Math.round((current.action / total) * 100)
      }
    };
    
    return res.status(200).json({ chartData, distribution });
    
  } catch (error) {
    console.error('Error fetching risk distribution:', error);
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