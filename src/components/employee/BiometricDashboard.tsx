import React, { useState, useEffect } from 'react';
import { Droplets, Zap, Activity } from 'lucide-react';
import BiometricPanel, { BiomarkerData } from './BiometricPanel';
import { BiometricPanelSkeleton } from '../LoadingSkeletons';

interface PanelData {
  biomarkers: BiomarkerData[];
  overall: {
    status: 'optimal' | 'warning' | 'concern';
    text: string;
  };
}

interface BiometricPanelsData {
  lipidPanel: PanelData;
  thyroidPanel: PanelData;
  metabolicPanel: PanelData;
}

interface BiometricDashboardProps {
  userId: number;
}

const BiometricDashboard: React.FC<BiometricDashboardProps> = ({ userId }) => {
  const [panelsData, setPanelsData] = useState<BiometricPanelsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const fetchBiometricData = async () => {
      try {
        const response = await fetch(`/api/biometrics/panels?userId=${userId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch biometric data');
        }
        const data = await response.json();
        setPanelsData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchBiometricData();
  }, []);

  if (loading) {
    return (
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Lab Panels</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <BiometricPanelSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-8">
        <div className="text-red-500 text-center py-8">Error: {error}</div>
      </div>
    );
  }

  if (!panelsData) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Lab Panels</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BiometricPanel
          title="Lipid Panel"
          icon={Droplets}
          overallStatus={panelsData.lipidPanel.overall.status}
          overallStatusText={panelsData.lipidPanel.overall.text}
          biomarkers={panelsData.lipidPanel.biomarkers}
          defaultExpanded={true}
        />

        <BiometricPanel
          title="Thyroid Panel"
          icon={Activity}
          overallStatus={panelsData.thyroidPanel.overall.status}
          overallStatusText={panelsData.thyroidPanel.overall.text}
          biomarkers={panelsData.thyroidPanel.biomarkers}
          defaultExpanded={true}
        />

        <BiometricPanel
          title="Metabolic Panel"
          icon={Zap}
          overallStatus={panelsData.metabolicPanel.overall.status}
          overallStatusText={panelsData.metabolicPanel.overall.text}
          biomarkers={panelsData.metabolicPanel.biomarkers}
          defaultExpanded={true}
        />
      </div>
    </div>
  );
};

export default BiometricDashboard;