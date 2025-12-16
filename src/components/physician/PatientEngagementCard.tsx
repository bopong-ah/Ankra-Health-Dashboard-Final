import React, { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

interface EngagementData {
  activeUsers: number;
  avgSessionTime: string;
  aiChatUsage: number;
  goalCompletion: number;
}

const PatientEngagementCard: React.FC = () => {
  const [data, setData] = useState<EngagementData>({
    activeUsers: 0,
    avgSessionTime: '0 min',
    aiChatUsage: 0,
    goalCompletion: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/physician/engagement-metrics');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError('Failed to load engagement data');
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
        <h3 className="text-base lg:text-lg font-semibold text-gray-900">Patient Engagement</h3>
        <TrendingUp className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500" />
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          <div className="h-16 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-xl lg:text-2xl font-bold text-blue-600">{data.activeUsers}</div>
            <div className="text-xs text-gray-600">Active Users</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{data.avgSessionTime}</div>
              <div className="text-xs text-gray-600">Avg Session</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{data.goalCompletion}%</div>
              <div className="text-xs text-gray-600">Goal Rate</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientEngagementCard;