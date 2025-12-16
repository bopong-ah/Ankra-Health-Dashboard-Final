import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { UserBiometric } from '../../../entity/UserBiometric';
import { BiomarkerData } from '../../../components/BiometricPanel';
import { ensureDataSource } from '../../../lib/database';

interface ReferenceRange {
  optimal: [number, number];
  warning: [number, number];
  unit: string;
  name: string;
}

// These are the reference values sent by Barima.
const REFERENCE_RANGES: Record<string, ReferenceRange> = {
  totalCholesterol: { optimal: [150, 200], warning: [200, 240], unit: 'mg/dL', name: 'Total Cholesterol' },
  triglycerides: { optimal: [50, 150], warning: [150, 200], unit: 'mg/dL', name: 'Triglycerides' },
  hdl: { optimal: [40, 100], warning: [35, 40], unit: 'mg/dL', name: 'HDL Cholesterol' },
  ldl: { optimal: [70, 100], warning: [100, 130], unit: 'mg/dL', name: 'LDL Cholesterol' },
  tsh: { optimal: [0.5, 4.5], warning: [4.5, 10], unit: 'µIU/mL', name: 'TSH' },
  glucose: { optimal: [70, 100], warning: [100, 126], unit: 'mg/dL', name: 'Glucose (Fasting)' },
  hemoglobinA1c: { optimal: [4.0, 5.7], warning: [5.7, 6.4], unit: '%', name: 'Hemoglobin A1c' },
  vitaminD: { optimal: [30, 80], warning: [20, 30], unit: 'ng/mL', name: 'Vitamin D' },
};

function calculateBiomarkerStatus(value: number, range: ReferenceRange): {
  status: 'optimal' | 'warning' | 'concern';
  statusText: string;
  percentageInRange: number;
  optimalRange: string;
} {
  const [optimalMin, optimalMax] = range.optimal;
  const [warningMin, warningMax] = range.warning;
  
  let status: 'optimal' | 'warning' | 'concern';
  let statusText: string;
  let percentageInRange: number;
  
  if (value >= optimalMin && value <= optimalMax) {
    status = 'optimal';
    statusText = 'Optimal';
    percentageInRange = 85;
  } else if (value >= warningMin && value <= warningMax) {
    status = 'warning';
    statusText = 'Needs Improvement';
    percentageInRange = 60;
  } else {
    status = 'concern';
    statusText = 'Immediate Attention';
    percentageInRange = 30;
  }
  
  return {
    status,
    statusText,
    percentageInRange,
    optimalRange: `${optimalMin}-${optimalMax} ${range.unit}`
  };
}

function createBiomarkerData(value: number | null, key: string): BiomarkerData | null {
  if (value === null || value === undefined) return null;
  
  const range = REFERENCE_RANGES[key];
  if (!range) return null;
  
  const statusInfo = calculateBiomarkerStatus(value, range);
  
  return {
    name: range.name,
    value: value.toFixed(1),
    unit: range.unit,
    ...statusInfo
  };
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await ensureDataSource();
    
    const { userId = 1 } = req.query;
    
    const biometricRepository = AppDataSource.getRepository(UserBiometric);
    let latestBiometric = await biometricRepository.findOne({
      where: { userId: Number(userId) },
      order: { createdWhen: 'DESC' }
    });
    
    // If no data for requested user, get any available user's data
    if (!latestBiometric) {
      latestBiometric = await biometricRepository
        .createQueryBuilder('bio')
        .orderBy('bio.createdWhen', 'DESC')
        .getOne();
    }
    
    if (!latestBiometric) {
      return res.status(404).json({ error: 'No biometric data found' });
    }
    
    const lipidPanel: BiomarkerData[] = [
      createBiomarkerData(latestBiometric.totalCholesterol, 'totalCholesterol'),
      createBiomarkerData(latestBiometric.triglycerides, 'triglycerides'),
      createBiomarkerData(latestBiometric.hdl, 'hdl'),
      createBiomarkerData(latestBiometric.ldl, 'ldl'),
    ].filter(Boolean) as BiomarkerData[];
    
    const thyroidPanel: BiomarkerData[] = [
      createBiomarkerData(latestBiometric.tsh, 'tsh'),
    ].filter(Boolean) as BiomarkerData[];
    
    const metabolicPanel: BiomarkerData[] = [
      createBiomarkerData(latestBiometric.glucose, 'glucose'),
      createBiomarkerData(latestBiometric.hemoglobinA1c, 'hemoglobinA1c'),
      createBiomarkerData(latestBiometric.vitaminD, 'vitaminD'),
    ].filter(Boolean) as BiomarkerData[];
    
    function calculateOverallStatus(biomarkers: BiomarkerData[]) {
      if (biomarkers.length === 0) return { status: 'optimal', text: 'No Data' };
      
      const concernCount = biomarkers.filter(b => b.status === 'concern').length;
      const warningCount = biomarkers.filter(b => b.status === 'warning').length;
      
      if (concernCount > 0) return { status: 'concern', text: 'Action Required' };
      if (warningCount > 0) return { status: 'warning', text: 'Needs Attention' };
      return { status: 'optimal', text: 'All Optimal' };
    }
    
    return res.status(200).json({
      lipidPanel: {
        biomarkers: lipidPanel,
        overall: calculateOverallStatus(lipidPanel)
      },
      thyroidPanel: {
        biomarkers: thyroidPanel,
        overall: calculateOverallStatus(thyroidPanel)
      },
      metabolicPanel: {
        biomarkers: metabolicPanel,
        overall: calculateOverallStatus(metabolicPanel)
      }
    });
    
  } catch (error) {
    console.error('Error fetching biometric panels:', error);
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