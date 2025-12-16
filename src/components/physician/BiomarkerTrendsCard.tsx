import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, ChevronRight, X } from 'lucide-react';

interface BiomarkerData {
  biomarker: string;
  key: string;
  unit: string;
  panel: string;
  criticallyHigh: number;
  criticallyLow: number;
  totalAffected: number;
  prevalence: number;
  idealRange: string;
}

interface BiomarkerTrendsData {
  totalPatients: number;
  totalAffected: number;
  problematicBiomarkers: BiomarkerData[];
}

const BiomarkerTrendsCard: React.FC = () => {
  const [data, setData] = useState<BiomarkerTrendsData>({
    totalPatients: 0,
    totalAffected: 0,
    problematicBiomarkers: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBiomarker, setSelectedBiomarker] = useState<BiomarkerData | null>(null);
  const [modalData, setModalData] = useState<{
    biomarker: string;
    unit: string;
    idealRange: string;
    patients: Array<{
      patientName: string;
      value: number;
      status: string;
      labDate: string;
      userId: number;
    }>;
  } | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/physician/biomarker-trends');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError('Failed to load biomarker data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleBiomarkerClick = async (biomarker: BiomarkerData) => {
    setSelectedBiomarker(biomarker);
    setModalLoading(true);
    try {
      const response = await fetch(`/api/physician/biomarker-patients?biomarkerKey=${biomarker.key}`);
      if (!response.ok) throw new Error('Failed to fetch');
      const result = await response.json();
      setModalData(result);
    } catch (err) {
      console.error('Failed to load patient data:', err);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedBiomarker(null);
    setModalData(null);
  };

  if (error) {
    return (
      <div className="bg-white rounded-lg p-6 shadow-sm border border-red-200 h-full">
        <div className="text-center text-red-600 text-sm">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 h-[calc(100vh-11rem)] flex flex-col overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Critical Biomarkers</h3>
        <Activity className="w-6 h-6 text-gray-500" />
      </div>

      {loading ? (
        <div className="animate-pulse flex-1">
          <div className="h-20 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{data.totalPatients}</div>
              <div className="text-sm text-blue-700">Total Patients</div>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{data.totalAffected}</div>
              <div className="text-sm text-red-700">Affected Patients</div>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{data.problematicBiomarkers.length}</div>
              <div className="text-sm text-orange-700">Critical Biomarkers</div>
            </div>
          </div>

          {/* Biomarkers List */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-900">All Problematic Biomarkers</span>
              <span className="text-xs text-gray-500">Click to view patients</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 min-h-0">
              {data.problematicBiomarkers.map((biomarker, index) => (
                <div 
                  key={index} 
                  onClick={() => handleBiomarkerClick(biomarker)}
                  className="bg-white hover:bg-gray-50 transition-all duration-200 rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-800">{biomarker.biomarker}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-red-600">{biomarker.totalAffected}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                        <span className="bg-gray-100 px-2 py-1 rounded">{biomarker.panel}</span>
                        <span>Ideal: {biomarker.idealRange} {biomarker.unit}</span>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        {biomarker.criticallyHigh > 0 && (
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <span className="text-xs font-medium text-red-700">{biomarker.criticallyHigh} critically high</span>
                          </div>
                        )}
                        {biomarker.criticallyLow > 0 && (
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-xs font-medium text-blue-700">{biomarker.criticallyLow} critically low</span>
                          </div>
                        )}
                        <span className="text-xs text-gray-500 ml-auto">{biomarker.prevalence}% of patients</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {data.problematicBiomarkers.length === 0 && (
                <div className="text-center text-green-600 text-sm py-12 bg-green-50 rounded-lg border border-green-200">
                  <AlertTriangle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="font-medium">✓ All biomarkers within optimal ranges</div>
                  <div className="text-xs text-green-700 mt-1">No critical values detected</div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
      
      {/* Modal */}
      {selectedBiomarker && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{backgroundColor: 'rgba(0, 0, 0, 0.3)'}}>
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedBiomarker.biomarker} - Critical Patients
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {modalLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="animate-pulse text-gray-500">Loading patient data...</div>
              </div>
            ) : modalData ? (
              <div className="flex-1 overflow-hidden flex flex-col">
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Ideal Range:</span> {modalData.idealRange} {modalData.unit}
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                  <div className="space-y-2">
                    {modalData.patients?.map((patient, index: number) => (
                      <div key={index} className={`p-4 rounded-lg border-l-4 ${
                        patient.status === 'critically_high' ? 'bg-red-50 border-red-400' : 'bg-blue-50 border-blue-400'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{patient.patientName}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            patient.status === 'critically_high' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {patient.status === 'critically_high' ? 'Critically High' : 'Critically Low'}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Value:</span>
                            <span className="ml-1 font-medium text-gray-900">{patient.value} {modalData.unit}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Lab Date:</span>
                            <span className="ml-1 text-gray-900">{new Date(patient.labDate).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Patient ID:</span>
                            <span className="ml-1 text-gray-900">{patient.userId}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {modalData.patients?.length === 0 && (
                      <div className="text-center text-gray-500 py-8">
                        No patients found with critical values for this biomarker.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-red-500">
                Failed to load patient data
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BiomarkerTrendsCard;