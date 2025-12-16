import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';
import { BIOMARKER_RANGES, getBiomarkerStatus } from '../../../config/biomarkerRanges';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const biometricRepo = AppDataSource.getRepository(UserBiometric);

    // Get latest biometrics for each user
    const latestBiometrics = await biometricRepo
      .createQueryBuilder('ub')
      .innerJoin(
        (subQuery) => {
          return subQuery
            .select('ub2.userId', 'userId')
            .addSelect('MAX(ub2.createdWhen)', 'maxDate')
            .from(UserBiometric, 'ub2')
            .groupBy('ub2.userId');
        },
        'latest',
        'ub.userId = latest.userId AND ub.createdWhen = latest.maxDate'
      )
      .getMany();

    const totalCount = latestBiometrics.length;
    console.log(`Found ${totalCount} users with biometric data`);

    // Calculate prevalence rates
    const elevatedCholesterol = latestBiometrics.filter(b => 
      b.totalCholesterol && b.totalCholesterol > 200
    ).length;

    const preDiabetic = latestBiometrics.filter(b => 
      b.hemoglobinA1c && b.hemoglobinA1c >= 5.7 && b.hemoglobinA1c < 6.5
    ).length;

    const highLDL = latestBiometrics.filter(b => 
      b.ldl && b.ldl > 100
    ).length;

    const lowHDL = latestBiometrics.filter(b => 
      b.hdl && b.hdl < 40
    ).length;

    const problematicBiomarkers = [];
    const biomarkerKeys = Object.keys(BIOMARKER_RANGES);
    
    for (const key of biomarkerKeys) {
      const range = BIOMARKER_RANGES[key];
      
      const criticallyHighCount = latestBiometrics.filter(b => {
        const value = b[key as keyof UserBiometric] as number | null;
        if (!value) return false;
        
        // For HDL and Vitamin D, higher is better - use different logic
        if (['hdl', 'vitaminD'].includes(key)) {
          return range.idealMax && value > range.idealMax;
        }
        
        // For other biomarkers, check if above ideal max
        return range.idealMax && value > range.idealMax;
      }).length;
      
      const criticallyLowCount = latestBiometrics.filter(b => {
        const value = b[key as keyof UserBiometric] as number | null;
        if (!value) return false;
        
        // For HDL and Vitamin D, lower than ideal is problematic
        if (['hdl', 'vitaminD'].includes(key)) {
          return range.idealMin && value < range.idealMin;
        }
        
        // For other biomarkers, check if below ideal min (if it exists)
        return range.idealMin && value < range.idealMin;
      }).length;
      
      const totalAffected = criticallyHighCount + criticallyLowCount;
      
      if (totalAffected > 0) {
        problematicBiomarkers.push({
          biomarker: range.name,
          key: key,
          unit: range.unit,
          panel: range.panel,
          criticallyHigh: criticallyHighCount,
          criticallyLow: criticallyLowCount,
          totalAffected,
          prevalence: Math.round((totalAffected / totalCount) * 100),
          idealRange: (['hdl', 'vitaminD'].includes(key)) ? 
                     (range.idealMin ? `>${range.idealMin}` : 'N/A') :
                     (range.idealMin && range.idealMax ? `${range.idealMin}-${range.idealMax}` : 
                      range.idealMax ? `<${range.idealMax}` : 'N/A')
        });
      }
    }

    const trends = [
      { 
        biomarker: 'Total Cholesterol >200', 
        prevalence: Math.round((elevatedCholesterol / totalCount) * 100),
        trend: 'down' 
      },
      { 
        biomarker: 'HbA1c >5.7%', 
        prevalence: Math.round((preDiabetic / totalCount) * 100),
        trend: 'stable' 
      },
      { 
        biomarker: 'LDL >100', 
        prevalence: Math.round((highLDL / totalCount) * 100),
        trend: 'down' 
      },
      { 
        biomarker: 'HDL <40', 
        prevalence: Math.round((lowHDL / totalCount) * 100),
        trend: 'up' 
      }
    ];

    res.status(200).json({
      totalPatients: totalCount,
      totalAffected: problematicBiomarkers.reduce((sum, b) => sum + b.totalAffected, 0),
      problematicBiomarkers: problematicBiomarkers.sort((a, b) => b.totalAffected - a.totalAffected)
    });

  } catch (error) {
    console.error('Biomarker trends API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}