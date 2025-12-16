import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';

interface PopulationHealthData {
  totalPatients: number;
  avgHealthScore: number;
  highRiskPatients: number;
  improvingTrend: number;
}

const PopulationHealthCard: React.FC = () => {
  const [data, setData] = useState<PopulationHealthData>({
    totalPatients: 0,
    avgHealthScore: 0,
    highRiskPatients: 0,
    improvingTrend: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/physician/population-health');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError('Failed to load population health data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-red-200">
        <div className="text-center text-red-600 text-sm">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base lg:text-lg font-semibold text-gray-900">Population Health</h3>
        <Users className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500" />
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold text-gray-900">{data.totalPatients.toLocaleString()}</div>
            <div className="text-xs lg:text-sm text-gray-600">Total Patients</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg lg:text-xl font-bold text-blue-600">{data.avgHealthScore}</div>
              <div className="text-xs text-gray-600">Avg Health Score</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg lg:text-xl font-bold text-red-600">{data.highRiskPatients}</div>
              <div className="text-xs text-gray-600">High Risk</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PopulationHealthCard;