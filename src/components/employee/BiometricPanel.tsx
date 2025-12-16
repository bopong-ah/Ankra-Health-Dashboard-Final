import React, { useState } from 'react';
import { Heart, Droplets, Zap, Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

export interface BiomarkerData {
  name: string;
  value: string;
  unit: string;
  status: 'optimal' | 'warning' | 'concern';
  statusText: string;
  optimalRange: string;
  percentageInRange: number;
}

// Helper function to map detailed statuses to panel statuses
const mapStatusToPanelStatus = (status: string): 'optimal' | 'warning' | 'concern' => {
  switch (status.toLowerCase()) {
    case 'optimal':
      return 'optimal';
    case 'below optimal':
    case 'above optimal':
      return 'warning';
    case 'critically low':
    case 'critically high':
      return 'concern';
    default:
      return 'optimal';
  }
};

const getBiomarkerIcon = (name: string) => {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'Total Cholesterol': Heart,
    'Triglycerides': Droplets,
    'HDL Cholesterol': Heart,
    'LDL Cholesterol': Heart,
    'TSH': Activity,
    'Glucose (Fasting)': Zap,
    'Hemoglobin A1c': Droplets,
    'Vitamin D': Activity,
  };
  return iconMap[name] || Activity;
};

const getStatusIcon = (status: 'optimal' | 'warning' | 'concern') => {
  const statusIconMap = {
    optimal: CheckCircle,
    warning: AlertTriangle,
    concern: XCircle,
  };
  return statusIconMap[status];
};

export { mapStatusToPanelStatus };

export interface BiometricPanelProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  overallStatus: 'optimal' | 'warning' | 'concern';
  overallStatusText: string;
  biomarkers: BiomarkerData[];
  defaultExpanded?: boolean;
}

const BiometricPanel: React.FC<BiometricPanelProps> = ({
  title,
  icon: Icon,
  overallStatus,
  overallStatusText,
  biomarkers,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const statusStyles = {
    optimal: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    concern: 'bg-red-100 text-red-800',
  };

  const dotStyles = {
    optimal: 'bg-green-500',
    warning: 'bg-yellow-500',
    concern: 'bg-red-500',
  };

  const barStyles = {
    optimal: 'bg-gradient-to-r from-green-500 to-teal-400',
    warning: 'bg-gradient-to-r from-yellow-400 to-orange-400',
    concern: 'bg-gradient-to-r from-red-500 to-red-600',
  };

  const headerBgStyles = {
    optimal: 'bg-gradient-to-r from-green-50 to-green-100 border-green-200',
    warning: 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200',
    concern: 'bg-gradient-to-r from-red-50 to-red-100 border-red-200',
  };

  const iconStyles = {
    optimal: 'text-green-600',
    warning: 'text-yellow-600',
    concern: 'text-red-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md">
      {/* Header */}
      <div
        onClick={handleToggle}
        className={`p-4 cursor-pointer flex justify-between items-center border-b ${headerBgStyles[overallStatus]} hover:opacity-90 transition-opacity`}
      >
        <div className="flex items-center gap-3">
          <Icon className={`h-4 w-4 ${iconStyles[overallStatus]}`} />
          <h3 className="text-sm font-medium text-gray-800">{title}</h3>
          <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${statusStyles[overallStatus]}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[overallStatus]}`}></span>
            {overallStatusText}
          </span>
        </div>
        <span className={`text-sm text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-200 ease-in-out ${
          isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}
      >
        <div className="p-3 space-y-2">
          {biomarkers.map((biomarker, index) => (
            <div key={index} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    {React.createElement(getBiomarkerIcon(biomarker.name), { className: 'h-3 w-3 text-gray-500' })}
                    <span className="text-xs font-medium text-gray-700">{biomarker.name}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 items-center">
                  <div className="text-left">
                    <span className="text-sm font-semibold text-gray-900">
                      {biomarker.value} {biomarker.unit}
                    </span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {React.createElement(getStatusIcon(biomarker.status), { className: `h-3 w-3 ${iconStyles[biomarker.status]}` })}
                      <span className={`text-xs font-medium ${iconStyles[biomarker.status]}`}>
                        {biomarker.statusText}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Optimal</div>
                    <div className="text-xs font-medium text-gray-700">{biomarker.optimalRange}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BiometricPanel;