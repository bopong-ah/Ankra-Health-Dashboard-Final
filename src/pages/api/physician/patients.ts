import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';
import { BIOMARKER_RANGES, getBiomarkerStatus } from '../../../config/biomarkerRanges';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    
    // Get latest biometric data for each user
    const latestBiometrics = await biometricRepository
      .createQueryBuilder('ub')
      .distinctOn(['ub.userId'])
      .orderBy('ub.userId')
      .addOrderBy('ub.createdWhen', 'DESC')
      .getMany();

    const patients = latestBiometrics.map(biometric => {
      // Calculate health score based on biomarkers
      let totalScore = 0;
      let scoreCount = 0;
      
      const biomarkerKeys = ['totalCholesterol', 'hdl', 'ldl', 'triglycerides', 'glucose', 'hemoglobinA1c'];
      
      biomarkerKeys.forEach(key => {
        const value = biometric[key as keyof UserBiometric] as number | null;
        if (value !== null && BIOMARKER_RANGES[key]) {
          const range = BIOMARKER_RANGES[key];
          const optimalMin = range.idealMin || range.normalMin;
          const optimalMax = range.idealMax || range.normalMax;
          
          let score = 100;
          if (value < range.low || value >= range.high) {
            score = 30;
          } else if (value < optimalMin || value > optimalMax) {
            score = 60;
          }
          
          totalScore += score;
          scoreCount++;
        }
      });
      
      const healthScore = scoreCount > 0 ? Math.round(totalScore / scoreCount) : 75;
      
      // Determine risk level
      let riskLevel = 'low';
      if (healthScore < 60) riskLevel = 'high';
      else if (healthScore < 80) riskLevel = 'medium';
      
      // Count alerts (biomarkers outside normal ranges)
      let alerts = 0;
      biomarkerKeys.forEach(key => {
        const value = biometric[key as keyof UserBiometric] as number | null;
        const status = getBiomarkerStatus(key, value);
        if (status === 'high' || status === 'low') {
          alerts++;
        }
      });
      
      // Get key biomarker values for display
      const keyBiomarkers = {
        cholesterol: biometric.totalCholesterol,
        a1c: biometric.hemoglobinA1c,
        glucose: biometric.glucose,
        creatinine: biometric.creatinine,
        hdl: biometric.hdl,
        ldl: biometric.ldl
      };
      
      // Determine conditions based on biomarkers
      const conditions = [];
      if (biometric.totalCholesterol && biometric.totalCholesterol > 240) {
        conditions.push('High Cholesterol');
      }
      if (biometric.hemoglobinA1c && biometric.hemoglobinA1c >= 6.5) {
        conditions.push('Type 2 Diabetes');
      } else if (biometric.hemoglobinA1c && biometric.hemoglobinA1c >= 5.7) {
        conditions.push('Pre-diabetes');
      }
      if (biometric.creatinine && biometric.creatinine > 1.3) {
        conditions.push('Kidney Dysfunction');
      }
      if (biometric.hdl && biometric.hdl < 40) {
        conditions.push('Low HDL');
      }
      
      // Generate realistic patient names
      const firstNames = ['Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'Robert', 'Jennifer', 'James', 'Maria', 'William', 'Amanda', 'Christopher', 'Jessica', 'Daniel', 'Michelle', 'Kevin', 'Rachel', 'Thomas', 'Nicole', 'Mark', 'Stephanie', 'Brian', 'Laura', 'Gregory', 'Samantha'];
      const lastNames = ['Johnson', 'Chen', 'Rodriguez', 'Thompson', 'Park', 'Wilson', 'Martinez', 'Anderson', 'Garcia', 'Brown', 'Taylor', 'Lee', 'White', 'Harris', 'Clark', 'Lewis', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Lopez', 'Hill', 'Scott'];
      
      const firstName = firstNames[biometric.userId % firstNames.length];
      const lastName = lastNames[Math.floor(biometric.userId / firstNames.length) % lastNames.length];
      
      return {
        id: `PT-${biometric.userId.toString().padStart(4, '0')}`,
        name: `${firstName} ${lastName}`,
        age: Math.floor(Math.random() * 40) + 25, // Random age for demo
        healthScore,
        riskLevel,
        lastLabDate: new Date(biometric.createdWhen).toISOString().split('T')[0],
        conditions,
        criticalValues: alerts,
        userId: biometric.userId,
        // Most recent values for quick reference
        mostRecentA1c: biometric.hemoglobinA1c,
        mostRecentCholesterol: biometric.totalCholesterol,
        mostRecentCreatinine: biometric.creatinine
      };
    });
    
    return res.status(200).json({ patients });
    
  } catch (error) {
    console.error('Error fetching patients:', error);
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