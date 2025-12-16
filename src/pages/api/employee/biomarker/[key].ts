import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../../data-source';
import { UserBiometric } from '../../../../entity/UserBiometric';
import { BIOMARKER_RANGES, getBiomarkerStatus } from '../../../../config/biomarkerRanges';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('=== BIOMARKER API ENDPOINT HIT ===', req.url, req.query);
  
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { key, userId = 1 } = req.query;
    console.log('API called with key:', key, 'userId:', userId);
    
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    
    const biometrics = await biometricRepository.find({
      where: { userId: Number(userId) },
      order: { createdWhen: 'DESC' }
    });
    
    console.log('Found biometrics:', biometrics.length);

    // Filter records that have this biomarker (remove 3-month restriction for now)
    const biomarkerHistory = biometrics
      .filter(bio => {
        const value = bio[key as keyof UserBiometric] as number;
        const hasValue = value !== null && value !== undefined;
        console.log(`Biomarker ${key} in record ${bio.id}:`, value, 'hasValue:', hasValue);
        return hasValue;
      })
      .slice(0, 10) // Take last 10 records instead of 3 months
      .map(bio => ({
        date: new Date(bio.createdWhen).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: bio[key as keyof UserBiometric] as number,
        labId: bio.id
      }))
      .reverse(); // Oldest first for trend display
      
    console.log('Biomarker history:', biomarkerHistory);

    const range = BIOMARKER_RANGES[key as string];
    if (!range || biomarkerHistory.length === 0) {
      return res.status(404).json({ message: 'Biomarker not found or no data available' });
    }

    const latest = biomarkerHistory[biomarkerHistory.length - 1];
    const trend = biomarkerHistory.length > 1 ? 
      (latest.value > biomarkerHistory[0].value ? 'up' : 
       latest.value < biomarkerHistory[0].value ? 'down' : 'stable') : 'stable';

    const biomarker = {
      name: range.name,
      value: latest.value.toString(),
      unit: range.unit,
      status: getBiomarkerStatus(key as string, latest.value),
      lastTest: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      normalRange: `${range.normalMin}-${range.normalMax} ${range.unit}`,
      trend,
      history: biomarkerHistory
    };

    res.status(200).json(biomarker);
  } catch (error) {
    console.error('Error fetching biomarker history:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}