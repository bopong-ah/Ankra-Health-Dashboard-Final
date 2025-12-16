import React from 'react';
import { X, Heart, TrendingUp, Lightbulb, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react';
import { LAB_DESCRIPTIONS } from '../../config/labDescriptions';
import { PANEL_COLORS } from '../../config/panelColors';

interface BiometricDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  biomarkerKey: string;
  currentValue: number;
  status: string;
  unit: string;
  category: string;
  ranges: {
    optimalMin: number;
    optimalMax: number;
  };
  history?: Array<{ date: string; value: number; labId?: number }>;
}

const BiometricDetailModal: React.FC<BiometricDetailModalProps> = ({
  isOpen,
  onClose,
  biomarkerKey,
  currentValue,
  status,
  unit,
  category,
  ranges,
  history
}) => {
  if (!isOpen) return null;

  const labInfo = LAB_DESCRIPTIONS[biomarkerKey];
  if (!labInfo) return null;

  const getStatusIcon = () => {
    switch (status.toLowerCase()) {
      case 'in range':
      case 'normal':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'borderline high':
      case 'above optimal':
        return <AlertCircle className="w-6 h-6 text-orange-500" />;
      case 'elevated':
      case 'high':
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      default:
        return <AlertCircle className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusMessage = () => {
    if (status === 'in range' || status === 'normal') {
      return labInfo.whatItMeans.normal;
    } else if (status === 'elevated' || status === 'borderline high') {
      return labInfo.whatItMeans.high;
    } else {
      return labInfo.whatItMeans.low;
    }
  };

  const getActionPlan = () => {
    if (status === 'in range' || status === 'normal') {
      return {
        title: "Maintain Your Health",
        actions: [
          "Continue your current healthy lifestyle habits",
          "Regular monitoring to maintain optimal levels",
          "Keep up with preventive care appointments"
        ]
      };
    } else {
      return {
        title: "Improvement Plan",
        actions: [
          "Implement the lifestyle tips provided below",
          "Monitor progress with follow-up testing",
          "Consult with your healthcare provider for personalized advice",
          "Consider working with a nutritionist or health coach"
        ]
      };
    }
  };

  const actionPlan = getActionPlan();

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`sticky top-0 ${PANEL_COLORS[category as keyof typeof PANEL_COLORS]?.light || 'bg-white'} border-b ${PANEL_COLORS[category as keyof typeof PANEL_COLORS]?.border || 'border-gray-200'} p-6 rounded-t-2xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {getStatusIcon()}
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h2 className="text-xl font-bold text-gray-900">{labInfo.name}</h2>
                  <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">{category}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="font-semibold text-lg">{currentValue.toFixed(1)} {unit}</span>
                  <span className={`px-3 py-1 rounded-full text-xs capitalize font-medium ${
                    status === 'in range' || status === 'normal' 
                      ? 'bg-green-100 text-green-700'
                      : status === 'borderline high' || status === 'above optimal'
                      ? 'bg-orange-100 text-orange-700'
                      : status === 'elevated' || status === 'high'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>{status}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 mb-8">
            {/* Current Status */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-medium text-gray-900 mb-3">Your Current Status</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">{getStatusMessage()}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Your Value:</span>
                  <span className="font-medium text-gray-900">{currentValue.toFixed(1)} {unit}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Optimal Range:</span>
                  <span className="font-medium text-green-600">
                    {ranges.optimalMin}-{ranges.optimalMax} {unit}
                  </span>
                </div>
              </div>
            </div>

            {/* What is this test */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-4 h-4 text-red-500" />
                <h3 className="font-medium text-gray-900">What is {labInfo.name}?</h3>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{labInfo.description}</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <h4 className="font-medium text-blue-900 mb-2">Why it matters</h4>
                <p className="text-blue-800 leading-relaxed">{labInfo.importance}</p>
              </div>
            </div>

          </div>

          {/* Action Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <h3 className="font-medium text-gray-900">{actionPlan.title}</h3>
              </div>
              <ul className="space-y-2">
                {actionPlan.actions.map((action, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span className="leading-relaxed">{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3-Month Trend */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                <h3 className="font-medium text-gray-900">3-Month Trend</h3>
              </div>
              {!history || history.length < 2 ? (
                <div className="h-40 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500 text-center">
                    Insufficient data for trend analysis.<br />
                    <span className="text-sm">Multiple test results needed.</span>
                  </p>
                </div>
              ) : (
                <div className="h-40 bg-white border border-gray-200 rounded-lg p-4 relative overflow-visible">
                  <svg className="w-full h-full" viewBox="-5 -5 300 140" style={{ overflow: 'visible' }}>
                    {/* Chart line */}
                    <polyline
                      fill="none"
                      stroke="#0d9488"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={history.map((entry, index) => {
                        const x = (index / (history.length - 1)) * 220 + 40;
                        const maxVal = Math.max(...history.map(h => h.value));
                        const minVal = Math.min(...history.map(h => h.value));
                        const range = maxVal - minVal || 1;
                        const y = 30 + ((maxVal - entry.value) / range) * 80;
                        return `${x},${y}`;
                      }).join(' ')}
                    />
                    {/* Data points */}
                    {history.map((entry, index) => {
                      const x = (index / (history.length - 1)) * 220 + 40;
                      const maxVal = Math.max(...history.map(h => h.value));
                      const minVal = Math.min(...history.map(h => h.value));
                      const range = maxVal - minVal || 1;
                      const y = 30 + ((maxVal - entry.value) / range) * 80;
                      return (
                        <circle
                          key={index}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#0d9488"
                          stroke="white"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Lifestyle Tips */}
          {labInfo.tips && labInfo.tips.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-yellow-500" />
                <h3 className="font-medium text-gray-900">Lifestyle Tips</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {labInfo.tips.map((tip, index) => (
                  <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-yellow-800 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Important Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-900 mb-2">Important Note</h4>
                <p className="text-amber-800 leading-relaxed">
                  This information is for educational purposes only and should not replace professional medical advice.
                  Always consult with your healthcare provider about your lab results and any health concerns.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-4 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors font-medium"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiometricDetailModal;