import React, { useState, useEffect } from 'react';
import { TableSkeleton } from '../LoadingSkeletons';
import { Users, TrendingUp, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

interface HealthGroup {
  category: string;
  count: number;
  avgHealthScore: number;
  avgEngagement: number;
  activeRecommendations: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  description: string;
}

interface EmployeeHealthTableProps {
  className?: string;
}

const EmployeeHealthTable: React.FC<EmployeeHealthTableProps> = ({ className }) => {
  const [healthGroups, setHealthGroups] = useState<HealthGroup[]>([]);
  const [selectedView, setSelectedView] = useState<'risk' | 'score'>('risk');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAggregatedData();
  }, [selectedView]);

  const fetchAggregatedData = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/employer/health-overview?view=${selectedView}`);
      if (!response.ok) throw new Error('API failed');
      const data = await response.json();
      setHealthGroups(data.groups || []);
    } catch (error) {
      if (retryCount < 1) {
        setTimeout(() => fetchAggregatedData(retryCount + 1), 1000);
      } else {
        toast.error('Failed to load health overview data');
      }
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return '#10B981';
      case 'Medium': return '#F59E0B';
      case 'High': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'Medium': return <Users className="w-4 h-4 text-yellow-600" />;
      case 'High': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Users className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 ${className}`}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Workforce Health Distribution</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedView('risk')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedView === 'risk'
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              By Risk Level
            </button>
            <button
              onClick={() => setSelectedView('score')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedView === 'score'
                  ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              By Health Score
            </button>

          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-3"></div>
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {healthGroups.map((group, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getRiskIcon(group.riskLevel)}
                    <h3 className="font-semibold text-gray-900">{group.category}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getRiskColor(group.riskLevel) }}
                    />
                    <span className="text-2xl font-bold text-gray-900">{group.count}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{group.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Health Score:</span>
                    <span className="font-medium text-gray-900">{group.avgHealthScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Engagement:</span>
                    <span className="font-medium text-gray-900">{group.avgEngagement}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Recommendations:</span>
                    <span className="font-medium text-gray-900">{group.activeRecommendations}</span>
                  </div>
                </div>
              </div>
            ))}
            {healthGroups.length === 0 && (
              <div className="col-span-full text-center py-8 text-gray-500">
                No data available for the selected view.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeHealthTable;