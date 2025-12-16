import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, Heart, Droplets, Zap, FlaskConical } from 'lucide-react';
import BiometricCard from '../../../components/employee/BiometricCard';
import LabSummary from '../../../components/employee/LabSummary';
import BiometricDetailModal from '../../../components/employee/BiometricDetailModal';
import { BIOMARKER_RANGES, BIOMARKER_PANELS } from '../../../config/biomarkerRanges';
import { LAB_DESCRIPTIONS } from '../../../config/labDescriptions';
import { PANEL_COLORS } from '../../../config/panelColors';

const LabDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [labData, setLabData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBiomarker, setSelectedBiomarker] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchLabData = async () => {
        try {
          const response = await fetch(`/api/employee/lab/${id}`);
          if (response.ok) {
            const data = await response.json();
            setLabData(data);
          }
        } catch (error) {
          console.error('Error fetching lab data:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchLabData();
    }
  }, [id]);

  const handleBiomarkerClick = async (biomarkerKey: string, currentValue: number, status: string, category: string) => {
    const range = BIOMARKER_RANGES[biomarkerKey];
    if (!range) return;

    // Fetch biomarker history for trend chart
    let history = [];
    try {
      const response = await fetch('/api/employee/biomarkers');
      if (response.ok) {
        const data = await response.json();
        const biomarker = data.biomarkers?.find((b: any) => 
          b.name.toLowerCase().replace(/\s+/g, '') === biomarkerKey.toLowerCase()
        );
        history = biomarker?.history || [];
      }
    } catch (error) {
      console.error('Error fetching biomarker history:', error);
    }

    setSelectedBiomarker({
      biomarkerKey,
      currentValue,
      status,
      unit: range.unit,
      category,
      ranges: {
        optimalMin: range.idealMin || range.normalMin,
        optimalMax: range.idealMax || range.normalMax
      },
      history
    });
    setIsModalOpen(true);
  };

  const getLabResults = () => {
    if (!labData) return [];

    const getStatus = (key: string, value: number): 'normal' | 'borderline high' | 'elevated' | 'in range' => {
      const range = BIOMARKER_RANGES[key];
      if (!range) return 'normal';

      const optimalMin = range.idealMin || range.normalMin;
      const optimalMax = range.idealMax || range.normalMax;

      if (value >= optimalMin && value <= optimalMax) {
        return 'in range';
      } else if (value > optimalMax && value < range.high) {
        return 'borderline high';
      } else if (value >= range.high || value < range.low) {
        return 'elevated';
      }
      return 'normal';
    };

    return Object.entries(labData)
      .filter(([key, value]) =>
        typeof value === 'number' &&
        !['id', 'userId', 'createdWhen'].includes(key) &&
        value !== null &&
        BIOMARKER_RANGES[key]
      )
      .map(([key, value]) => {
        const range = BIOMARKER_RANGES[key];
        const optimalMin = range.idealMin || range.normalMin;
        const optimalMax = range.idealMax || range.normalMax;

        return {
          name: range.name,
          value: (value as number).toFixed(1),
          unit: range.unit,
          status: getStatus(key, value as number),
          lastTest: new Date(labData.createdWhen).toLocaleDateString(),
          category: range.panel,
          ranges: {
            low: Math.max(0, (value as number) * 0.7),
            optimalMin,
            optimalMax,
            high: Math.max((value as number) * 1.3, range.high)
          },
          currentValue: value as number,
          onClick: () => handleBiomarkerClick(key, value as number, getStatus(key, value as number), range.panel)
        };
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const results = getLabResults();
  const normalCount = results.filter(r => r.status === 'in range' || r.status === 'normal').length;
  const abnormalCount = results.length - normalCount;
  const normalPercentage = Math.round((normalCount / results.length) * 100);

  const getPanelDescription = (category: string) => {
    const descriptions = {
      'Lipid Panel': 'Measures cholesterol and triglycerides to assess cardiovascular health and heart disease risk.',
      'CBC': 'Complete Blood Count evaluates your blood cells and can detect infections, anemia, and blood disorders.',
      'Thyroid Panel': 'Assesses thyroid function, which regulates metabolism, energy levels, and body temperature.',
      'Other Labs': 'Additional important markers for diabetes, inflammation, and nutritional status.'
    };
    return descriptions[category as keyof typeof descriptions] || '';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-teal-600 hover:text-teal-700 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>

        {labData ? (
          <div className="space-y-6">
            <LabSummary
              testDate={new Date(labData.createdWhen).toLocaleDateString()}
              totalTests={results.length}
              normalCount={normalCount}
              abnormalCount={abnormalCount}
            />

            {/* Health Score Interpretation */}
            <div className={`rounded-2xl p-4 border ${
              normalPercentage >= 90 ? 'bg-green-50 border-green-200' :
              normalPercentage >= 75 ? 'bg-blue-50 border-blue-200' :
              normalPercentage >= 60 ? 'bg-orange-50 border-orange-200' :
              'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 mt-0.5 ${
                  normalPercentage >= 90 ? 'text-green-600' :
                  normalPercentage >= 75 ? 'text-blue-600' :
                  normalPercentage >= 60 ? 'text-orange-600' :
                  'text-red-600'
                }`}>
                  {normalPercentage >= 90 ? '✓' : normalPercentage >= 60 ? '⚠' : '⚠'}
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${
                    normalPercentage >= 90 ? 'text-green-800' :
                    normalPercentage >= 75 ? 'text-blue-800' :
                    normalPercentage >= 60 ? 'text-orange-800' :
                    'text-red-800'
                  }`}>Health Assessment</h3>
                  <p className="text-sm text-gray-700">{
                    normalPercentage >= 90 ? 'Excellent health profile! Your lab results show optimal health markers.' :
                    normalPercentage >= 75 ? 'Good health profile with some areas for improvement.' :
                    normalPercentage >= 60 ? 'Moderate health profile. Consider lifestyle changes to improve your markers.' :
                    'Several markers need attention. Consult with your healthcare provider.'
                  }</p>
                </div>
              </div>
            </div>

            {/* Educational Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-500">❤️</span>
                  <h3 className="font-semibold text-gray-900">Understanding Your Results</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Lab results provide insights into your body's functions and help identify potential health risks early.
                </p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="flex items-start gap-1">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Normal ranges are based on healthy population averages</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Trends over time are more important than single values</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Always discuss results with your healthcare provider</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-blue-500">🛡️</span>
                  <h3 className="font-semibold text-gray-900">Taking Action</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Small lifestyle changes can significantly improve your lab results and overall health.
                </p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="flex items-start gap-1">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Focus on whole foods and regular exercise</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Manage stress and prioritize quality sleep</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Stay consistent with healthy habits</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Next Steps */}
            {abnormalCount > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-amber-600 mt-0.5">ℹ️</span>
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-1">Recommended Next Steps</h3>
                    <p className="text-sm text-amber-700 mb-2">
                      You have {abnormalCount} marker{abnormalCount > 1 ? 's' : ''} that may benefit from attention.
                    </p>
                    <ul className="text-sm text-amber-700 space-y-1">
                      <li>• Review the detailed information for each marker below</li>
                      <li>• Consider the lifestyle tips provided for improvement</li>
                      <li>• Schedule a follow-up with your healthcare provider</li>
                      <li>• Track your progress with future lab tests</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {Object.keys(BIOMARKER_PANELS).map(category => {
              const categoryResults = results.filter(r => r.category === category);
              if (categoryResults.length === 0) return null;
              
              const panelColor = PANEL_COLORS[category as keyof typeof PANEL_COLORS];

              return (
                <div key={category} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className={`bg-gradient-to-r ${panelColor?.light || 'from-gray-50'} to-white p-6 border-b ${panelColor?.border || 'border-gray-200'}`}>
                    <div className="flex items-center gap-3 mb-2">
                      {category === 'Lipid Panel' && <Heart className={`w-5 h-5 ${panelColor?.text || 'text-gray-900'}`} />}
                      {category === 'CBC' && <Droplets className={`w-5 h-5 ${panelColor?.text || 'text-gray-900'}`} />}
                      {category === 'Thyroid Panel' && <Zap className={`w-5 h-5 ${panelColor?.text || 'text-gray-900'}`} />}
                      {category === 'Other Labs' && <FlaskConical className={`w-5 h-5 ${panelColor?.text || 'text-gray-900'}`} />}
                      <h2 className={`text-lg font-bold ${panelColor?.text || 'text-gray-900'}`}>{category}</h2>
                    </div>
                    <p className="text-sm text-gray-600">{getPanelDescription(category)}</p>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categoryResults.map((result, index) => (
                        <BiometricCard key={index} {...result} />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Educational Footer */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Important Reminders</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">About Your Results</h4>
                  <ul className="space-y-1">
                    <li>• Lab values can vary based on time of day, recent meals, and other factors</li>
                    <li>• Trends over multiple tests are more meaningful than single results</li>
                    <li>• Reference ranges may vary between laboratories</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Next Steps</h4>
                  <ul className="space-y-1">
                    <li>• Discuss any concerns with your healthcare provider</li>
                    <li>• Follow up on abnormal results as recommended</li>
                    <li>• Maintain healthy lifestyle habits between tests</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-500 text-lg">Lab results not found</p>
          </div>
        )}

        {selectedBiomarker && (
          <BiometricDetailModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            {...selectedBiomarker}
          />
        )}
      </div>
    </div>
  );
};

export default LabDetailPage;