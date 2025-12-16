import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Upload, Heart, Zap, Droplets, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import BiometricDashboard from '@/components/employee/BiometricDashboard';
import UserOverview from '@/components/employee/HealthOverview';
import BiometricCard from '@/components/employee/BiometricCard';
import BiometricDetailModal from '@/components/employee/BiometricDetailModal';

const testUserId = 56;

const EmployeeDashboard: React.FC = () => {
  const [biomarkers, setBiomarkers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBiomarker, setSelectedBiomarker] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const fetchBiomarkers = async () => {
      try {
        const response = await fetch(`/api/employee/biomarkers?userId=${testUserId}`);
        if (response.ok) {
          const data = await response.json();
          setBiomarkers(data.biomarkers);
        }
      } catch (error) {
        console.error('Error fetching biomarkers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBiomarkers();
  }, []);

  const filteredBiomarkers = biomarkers.filter(biomarker => {
    if (activeTab === 'all') return true;
    if (activeTab === 'optimal') return biomarker.status === 'optimal';
    if (activeTab === 'critical') return biomarker.status === 'critically low' || biomarker.status === 'critically high';
    if (activeTab === 'suboptimal') return biomarker.status === 'below optimal' || biomarker.status === 'above optimal';
    return true;
  });

  const tabs = [
    { id: 'all', label: 'ALL', icon: null },
    { id: 'optimal', label: 'Optimal', icon: CheckCircle },
    { id: 'suboptimal', label: 'Suboptimal', icon: AlertTriangle },
    { id: 'critical', label: 'Critical', icon: XCircle }
  ];

  return (
    <div className="space-y-6 pb-6">
      <div className="flex items-center mb-6">
        <LayoutDashboard className="h-8 w-8 text-green-600 mr-3" />
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Personal Health Dashboard</h1>
      </div>

      <UserOverview className="mb-8" userId={testUserId} />

      {/* Lab Results Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              🔬 Biomarkers
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Biomarker Cards */}
          <div className="max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pr-2">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-gray-200 rounded-2xl p-4 animate-pulse h-32" />
              ))
            ) : (
              filteredBiomarkers.map((biomarker, index) => (
                <BiometricCard
                  key={index}
                  name={biomarker.name}
                  value={parseFloat(biomarker.value).toFixed(1)}
                  unit={biomarker.unit}
                  status={biomarker.status}
                  lastTest={biomarker.lastTest}
                  trend={biomarker.trend}
                  category={biomarker.category || 'Other Labs'}
                  ranges={biomarker.ranges || {
                    low: 0,
                    optimalMin: 0,
                    optimalMax: 100,
                    high: 200
                  }}
                  currentValue={parseFloat(biomarker.value)}
                  onClick={() => {
                    const nameToKeyMap: Record<string, string> = {
                      'Total Cholesterol': 'totalCholesterol',
                      'HDL Cholesterol': 'hdl',
                      'LDL Cholesterol': 'ldl',
                      'Triglycerides': 'triglycerides',
                      'Chol/HDL Ratio': 'cholHdlRatio',
                      'Non-HDL Cholesterol': 'nonHdlCholesterol',
                      'Trig/Chol Ratio': 'trigCholRatio',
                      'Hemoglobin A1c': 'hemoglobinA1c',
                      'Vitamin D (25-OH)': 'vitaminD',
                      'TSH': 'tsh',
                      'T3 Uptake': 't3Uptake',
                      'T4 (Total)': 't4Total',
                      'Free T4 Index': 'freeT4Index',
                      'Glucose': 'glucose',
                      'CRP': 'crp',
                      'Homocysteine': 'homocysteine',
                      'Insulin': 'insulin',
                      'WBC': 'wbc',
                      'RBC': 'rbc',
                      'Hemoglobin': 'hemoglobin',
                      'Hematocrit': 'hematocrit',
                      'MCV': 'mcv',
                      'MCH': 'mch',
                      'MCHC': 'mchc',
                      'RDW': 'rdw',
                      'Platelet Count': 'plateletCount',
                      'MPV': 'mpv'
                    };
                    
                    const biomarkerKey = nameToKeyMap[biomarker.name] || biomarker.name.toLowerCase().replace(/\s+/g, '');
                    
                    setSelectedBiomarker({
                      biomarkerKey,
                      currentValue: parseFloat(biomarker.value),
                      status: biomarker.status,
                      unit: biomarker.unit,
                      category: biomarker.category || 'Other Labs',
                      ranges: {
                        optimalMin: biomarker.ranges?.optimalMin || 0,
                        optimalMax: biomarker.ranges?.optimalMax || 100
                      },
                      history: biomarker.history || []
                    });
                  }}
                />
              ))
            )}
            </div>
          </div>
        </div>
      </div>

      <BiometricDashboard userId={testUserId} />

      {/* Detail Modal */}
      {selectedBiomarker && (
        <BiometricDetailModal
          isOpen={!!selectedBiomarker}
          onClose={() => setSelectedBiomarker(null)}
          {...selectedBiomarker}
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;