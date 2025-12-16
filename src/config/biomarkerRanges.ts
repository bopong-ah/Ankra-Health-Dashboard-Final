export interface BiomarkerRange {
  name: string;
  unit: string;
  low: number;
  normalMin: number;
  normalMax: number;
  high: number;
  idealMin?: number;
  idealMax?: number;
  panel: string;
}

export const BIOMARKER_RANGES: Record<string, BiomarkerRange> = {
  // Lipid Panel
  totalCholesterol: {
    name: 'Total Cholesterol',
    unit: 'mg/dL',
    low: 200,
    normalMin: 200,
    normalMax: 239,
    high: 240,
    idealMin: 150,
    idealMax: 180,
    panel: 'Lipid Panel'
  },
  triglycerides: {
    name: 'Triglycerides',
    unit: 'mg/dL',
    low: 50,
    normalMin: 50,
    normalMax: 150,
    high: 150,
    idealMin: 50,
    idealMax: 100,
    panel: 'Lipid Panel'
  },
  cholHdlRatio: {
    name: 'Chol/HDL Ratio',
    unit: '',
    low: 3.5,
    normalMin: 3.5,
    normalMax: 5.0,
    high: 5.0,
    idealMax: 3.0,
    panel: 'Lipid Panel'
  },
  hdl: {
    name: 'HDL Cholesterol',
    unit: 'mg/dL',
    low: 40,
    normalMin: 40,
    normalMax: 59,
    high: 60,
    idealMin: 60,
    idealMax: 100,
    panel: 'Lipid Panel'
  },
  ldl: {
    name: 'LDL Cholesterol',
    unit: 'mg/dL',
    low: 100,
    normalMin: 100,
    normalMax: 159,
    high: 160,
    idealMin: 80,
    idealMax: 100,
    panel: 'Lipid Panel'
  },
  nonHdlCholesterol: {
    name: 'Non-HDL Cholesterol',
    unit: 'mg/dL',
    low: 130,
    normalMin: 130,
    normalMax: 159,
    high: 160,
    idealMax: 130,
    panel: 'Lipid Panel'
  },
  trigCholRatio: {
    name: 'Trig/Chol Ratio',
    unit: '',
    low: 2.0,
    normalMin: 2.0,
    normalMax: 4.0,
    high: 4.0,
    idealMax: 2.0,
    panel: 'Lipid Panel'
  },
  // CBC
  wbc: {
    name: 'WBC',
    unit: '/mm³',
    low: 5000,
    normalMin: 5000,
    normalMax: 10000,
    high: 10000,
    idealMin: 5000,
    idealMax: 8000,
    panel: 'CBC'
  },
  rbc: {
    name: 'RBC',
    unit: 'M/µL',
    low: 4.4,
    normalMin: 4.4,
    normalMax: 5.0,
    high: 5.0,
    idealMin: 4.4,
    idealMax: 5.0,
    panel: 'CBC'
  },
  hemoglobin: {
    name: 'Hemoglobin',
    unit: 'g/dL',
    low: 13.5,
    normalMin: 13.5,
    normalMax: 15,
    high: 15,
    idealMin: 13.5,
    idealMax: 15,
    panel: 'CBC'
  },
  hematocrit: {
    name: 'Hematocrit',
    unit: '%',
    low: 40,
    normalMin: 40,
    normalMax: 50,
    high: 50,
    idealMin: 40,
    idealMax: 50,
    panel: 'CBC'
  },
  mcv: {
    name: 'MCV',
    unit: 'fL',
    low: 85,
    normalMin: 85,
    normalMax: 92,
    high: 92,
    idealMin: 85,
    idealMax: 92,
    panel: 'CBC'
  },
  mch: {
    name: 'MCH',
    unit: 'pg',
    low: 27.7,
    normalMin: 27.7,
    normalMax: 32,
    high: 32,
    idealMin: 27.7,
    idealMax: 32,
    panel: 'CBC'
  },
  mchc: {
    name: 'MCHC',
    unit: 'g/dL',
    low: 32,
    normalMin: 32,
    normalMax: 36,
    high: 36,
    idealMin: 32,
    idealMax: 36,
    panel: 'CBC'
  },
  rdw: {
    name: 'RDW',
    unit: '%',
    low: 11.5,
    normalMin: 11.5,
    normalMax: 14.5,
    high: 14.5,
    idealMin: 11.5,
    idealMax: 13,
    panel: 'CBC'
  },
  plateletCount: {
    name: 'Platelet Count',
    unit: '/mm³',
    low: 150000,
    normalMin: 150000,
    normalMax: 400000,
    high: 400000,
    idealMin: 180000,
    idealMax: 350000,
    panel: 'CBC'
  },
  mpv: {
    name: 'MPV',
    unit: 'fL',
    low: 7.5,
    normalMin: 7.5,
    normalMax: 11.5,
    high: 11.5,
    idealMin: 8,
    idealMax: 10,
    panel: 'CBC'
  },
  // Thyroid Panel
  tsh: {
    name: 'TSH',
    unit: 'µIU/mL',
    low: 0.45,
    normalMin: 0.45,
    normalMax: 4.12,
    high: 4.12,
    idealMin: 0.5,
    idealMax: 2.5,
    panel: 'Thyroid Panel'
  },
  t3Uptake: {
    name: 'T3 Uptake',
    unit: '%',
    low: 24,
    normalMin: 24,
    normalMax: 39,
    high: 39,
    idealMin: 28,
    idealMax: 38,
    panel: 'Thyroid Panel'
  },
  t4Total: {
    name: 'T4 (Total)',
    unit: 'µg/dL',
    low: 4.5,
    normalMin: 4.5,
    normalMax: 12,
    high: 12,
    idealMin: 6,
    idealMax: 12,
    panel: 'Thyroid Panel'
  },
  freeT4Index: {
    name: 'Free T4 Index',
    unit: '',
    low: 1.2,
    normalMin: 1.2,
    normalMax: 4.9,
    high: 4.9,
    idealMin: 1.3,
    idealMax: 3.0,
    panel: 'Thyroid Panel'
  },
  // Other Labs
  vitaminD: {
    name: 'Vitamin D (25-OH)',
    unit: 'ng/mL',
    low: 20,
    normalMin: 20,
    normalMax: 50,
    high: 50,
    idealMin: 50,
    idealMax: 80,
    panel: 'Other Labs'
  },
  hemoglobinA1c: {
    name: 'Hemoglobin A1c',
    unit: '%',
    low: 5.7,
    normalMin: 5.7,
    normalMax: 6.4,
    high: 6.5,
    idealMin: 4.8,
    idealMax: 5.2,
    panel: 'Other Labs'
  },
  crp: {
    name: 'CRP',
    unit: 'mg/L',
    low: 1,
    normalMin: 1,
    normalMax: 3,
    high: 3,
    idealMax: 1,
    panel: 'Other Labs'
  },
  homocysteine: {
    name: 'Homocysteine',
    unit: 'µmol/L',
    low: 5,
    normalMin: 5,
    normalMax: 15,
    high: 15,
    idealMin: 5,
    idealMax: 8,
    panel: 'Other Labs'
  },
  insulin: {
    name: 'Insulin',
    unit: 'µIU/mL',
    low: 2,
    normalMin: 2,
    normalMax: 25,
    high: 25,
    idealMin: 2,
    idealMax: 7,
    panel: 'Other Labs'
  },
  glucose: {
    name: 'Glucose',
    unit: 'mg/dL',
    low: 70,
    normalMin: 70,
    normalMax: 100,
    high: 126,
    idealMin: 70,
    idealMax: 100,
    panel: 'Other Labs'
  }
};

export const BIOMARKER_PANELS = {
  'Lipid Panel': ['totalCholesterol', 'triglycerides', 'cholHdlRatio', 'hdl', 'ldl', 'nonHdlCholesterol', 'trigCholRatio'],
  'CBC': ['wbc', 'rbc', 'hemoglobin', 'hematocrit', 'mcv', 'mch', 'mchc', 'rdw', 'plateletCount', 'mpv'],
  'Thyroid Panel': ['tsh', 't3Uptake', 't4Total', 'freeT4Index'],
  'Other Labs': ['vitaminD', 'hemoglobinA1c', 'crp', 'homocysteine', 'insulin', 'glucose']
};

export function getBiomarkerStatus(biomarkerKey: string, value: number | null): 'low' | 'normal' | 'high' | 'unknown' {
  if (value === null || value === undefined) return 'unknown';
  
  const range = BIOMARKER_RANGES[biomarkerKey];
  if (!range) return 'unknown';

  // For HDL and Vitamin D, higher is better
  if (['hdl', 'vitaminD'].includes(biomarkerKey)) {
    if (value < range.low) return 'low';
    if (value >= range.high) return 'high';
    return 'normal';
  }

  // For most biomarkers
  if (value < range.low) return 'low';
  if (value >= range.high) return 'high';
  return 'normal';
}