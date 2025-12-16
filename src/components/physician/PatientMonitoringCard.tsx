import React, { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

interface PatientMonitoringData {
  anomaliesDetected: number;
  criticalAlerts: number;
  routineFlags: number;
  recentAnomalies: Array<{ patientId: string; issue: string; severity: string }>;
}

const PatientMonitoringCard: React.FC = () => {
  const [data, setData] = useState<PatientMonitoringData>({
    anomaliesDetected: 0,
    criticalAlerts: 0,
    routineFlags: 0,
    recentAnomalies: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/physician/patient-alerts');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError('Failed to load monitoring data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-red-200">
        <div className="text-center text-red-600 text-sm">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200 h-[calc(100vh-26rem)] flex flex-col overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base lg:text-lg font-semibold text-gray-900">Patient Monitoring</h3>
        <AlertTriangle className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500" />
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full space-y-4">
          <div className="text-center p-3 lg:p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl lg:text-3xl font-bold text-red-600">{data.anomaliesDetected}</div>
            <div className="text-xs lg:text-sm text-gray-600">Anomalies Detected</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg lg:text-xl font-bold text-red-600">{data.criticalAlerts}</div>
              <div className="text-xs text-gray-600">Critical</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg lg:text-xl font-bold text-gray-900">{data.routineFlags}</div>
              <div className="text-xs text-gray-600">Routine</div>
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            <div className="text-xs lg:text-sm font-medium text-gray-900 mb-3">Recent Alerts</div>
            <div className="flex-1 overflow-y-auto space-y-2 min-h-0 pr-2 pb-4">
            {data.recentAnomalies.map((anomaly, index) => (
              <div key={index} className={`p-3 rounded-lg border-l-4 ${
                anomaly.severity === 'High' ? 'bg-red-50 border-red-400' : 
                anomaly.severity === 'Medium' ? 'bg-yellow-50 border-yellow-400' : 'bg-gray-50 border-gray-400'
              }`}>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-semibold text-gray-900">{anomaly.patientId}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    anomaly.severity === 'High' ? 'bg-red-100 text-red-700' : 
                    anomaly.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                  }`}>{anomaly.severity}</span>
                </div>
                <div className="text-xs text-gray-700">{anomaly.issue}</div>
              </div>
            ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientMonitoringCard;