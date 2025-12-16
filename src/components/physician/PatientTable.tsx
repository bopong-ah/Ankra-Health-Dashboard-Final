import React, { useState, useEffect } from 'react';
import { Search, Filter, AlertTriangle, Eye, FileText } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  age: number;
  healthScore: number;
  riskLevel: string;
  lastLabDate: string;
  conditions: string[];
  criticalValues: number;
  userId: number;
  mostRecentA1c?: number;
  mostRecentCholesterol?: number;
  mostRecentCreatinine?: number;
}

const PatientTable: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');


  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch('/api/physician/patients');
        if (response.ok) {
          const data = await response.json();
          setPatients(data.patients);
        }
      } catch (error) {
        console.error('Error fetching patients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (patient.conditions && patient.conditions.some(condition =>
        condition.toLowerCase().includes(searchTerm.toLowerCase())
      ));
    const matchesFilter = filterRisk === 'all' || patient.riskLevel === filterRisk;
    return matchesSearch && matchesFilter;
  });



  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[calc(100vh-200px)] flex flex-col">
      {/* Header with Search and Filter */}
      <div className="p-4 lg:p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Patient Directory ({filteredPatients.length})</h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
              />
            </div>
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-900"
            >
              <option value="all">All Risk Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
        </div>

        <div className="text-sm text-gray-700">
          Showing {filteredPatients.length} patients
        </div>
      </div>

      {/* Table */}
      <div className="overflow-auto flex-1">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Conditions</th>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Last Lab</th>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Critical</th>
              <th className="px-2 sm:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50 h-16">
                <td className="px-2 sm:px-4 lg:px-6 py-3 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                    <div className="text-xs text-gray-500">{patient.id} • Age {patient.age}</div>
                    <div className="sm:hidden text-xs text-gray-600 mt-1">
                      {patient.conditions && patient.conditions.length > 0 ? patient.conditions[0] : 'No conditions'}
                    </div>
                  </div>
                </td>
                <td className="px-2 sm:px-4 lg:px-6 py-3 whitespace-nowrap">
                  <div className={`text-sm font-bold ${getScoreColor(patient.healthScore)}`}>
                    {patient.healthScore}
                  </div>
                </td>
                <td className="px-2 sm:px-4 lg:px-6 py-3 align-top hidden sm:table-cell">
                  <div className="text-sm text-gray-900">
                    {patient.conditions && patient.conditions.length > 0 ? (
                      patient.conditions.slice(0, 1).map((condition, index) => (
                        <div key={index} className="text-xs bg-gray-100 px-2 py-1 rounded mb-1">
                          {condition}
                        </div>
                      ))
                    ) : (
                      <span className="text-gray-500 text-xs">None</span>
                    )}
                    {patient.conditions && patient.conditions.length > 1 && (
                      <div className="text-xs text-gray-500">+{patient.conditions.length - 1}</div>
                    )}
                  </div>
                </td>
                <td className="px-2 sm:px-4 lg:px-6 py-3 whitespace-nowrap text-xs text-gray-900 hidden md:table-cell">
                  {patient.lastLabDate}
                </td>
                <td className="px-2 sm:px-4 lg:px-6 py-3 whitespace-nowrap">
                  {patient.criticalValues > 0 ? (
                    <div className="flex items-center">
                      <AlertTriangle className="w-3 h-3 text-red-500 mr-1" />
                      <span className="text-xs font-medium text-red-600">{patient.criticalValues}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-500">0</span>
                  )}
                </td>
                <td className="px-2 sm:px-4 lg:px-6 py-3 whitespace-nowrap">
                  <div className="flex space-x-1">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Eye className="w-3 h-3" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <FileText className="w-3 h-3" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientTable;