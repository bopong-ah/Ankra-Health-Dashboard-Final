import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';
import { BIOMARKER_RANGES, getBiomarkerStatus } from '../../../config/biomarkerRanges';
import { ensureDataSource } from '../../../lib/database';

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await ensureDataSource();
    
    const { userId = 56 } = req.query;
    
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    
    // Get latest 3 biometric records for history
    const biometrics = await biometricRepository.find({
      where: { userId: Number(userId) },
      order: { createdWhen: 'DESC' },
      take: 3
    });
    
    if (biometrics.length === 0) {
      // Fallback to any user's data if requested user has none
      const fallbackBiometrics = await biometricRepository.find({
        order: { createdWhen: 'DESC' },
        take: 3
      });
      biometrics.push(...fallbackBiometrics);
    }
    
    const latest = biometrics[0];
    if (!latest) {
      return res.status(404).json({ error: 'No biometric data found' });
    }
    
    const createBiomarker = (biomarkerKey: string, value: number | null) => {
      if (!value) return null;
      
      const range = BIOMARKER_RANGES[biomarkerKey];
      if (!range) return null;
      
      const history = biometrics.map((bio) => ({
        date: new Date(bio.createdWhen).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: getBiomarkerValue(bio, biomarkerKey) || value,
        labId: bio.id
      })).reverse();
      
      let status = 'normal';
      const optimalMin = range.idealMin || range.normalMin;
      const optimalMax = range.idealMax || range.normalMax;
      
      if (value < range.low) {
        status = 'critically low';
      } else if (value < optimalMin) {
        status = 'below optimal';
      } else if (value >= optimalMin && value <= optimalMax) {
        status = 'optimal';
      } else if (value > optimalMax && value < range.high) {
        status = 'above optimal';
      } else if (value >= range.high) {
        status = 'critically high';
      }
      
      // Special handling for HDL where higher is better
      if (biomarkerKey === 'hdl') {
        if (value < range.low) status = 'critically low';
        else if (value < optimalMin) status = 'below optimal';
        else status = 'optimal';
      }
      
      const trend = history.length > 1 ? 
        (history[history.length - 1].value > history[0].value ? 'up' : 
         history[history.length - 1].value < history[0].value ? 'down' : 'stable') : 'stable';
      
      return {
        name: range.name,
        value: value.toString(),
        unit: range.unit,
        currentValue: value,
        status,
        lastTest: new Date(latest.createdWhen).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        trend,
        category: getCategoryForBiomarker(range.name),
        ranges: (() => {
          const optimalMin = range.idealMin || range.normalMin;
          const optimalMax = range.idealMax || range.normalMax;
          
          // Calculate smart zoom range based on current value and optimal zones
          const minRelevant = Math.min(value * 0.7, optimalMin * 0.8);
          const maxRelevant = Math.max(value * 1.3, optimalMax * 1.2, range.high);
          
          return {
            low: Math.max(0, minRelevant),
            optimalMin,
            optimalMax,
            high: maxRelevant
          };
        })(),
        normalRange: `${range.normalMin}-${range.normalMax} ${range.unit}`,
        history
      };
    };
    
    const getBiomarkerValue = (bio: UserBiometric, biomarkerKey: string): number | null => {
      return bio[biomarkerKey as keyof UserBiometric] as number | null;
    };
    
    const getCategoryForBiomarker = (name: string): string => {
      if (['Total Cholesterol', 'HDL Cholesterol', 'LDL Cholesterol', 'Triglycerides'].includes(name)) {
        return 'Heart Health';
      }
      if (['eGFR'].includes(name)) {
        return 'Kidney Function';
      }
      return 'Metabolic';
    };
    
    // Get all available biomarkers from the latest record
    const allBiomarkerKeys = Object.keys(BIOMARKER_RANGES);
    const biomarkers = allBiomarkerKeys
      .map(key => createBiomarker(key, latest[key as keyof UserBiometric] as number | null))
      .filter(Boolean);
    
    return res.status(200).json({ biomarkers });
    
  } catch (error) {
    console.error('Error fetching biomarkers:', error);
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