import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Upload, Calendar, CheckCircle, AlertCircle, Info, Clock, Award, Target, Waves, Handshake } from 'lucide-react';

interface HealthOverviewProps {
  className?: string;
  userId: number;
}

interface Recommendation {
  id: number;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  dueDate?: string;
}

interface LabInfo {
  lastUpload: string | null;
  daysSinceUpload: number | null;
  hasRecentLabs: boolean;
}

interface StatusMessage {
  message: string;
  type: 'success' | 'warning' | 'info';
}

interface OverviewData {
  userName: string;
  healthScore: number;
  trend: number;
  statusMessage: StatusMessage;
  activeRecommendations: Recommendation[];
  labInfo: LabInfo;
  lastUpdate: string;
}

const UserOverview: React.FC<HealthOverviewProps> = ({ className, userId }) => {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/employee/health-overview?userId=${userId}`);
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching user overview:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className={`bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl shadow-xl border border-indigo-100 backdrop-blur-sm w-full ${className}`}>
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="h-8 w-48 bg-gray-400 rounded-2xl animate-pulse mb-4 sm:mb-6"></div>
          <div className="space-y-6">
            <div className="h-20 bg-gray-400 rounded-xl animate-pulse"></div>
            <div className="h-32 bg-gray-400 rounded-xl animate-pulse"></div>
            <div className="h-24 bg-gray-400 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      default: return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBgColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-50 border-green-200';
      case 'warning': return 'bg-amber-50 border-amber-200';
      case 'info': return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 60) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  return (
    <div className={`bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl shadow-lg border border-indigo-100 backdrop-blur-sm w-full overflow-hidden ${className}`}>
      {/* Animated Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/90 to-purple-600/90"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-2xl font-bold text-white">
                  Hey {data.userName}!
                </h2>
              </div>
              <p className="text-white/90 text-sm">Your health journey dashboard</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-xs text-white/90 font-medium">Updated {data.lastUpdate}</span>
            </div>
          </div>

          {/* Health Score Hero */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="white"
                  strokeOpacity="0.2"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke={getHealthScoreColor(data.healthScore)}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 52}`}
                  strokeDashoffset={`${2 * Math.PI * 52 * (1 - data.healthScore / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-black text-white">{data.healthScore}</div>
                  <div className="text-sm text-white/90 font-medium">SCORE</div>
                </div>
              </div>
              {data.trend !== 0 && (
                <div className={`absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${data.trend >= 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                  {data.trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {data.trend >= 0 ? '+' : ''}{data.trend}%
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-lg font-bold text-white">{data.activeRecommendations.length}</div>
                <div className="text-xs text-white/90">Active Goals</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
                <div className="text-lg font-bold text-white">
                  {data.labInfo.lastUpload ?
                    new Date(data.labInfo.lastUpload).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) :
                    'None'
                  }
                </div>
                <div className="text-xs text-white/90">
                  {!data.labInfo.lastUpload ? 'No Labs' :
                    data.labInfo.hasRecentLabs ? 'Labs Current' :
                      'Labs Outdated'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Status Message */}
        <div className={`flex items-start gap-3 p-4 rounded-2xl border-2 mb-6 shadow-sm ${getStatusBgColor(data.statusMessage.type)} hover:shadow-md transition-shadow`}>
          <div className="p-2 bg-white rounded-full shadow-sm">
            {getStatusIcon(data.statusMessage.type)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">Health Status</p>
            <p className="text-sm text-gray-700">{data.statusMessage.message}</p>
          </div>
        </div>

        {/* Active Recommendations */}
        {data.activeRecommendations.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-gray-800">Active Recommendations</h3>
              </div>
              <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-bold">
                {data.activeRecommendations.length}
              </div>
            </div>
            <div className="grid gap-3">
              {data.activeRecommendations.map((rec, index) => (
                <div key={rec.id} className="group bg-gradient-to-r from-white to-blue-50 rounded-2xl border-2 border-blue-100 p-4 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                      {index === 0 ? <Award className="w-5 h-5 text-blue-600" /> :
                        index === 1 ? <Target className="w-5 h-5 text-blue-600" /> :
                          <CheckCircle className="w-5 h-5 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold text-gray-800">{rec.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(rec.priority)}`}>
                          {rec.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{rec.description}</p>
                      {rec.dueDate && (
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <Clock className="w-3 h-3" />
                          Complete by: {new Date(rec.dueDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lab Info */}
        <div className="bg-gradient-to-r from-white to-purple-50 rounded-2xl border-2 border-purple-100 p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl">
              <Upload className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-gray-900">Lab Results</h3>
            </div>
          </div>
          {!data.labInfo.lastUpload ? (
            <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-200 cursor-pointer hover:bg-red-100 transition-colors">
              <div className="p-2 bg-red-100 rounded-full">
                <Upload className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">No lab data uploaded</p>
                <p className="text-sm text-gray-700">Upload your labs to unlock personalized health insights!</p>
              </div>
            </div>
          ) : data.labInfo.hasRecentLabs ? (
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
              <div className="p-2 bg-green-100 rounded-full">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Labs are up to date</p>
                <p className="text-sm text-gray-700">
                  Last uploaded: {new Date(data.labInfo.lastUpload).toLocaleDateString()} ({data.labInfo.daysSinceUpload} days ago)
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200 cursor-pointer hover:bg-amber-100 transition-colors">
              <div className="p-2 bg-amber-100 rounded-full">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Lab data is outdated</p>
                <p className="text-sm text-gray-700">
                  Last uploaded: {new Date(data.labInfo.lastUpload).toLocaleDateString()} ({data.labInfo.daysSinceUpload} days ago). Please upload recent labs.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserOverview;