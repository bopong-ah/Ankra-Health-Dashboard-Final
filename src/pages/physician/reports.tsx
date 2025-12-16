import React, { useState } from 'react';
import { BarChart3, Download, Calendar, Filter, FileText, TrendingUp, Users, Activity } from 'lucide-react';

const PhysicianReports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('population');
  const [dateRange, setDateRange] = useState('30days');

  const reportTypes = [
    {
      id: 'population',
      name: 'Population Health Analytics',
      description: 'Aggregate health trends across patient population',
      icon: Users,
      metrics: [
        { label: 'Average Health Score', value: '76.8', change: '+2.3%' },
        { label: 'High Risk Patients', value: '142', change: '-5.2%' },
        { label: 'Biomarker Improvements', value: '68%', change: '+12.1%' },
        { label: 'Engagement Rate', value: '84%', change: '+7.8%' }
      ]
    },
    {
      id: 'individual',
      name: 'Individual Patient Reports',
      description: 'Detailed health summaries for specific patients',
      icon: FileText,
      metrics: [
        { label: 'Reports Generated', value: '234', change: '+18.5%' },
        { label: 'PDF Exports', value: '156', change: '+22.3%' },
        { label: 'Avg Report Length', value: '4.2 pages', change: '+0.3' },
        { label: 'Completion Rate', value: '96%', change: '+1.2%' }
      ]
    },
    {
      id: 'ai',
      name: 'AI Validation Reports',
      description: 'AI recommendation accuracy and validation metrics',
      icon: Activity,
      metrics: [
        { label: 'Recommendations Reviewed', value: '1,247', change: '+34.2%' },
        { label: 'Accuracy Rate', value: '89.3%', change: '+2.1%' },
        { label: 'Approved Recommendations', value: '78%', change: '+5.4%' },
        { label: 'Clinical Relevance', value: '92%', change: '+1.8%' }
      ]
    },
    {
      id: 'outcomes',
      name: 'Clinical Outcomes',
      description: 'Treatment effectiveness and patient progress tracking',
      icon: TrendingUp,
      metrics: [
        { label: 'Improved Health Scores', value: '67%', change: '+8.9%' },
        { label: 'Goal Achievement Rate', value: '73%', change: '+11.2%' },
        { label: 'Risk Reduction', value: '45%', change: '+6.7%' },
        { label: 'Patient Satisfaction', value: '4.6/5', change: '+0.2' }
      ]
    }
  ];

  const recentReports = [
    {
      id: 'RPT-001',
      name: 'Q4 2023 Population Health Summary',
      type: 'Population Analytics',
      generated: '2024-01-15',
      size: '2.4 MB',
      status: 'Completed'
    },
    {
      id: 'RPT-002',
      name: 'High-Risk Patient Cohort Analysis',
      type: 'Risk Assessment',
      generated: '2024-01-14',
      size: '1.8 MB',
      status: 'Completed'
    },
    {
      id: 'RPT-003',
      name: 'AI Recommendation Validation - December',
      type: 'AI Analytics',
      generated: '2024-01-13',
      size: '956 KB',
      status: 'Processing'
    },
    {
      id: 'RPT-004',
      name: 'Biomarker Trend Analysis',
      type: 'Clinical Outcomes',
      generated: '2024-01-12',
      size: '3.1 MB',
      status: 'Completed'
    }
  ];

  const currentReport = reportTypes.find(report => report.id === selectedReport);
  const Icon = currentReport?.icon || BarChart3;

  return (
    <div className="min-h-screen bg-gray-100 -m-6 p-4 lg:p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Clinical Reports</h1>
                <p className="text-sm text-gray-600">Generate and manage clinical analytics reports</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="1year">Last Year</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Report Type Selection */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Report Categories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
            {reportTypes.map(report => {
              const ReportIcon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedReport === report.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <ReportIcon className={`w-6 h-6 mb-2 ${
                    selectedReport === report.id ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                  <h3 className="font-medium text-gray-900 mb-1">{report.name}</h3>
                  <p className="text-sm text-gray-600">{report.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Current Report Metrics */}
        {currentReport && (
          <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <Icon className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">{currentReport.name}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentReport.metrics.map((metric, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                  <div className="text-sm text-gray-600 mb-2">{metric.label}</div>
                  <div className={`text-xs font-medium ${
                    metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change} vs last period
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Reports */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 lg:p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Generated</th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentReports.map(report => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-4 lg:px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{report.name}</div>
                      <div className="text-sm text-gray-500">{report.id}</div>
                    </td>
                    <td className="px-4 lg:px-6 py-4 text-sm text-gray-900">{report.type}</td>
                    <td className="px-4 lg:px-6 py-4 text-sm text-gray-900">{report.generated}</td>
                    <td className="px-4 lg:px-6 py-4 text-sm text-gray-900">{report.size}</td>
                    <td className="px-4 lg:px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        report.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        report.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-4 lg:px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          View
                        </button>
                        {report.status === 'Completed' && (
                          <button className="text-green-600 hover:text-green-800 text-sm">
                            Download
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysicianReports;