import React, { useState, useEffect } from 'react';
import { Users, Activity, Heart, AlertTriangle, TrendingUp, TrendingDown, Minus, Eye, X, Info } from 'lucide-react';
import { MetricCardSkeleton } from '../LoadingSkeletons';
import toast from 'react-hot-toast';

interface Metric {
  value: string | number;
  label: string;
  trend: number;
  insight: string;
}

interface EmployerMetrics {
  totalEmployees: Metric;
  engagementRate: Metric;
  avgHealthScore: Metric;
  riskProfile: Metric;
  needsAttention: Metric;
}

interface EmployerMetricsGridProps {
  className?: string;
}

const EmployerMetricsGrid: React.FC<EmployerMetricsGridProps> = ({ className }) => {
  const [metrics, setMetrics] = useState<EmployerMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEngagementModal, setShowEngagementModal] = useState(false);
  const [engagementBreakdown, setEngagementBreakdown] = useState<any>(null);
  const [showHealthScoreTooltip, setShowHealthScoreTooltip] = useState(false);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await fetch('/api/employer/metrics');
      if (!response.ok) throw new Error('API failed');
      const data = await response.json();
      setMetrics(data.metrics);
    } catch (error) {
      if (retryCount < 1) {
        setTimeout(() => fetchMetrics(retryCount + 1), 1000);
      } else {
        toast.error('Failed to load metrics data');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchEngagementBreakdown = async () => {
    try {
      const response = await fetch('/api/employer/engagement-breakdown');
      if (!response.ok) throw new Error('API failed');
      const data = await response.json();
      setEngagementBreakdown(data);
      setShowEngagementModal(true);
    } catch (error) {
      toast.error('Failed to load engagement breakdown');
    }
  };

  const getMetricIcon = (label: string) => {
    switch (label) {
      case 'Total Employees': return <Users className="w-4 h-4 text-blue-600" />;
      case 'Health Engagement': return <Activity className="w-4 h-4 text-green-600" />;
      case 'Avg Health Score': return <Heart className="w-4 h-4 text-purple-600" />;
      case 'High/Critical Risk': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'Needs Attention': return <Eye className="w-4 h-4 text-orange-500" />;
      default: return <TrendingUp className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: number, label: string) => {
    // For risk-related metrics, negative trend is good
    if (label === 'High Risk Employees' || label === 'Need Intervention') {
      if (trend > 0) return 'text-red-600';
      if (trend < 0) return 'text-green-600';
    } else {
      if (trend > 0) return 'text-green-600';
      if (trend < 0) return 'text-red-600';
    }
    return 'text-gray-600';
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="w-3 h-3" />;
    if (trend < 0) return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  if (loading) {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 ${className}`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <MetricCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!metrics) return null;

  return (
    <>
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 ${className}`}>
        {Object.entries(metrics).map(([key, metric]) => (
          <div
            key={key}
            className="bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-white/20 p-4 hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => metric.label === 'Health Engagement' ? fetchEngagementBreakdown() : undefined}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-gray-100 transition-colors">
                {getMetricIcon(metric.label)}
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${getTrendColor(metric.trend, metric.label)}`}>
                {getTrendIcon(metric.trend)}
                <span>{Math.abs(metric.trend)}%</span>
              </div>
            </div>

            <div className="text-2xl font-bold text-gray-900 mb-1">
              {metric.value}
            </div>

            <div className="flex items-center gap-1 text-xs font-medium text-gray-700 mb-1">
              <span>{metric.label}</span>
              {metric.label === 'Avg Health Score' && (
                <div className="relative">
                  <Info
                    className="w-3 h-3 text-gray-400 hover:text-gray-600 cursor-help"
                    onMouseEnter={() => setShowHealthScoreTooltip(true)}
                    onMouseLeave={() => setShowHealthScoreTooltip(false)}
                  />
                  {showHealthScoreTooltip && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
                      <div className="font-medium mb-1">Health Score Calculation:</div>
                      <div className="text-gray-300">
                        Based on biometric data, lifestyle factors, and health assessments.
                        Scores range from 0-100, with higher scores indicating better health.
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="text-xs text-gray-500">
              {metric.insight}
            </div>
          </div>
        ))}
      </div>

      {showEngagementModal && engagementBreakdown && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Health Engagement Breakdown</h2>
              <button
                onClick={() => setShowEngagementModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Engagement Types</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {engagementBreakdown.types?.map((type: any, index: number) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-gray-900">{type.name}</span>
                        <span className="text-lg font-bold text-gray-900">{type.percentage}%</span>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{type.count} employees</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${type.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Recent Activity (Last 30 Days)</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-800">Active Users:</span>
                      <span className="ml-2 font-medium text-gray-800">{engagementBreakdown.summary?.active || 0}</span>
                    </div>
                    <div>
                      <span className="text-gray-800">Inactive Users:</span>
                      <span className="ml-2 font-medium text-gray-800">{engagementBreakdown.summary?.inactive || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EmployerMetricsGrid;