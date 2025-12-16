import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartDataPoint {
  month: string;
  optimal: number;
  attention: number;
  action: number;
}

interface RiskLevel {
  count: number;
  percentage: number;
}

interface RiskDistributionData {
  optimal: RiskLevel;
  attention: RiskLevel;
  action: RiskLevel;
}

interface RiskDistributionProps {
  className?: string;
}

const RiskDistribution: React.FC<RiskDistributionProps> = ({ className }) => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [distribution, setDistribution] = useState<RiskDistributionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await fetch('/api/employer/risk-distribution');
      if (!response.ok) throw new Error('API failed');
      const data = await response.json();
      setChartData(data.chartData || []);
      setDistribution(data.distribution);
    } catch (error) {
      if (retryCount < 1) {
        setTimeout(() => fetchData(retryCount + 1), 1000);
      } else {
        toast.error('Failed to load risk distribution data');
      }
    } finally {
      setLoading(false);
    }
  };

  const riskLevels = [
    { key: 'optimal', label: 'Optimal Health', color: '#10B981' },
    { key: 'attention', label: 'Needs Attention', color: '#F59E0B' },
    { key: 'action', label: 'Action Required', color: '#EF4444' }
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          title: (context: any) => {
            const currentYear = new Date().getFullYear();
            return `${context[0].label} ${currentYear}`;
          },
        },
      },
    },
    scales: {
      y: {
        stacked: true,
        beginAtZero: true,
        grid: {
          color: '#E5E7EB',
        },
        ticks: {
          color: '#6B7280',
        },
      },
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
        },
      },
    },
  };

  const data = {
    labels: chartData.map(point => point.month),
    datasets: [
      {
        label: 'Action Required',
        data: chartData.map(point => point.action),
        backgroundColor: riskLevels[2].color + '80',
        borderColor: riskLevels[2].color,
        borderWidth: 1,
        fill: true,
      },
      {
        label: 'Needs Attention',
        data: chartData.map(point => point.attention),
        backgroundColor: riskLevels[1].color + '80',
        borderColor: riskLevels[1].color,
        borderWidth: 1,
        fill: true,
      },
      {
        label: 'Optimal Health',
        data: chartData.map(point => point.optimal),
        backgroundColor: riskLevels[0].color + '80',
        borderColor: riskLevels[0].color,
        borderWidth: 1,
        fill: true,
      },
    ],
  };

  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 ${className}`}>
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Risk Distribution</h2>
        
        {loading ? (
          <div className="space-y-4">
            <div className="h-48 bg-gray-200 rounded animate-pulse"></div>
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-gray-200 rounded-full animate-pulse"></div>
                    <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="h-4 w-8 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-3 w-10 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="h-48 mb-6">
              <Line data={data} options={chartOptions} />
            </div>
            
            {/* Current Distribution */}
            <div className="space-y-3 mb-4">
              {riskLevels.map((level) => {
                const data = distribution?.[level.key as keyof RiskDistributionData];
                return (
                  <div key={level.key} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: level.color }}
                      />
                      <span className="text-sm font-medium text-gray-700">{level.label}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">{data?.count || 0}</div>
                      <div className="text-xs text-gray-500">{data?.percentage || 0}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Privacy Notice */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex gap-2">
                <div className="text-blue-600 text-sm">ℹ️</div>
                <div>
                  <div className="text-sm font-medium text-blue-900">Privacy Note</div>
                  <div className="text-xs text-blue-700 mt-1">
                    All data is aggregated. Individual health information is not accessible.
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RiskDistribution;