export interface UserDemographics {
  byGender: Record<string, number>;
  byRace: Record<string, number>;
  byEthnicity: Record<string, number>;
  averageAge: number;
}

export interface HealthScoreDistribution {
  "Low (0-25)": number;
  "Medium (26-50)": number;
  "High (51-75)": number;
  "Excellent (76-100)": number;
}

export interface UserOverview {
  totalUsers: number;
  userDemographics: UserDemographics;
  healthScoreDistribution: HealthScoreDistribution;
  userList: Array<{
    id: number;
    email: string;
    first_name?: string;
    last_name?: string;
    latestHealthScore?: {
      overall_score: number;
      createdwhen: string;
    };
  }>;
}

export interface BiometricStats {
  average: number;
  min: number;
  max: number;
  count: number;
  median?: number;
}

export interface TimeSeriesDataPoint {
  date: string;
  cholesterol: number | null;
  glucose: number | null;
  hemoglobin_a1c: number | null;
}

export interface HealthMetrics {
  biometricTrends: Record<string, BiometricStats>;
  riskFactors: Record<string, Record<string, number>>;
  labValueRanges: Record<string, BiometricStats>;
  timeSeriesData: Record<string, TimeSeriesDataPoint[]>;
}

export interface RecommendationStatusBreakdown {
  Completed: number;
  "In Progress": number;
  "Not Started": number;
}

export interface RecommendationsPriorityBreakdown {
  HIGH: number;
  MEDIUM: number;
  LOW: number;
}

export interface Recommendations {
  totalRecommendations: number;
  statusBreakdown: RecommendationStatusBreakdown;
  priorityBreakdown: RecommendationsPriorityBreakdown;
  recommendations: Array<{
    userId: number;
    recommendationId: number;
    title: string;
    status: keyof RecommendationStatusBreakdown;
    priority: keyof RecommendationsPriorityBreakdown;
  }>;
}

export interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: number;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  subtitle?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface DemographicChartData {
  gender: string;
  count: number;
}
