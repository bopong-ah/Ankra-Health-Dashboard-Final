import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';
import { BIOMARKER_RANGES, getBiomarkerStatus } from '../../../config/biomarkerRanges';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { biomarkerKey } = req.query;

  if (!biomarkerKey || typeof biomarkerKey !== 'string') {
    return res.status(400).json({ message: 'Biomarker key is required' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const biometricRepo = AppDataSource.getRepository(UserBiometric);

    // Get latest biometrics for each user with the specific biomarker
    const latestBiometrics = await biometricRepo
      .createQueryBuilder('ub')
      .leftJoinAndSelect('ub.user', 'user')
      .leftJoinAndSelect('user.userInfo', 'userInfo')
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
      .where(`ub.${biomarkerKey} IS NOT NULL`)
      .getMany();

    const range = BIOMARKER_RANGES[biomarkerKey];
    if (!range) {
      return res.status(400).json({ message: 'Invalid biomarker key' });
    }

    const problematicPatients = latestBiometrics
      .map(biometric => {
        const value = biometric[biomarkerKey as keyof UserBiometric] as number;
        let status = 'normal';
        
        // Determine if critically high or low based on ideal ranges
        if (['hdl', 'vitaminD'].includes(biomarkerKey)) {
          if (range.idealMin && value < range.idealMin) status = 'critically_low';
          else if (range.idealMax && value > range.idealMax) status = 'critically_high';
        } else {
          if (range.idealMax && value > range.idealMax) status = 'critically_high';
          else if (range.idealMin && value < range.idealMin) status = 'critically_low';
        }

        if (status === 'normal') return null;

        return {
          patientName: `${biometric.user.userInfo?.firstName} ${biometric.user.userInfo?.lastName}`,
          value: value,
          status: status,
          labDate: biometric.createdWhen,
          userId: biometric.userId
        };
      })
      .filter(patient => patient !== null)
      .sort((a, b) => {
        if (a!.status === 'critically_high' && b!.status === 'critically_low') return -1;
        if (a!.status === 'critically_low' && b!.status === 'critically_high') return 1;
        return b!.value - a!.value;
      });

    res.status(200).json({
      biomarker: range.name,
      unit: range.unit,
      idealRange: (['hdl', 'vitaminD'].includes(biomarkerKey)) ? 
                 (range.idealMin ? `>${range.idealMin}` : 'N/A') :
                 (range.idealMin && range.idealMax ? `${range.idealMin}-${range.idealMax}` : 
                  range.idealMax ? `<${range.idealMax}` : 'N/A'),
      patients: problematicPatients
    });

  } catch (error) {
    console.error('Biomarker patients API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}