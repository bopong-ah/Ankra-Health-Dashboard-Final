import React from 'react';
import { FileText } from 'lucide-react';

const EmployerReports: React.FC = () => {
  return (
    <div>
      <div className="flex items-center mb-6">
        <FileText className="h-8 w-8 text-blue-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Reports</h1>
          <p className="text-gray-600 mt-1">Generate compliance and health summary reports</p>
        </div>
      </div>

      {/* Report Generation Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Reports</h2>
          <div className="space-y-3">
            <button className="w-full p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
              <div className="font-semibold text-blue-800">Monthly Health Summary</div>
              <div className="text-blue-600 text-sm">Workforce health overview for November 2024</div>
            </button>
            <button className="w-full p-4 text-left bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors">
              <div className="font-semibold text-green-800">Compliance Report</div>
              <div className="text-green-600 text-sm">HIPAA and wellness program compliance</div>
            </button>
            <button className="w-full p-4 text-left bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors">
              <div className="font-semibold text-purple-800">ROI Analysis</div>
              <div className="text-purple-600 text-sm">Program cost-benefit analysis</div>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Custom Report Builder</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg text-gray-700">
                <option>Health Metrics Summary</option>
                <option>Risk Assessment Report</option>
                <option>Engagement Analytics</option>
                <option>Cost Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg text-gray-700">
                <option>Last 30 days</option>
                <option>Last 3 months</option>
                <option>Last 6 months</option>
                <option>Last year</option>
              </select>
            </div>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Reports</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-semibold text-gray-800">Q3 2024 Health Summary</div>
              <div className="text-gray-600 text-sm">Generated on Nov 15, 2024</div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">View</button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Download</button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-semibold text-gray-800">Compliance Audit Report</div>
              <div className="text-gray-600 text-sm">Generated on Nov 10, 2024</div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">View</button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Download</button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="font-semibold text-gray-800">Risk Assessment Analysis</div>
              <div className="text-gray-600 text-sm">Generated on Nov 5, 2024</div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">View</button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Download</button>
            </div>
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Report Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-2">Executive Summary</h3>
            <p className="text-gray-600 text-sm mb-4">High-level health program overview for leadership</p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Use Template</button>
          </div>
          <div className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-2">Detailed Analytics</h3>
            <p className="text-gray-600 text-sm mb-4">Comprehensive health metrics and trends</p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Use Template</button>
          </div>
          <div className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-2">Regulatory Compliance</h3>
            <p className="text-gray-600 text-sm mb-4">HIPAA and wellness program compliance status</p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Use Template</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerReports;