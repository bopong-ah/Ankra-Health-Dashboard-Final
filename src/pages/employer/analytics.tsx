import React from 'react';
import { BarChart3 } from 'lucide-react';

const EmployerAnalytics: React.FC = () => {
  return (
    <div>
      <div className="flex items-center mb-6">
        <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Analytics</h1>
          <p className="text-gray-600 mt-1">Deep dive into workforce health trends and insights</p>
        </div>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-3xl font-black text-blue-600 mb-2">87%</div>
          <div className="text-sm font-medium text-gray-600">Health Score Average</div>
          <div className="text-xs text-green-600 mt-1">↗ +5.2% vs last month</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-3xl font-black text-green-600 mb-2">342</div>
          <div className="text-sm font-medium text-gray-600">Active Participants</div>
          <div className="text-xs text-green-600 mt-1">↗ +12 new this week</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-3xl font-black text-orange-600 mb-2">23%</div>
          <div className="text-sm font-medium text-gray-600">High Risk Employees</div>
          <div className="text-xs text-red-600 mt-1">↗ +2.1% needs attention</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-3xl font-black text-purple-600 mb-2">$2.4M</div>
          <div className="text-sm font-medium text-gray-600">Projected Savings</div>
          <div className="text-xs text-green-600 mt-1">↗ Annual healthcare costs</div>
        </div>
      </div>

      {/* Analytics Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Trend Analysis</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="font-medium text-gray-700">Metabolic Health Trends</span>
              <span className="text-blue-600 font-semibold">↗ Improving</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <span className="font-medium text-gray-700">Cardiovascular Metrics</span>
              <span className="text-yellow-600 font-semibold">→ Stable</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-gray-700">Engagement Rates</span>
              <span className="text-green-600 font-semibold">↗ Strong Growth</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Risk Modeling</h2>
          <div className="space-y-4">
            <div className="p-4 border-l-4 border-red-400 bg-red-50">
              <h3 className="font-semibold text-red-800">High Risk Factors</h3>
              <p className="text-red-600 text-sm mt-1">Diabetes, Hypertension, Obesity</p>
            </div>
            <div className="p-4 border-l-4 border-yellow-400 bg-yellow-50">
              <h3 className="font-semibold text-yellow-800">Moderate Risk</h3>
              <p className="text-yellow-600 text-sm mt-1">Pre-diabetes, Elevated Cholesterol</p>
            </div>
            <div className="p-4 border-l-4 border-green-400 bg-green-50">
              <h3 className="font-semibold text-green-800">Low Risk</h3>
              <p className="text-green-600 text-sm mt-1">Optimal health markers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cost Analysis Section */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Cost Analysis & ROI</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-purple-50 rounded-xl">
            <div className="text-2xl font-black text-purple-600 mb-2">$1,250</div>
            <div className="text-sm font-medium text-gray-600">Cost per Employee</div>
            <div className="text-xs text-purple-600 mt-1">Annual program cost</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-xl">
            <div className="text-2xl font-black text-green-600 mb-2">$3,800</div>
            <div className="text-sm font-medium text-gray-600">Savings per Employee</div>
            <div className="text-xs text-green-600 mt-1">Reduced healthcare costs</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <div className="text-2xl font-black text-blue-600 mb-2">304%</div>
            <div className="text-sm font-medium text-gray-600">Return on Investment</div>
            <div className="text-xs text-blue-600 mt-1">Program ROI</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerAnalytics;