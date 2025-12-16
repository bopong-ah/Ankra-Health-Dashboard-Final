import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Info, X, Zap, Circle, Minus } from 'lucide-react';
import toast from 'react-hot-toast';

interface CategoryData {
  key: string;
  name: string;
  score: number;
  trend: number;
  status: 'excellent' | 'good' | 'warning' | 'critical';
  employeesAffected: number;
  description: string;
  biomarkers: {
    name: string;
    value: number;
    unit: string;
    optimalRange: string;
    status: 'optimal' | 'warning' | 'concern';
    impact: 'high' | 'medium' | 'low';
    employeeCount: number;
  }[];
  insights: string[];
  recommendations: string[];
}

interface HealthCategoryTrendsProps {
  className?: string;
}

const HealthCategoryTrends: React.FC<HealthCategoryTrendsProps> = ({ className }) => {
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (retryCount = 0) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/employer/health-categories-detailed');
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      if (retryCount < 1) {
        setTimeout(() => fetchData(retryCount + 1), 1000);
      } else {
        setError(error instanceof Error ? error.message : 'Failed to load health category data');
      }
    } finally {
      setLoading(false);
    }
  };



  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'good': return <CheckCircle className="w-5 h-5 text-blue-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default: return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  const getBiomarkerStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'text-green-600 bg-green-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'concern': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'high': return <Zap className="w-4 h-4 text-red-600" />;
      case 'medium': return <Circle className="w-4 h-4 text-yellow-600" />;
      case 'low': return <Minus className="w-4 h-4 text-green-600" />;
      default: return <Circle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 ${className}`}>
        <div className="p-6">
          <div className="h-6 w-48 bg-gray-200 rounded animate-pulse mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4 animate-pulse">
                <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 w-16 bg-gray-200 rounded mb-3"></div>
                <div className="h-3 w-full bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 ${className}`}>
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Health Category Analysis</h2>
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to Load Data</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => fetchData()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={`bg-white rounded-3xl shadow-xl border border-gray-100 w-full ${className}`}>
        <div className="p-4 sm:p-6 lg:p-8">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 lg:mb-8">Health Category Analysis</h2>

          <div className="grid grid-cols-1 2xl:grid-cols-2 gap-4 sm:gap-6">
            {categories.map((category) => (
              <div
                key={category.key}
                className="group bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-4 cursor-pointer hover:shadow-2xl hover:border-gray-300 hover:-translate-y-1 transition-all duration-300 ease-out w-full h-52 lg:h-56 flex flex-col"
                onClick={() => setSelectedCategory(category)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-2 sm:mb-3 lg:mb-4">
                  <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                    <div className="p-2 rounded-xl bg-gray-50 group-hover:bg-gray-100 transition-colors">
                      {getStatusIcon(category.status)}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">{category.name}</h3>
                      <div className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(category.status)}`}>
                        {category.status.charAt(0).toUpperCase() + category.status.slice(1)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Score and Trend */}
                <div className="flex items-end justify-between mb-2 sm:mb-3 lg:mb-4">
                  <div className="text-2xl sm:text-3xl font-black text-gray-900">{category.score}</div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold ${category.trend >= 0 ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
                    {category.trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {Math.abs(category.trend)}%
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 mb-2 sm:mb-3 leading-relaxed line-clamp-2">{category.description}</p>

                {/* Impact */}
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-medium text-gray-700">{category.employeesAffected} employees need attention</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Page Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-6">
          <div className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-gray-100">
              <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gray-50 flex-shrink-0">
                  {getStatusIcon(selectedCategory.status)}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 truncate">{selectedCategory.name}</h2>
                  <p className="text-sm sm:text-base text-gray-600 line-clamp-2">{selectedCategory.description}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                className="p-2 sm:p-3 hover:bg-gray-100 rounded-xl sm:rounded-2xl transition-colors flex-shrink-0 ml-2"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto max-h-[calc(95vh-100px)] sm:max-h-[calc(90vh-120px)]">
              {/* Overview Stats */}
              <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-50">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                  <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">{selectedCategory.score}</div>
                    <div className="text-xs sm:text-sm font-medium text-gray-600">Overall Score</div>
                  </div>
                  <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
                    <div className={`text-2xl sm:text-3xl font-black mb-2 ${selectedCategory.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedCategory.trend >= 0 ? '+' : ''}{selectedCategory.trend}%
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-gray-600">Trend</div>
                  </div>
                  <div className="text-center p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
                    <div className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">{selectedCategory.employeesAffected}</div>
                    <div className="text-sm font-medium text-gray-600">Employees Affected</div>
                  </div>
                </div>
              </div>

              {/* Health Areas Overview */}
              <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-50">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">Health Areas Overview</h3>
                <p className="text-sm text-gray-600 mb-6">Quick view of which areas need attention across your workforce</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedCategory.biomarkers.map((biomarker, index) => {
                    console.log('Biomarker data:', biomarker.name, {
                      employeeCount: biomarker.employeeCount,
                      status: biomarker.status,
                      value: biomarker.value,
                      optimalRange: biomarker.optimalRange
                    });
                    
                    const totalEmployees = 100;
                    // Cap employeeCount at total employees (API bug fix)
                    const outOfRange = Math.min(biomarker.employeeCount, totalEmployees);
                    const inRange = totalEmployees - outOfRange;
                    const outOfRangePercent = Math.round((outOfRange / totalEmployees) * 100);
                    const riskLevel = outOfRangePercent > 30 ? 'high' : outOfRangePercent > 15 ? 'medium' : 'low';
                    
                    return (
                      <div 
                        key={index} 
                        className={`relative group p-4 rounded-xl border-2 transition-all ${
                          riskLevel === 'high' ? 'bg-red-50 border-red-300 hover:bg-red-100' :
                          riskLevel === 'medium' ? 'bg-yellow-50 border-yellow-300 hover:bg-yellow-100' :
                          'bg-green-50 border-green-300 hover:bg-green-100'
                        }`}
                      >
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 whitespace-nowrap">
                          <div className="font-semibold mb-1">{biomarker.name}</div>
                          <div>✅ {inRange} employees in optimal range</div>
                          <div>⚠️ {outOfRange} employees need attention</div>
                          <div className="text-gray-300 mt-1">Target: {biomarker.optimalRange}</div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                        </div>
                        
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-gray-900 text-sm">{biomarker.name}</h4>
                          <div className={`w-3 h-3 rounded-full ${
                            riskLevel === 'high' ? 'bg-red-500' :
                            riskLevel === 'medium' ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}></div>
                        </div>
                        
                        <div className="text-center mb-2">
                          <div className={`text-2xl font-black mb-1 ${
                            riskLevel === 'high' ? 'text-red-600' :
                            riskLevel === 'medium' ? 'text-yellow-600' :
                            'text-green-600'
                          }`}>
                            {outOfRangePercent}%
                          </div>
                          <div className="text-xs text-gray-600">Need Attention</div>
                        </div>
                        
                        <div className={`text-center text-xs font-medium ${
                          riskLevel === 'high' ? 'text-red-700' :
                          riskLevel === 'medium' ? 'text-yellow-700' :
                          'text-green-700'
                        }`}>
                          {riskLevel === 'high' ? 'High Concern' :
                           riskLevel === 'medium' ? 'Monitor Closely' :
                           'Good Standing'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Insights */}
              <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-50">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">Key Insights</h3>
                <div className="space-y-3 sm:space-y-4">
                  {selectedCategory.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-blue-50 rounded-xl sm:rounded-2xl border border-blue-100">
                      <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg sm:rounded-xl flex-shrink-0">
                        <Info className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                      </div>
                      <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="p-4 sm:p-6 lg:p-8">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">Recommended Actions</h3>
                <div className="space-y-3 sm:space-y-4">
                  {selectedCategory.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-green-50 rounded-xl sm:rounded-2xl border border-green-100">
                      <div className="p-1.5 sm:p-2 bg-green-100 rounded-lg sm:rounded-xl flex-shrink-0">
                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                      </div>
                      <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HealthCategoryTrends;