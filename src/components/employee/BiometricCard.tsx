import React from 'react';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { PANEL_COLORS } from '../../config/panelColors';

interface ColoredBiometricCardProps {
  name: string;
  value: string;
  unit: string;
  status: 'normal' | 'borderline high' | 'elevated' | 'in range';
  lastTest: string;
  trend?: 'up' | 'down' | 'stable';
  category: string;
  ranges: {
    low: number;
    optimalMin: number;
    optimalMax: number;
    high: number;
  };
  currentValue: number;
  onClick?: () => void;
}

const BiometricCard: React.FC<ColoredBiometricCardProps> = ({
  name,
  value,
  unit,
  status,
  lastTest,
  trend,
  category,
  ranges,
  currentValue,
  onClick
}) => {
  const panelColor = PANEL_COLORS[category as keyof typeof PANEL_COLORS];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'optimal':
      case 'normal':
      case 'in range':
        return 'text-green-600';
      case 'below optimal':
      case 'above optimal':
      case 'borderline high':
        return 'text-orange-500';
      case 'critically low':
      case 'critically high':
      case 'elevated':
        return 'text-red-500';
      default:
        return 'text-gray-600';
    }
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-3 h-3 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-3 h-3 text-green-500" />;
      default:
        return null;
    }
  };

  const getIndicatorPosition = () => {
    const totalRange = ranges.high - ranges.low;
    const valuePosition = ((currentValue - ranges.low) / totalRange) * 100;
    return Math.max(0, Math.min(100, valuePosition));
  };

  const getZoneWidths = () => {
    const totalRange = ranges.high - ranges.low;
    const lowZoneWidth = ((ranges.optimalMin - ranges.low) / totalRange) * 100;
    const optimalZoneWidth = ((ranges.optimalMax - ranges.optimalMin) / totalRange) * 100;
    const highZoneWidth = ((ranges.high - ranges.optimalMax) / totalRange) * 100;
    return { low: lowZoneWidth, optimal: optimalZoneWidth, high: highZoneWidth };
  };

  return (
    <div
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      {/* Extended Colored Header */}
      <div className={`${panelColor?.cardHeader || 'bg-gray-50'} p-4 pb-2`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 text-sm mb-1 group-hover:text-teal-600 transition-colors">
              {name}
            </h3>
            <p className="text-xs text-gray-500">{category}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 pt-2">

        <div className="flex items-end justify-between mb-3 mt-1">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            <span className="text-sm text-gray-500">{unit}</span>
            {getTrendIcon()}
          </div>
        </div>

        {/* Visual Range Indicator */}
        <div className="mb-3">
          <div className="relative h-3 bg-gray-100 rounded-full shadow-inner">
            <div className="absolute inset-0 flex rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 shadow-sm rounded-l-full" style={{ width: `${getZoneWidths().low}%` }} />
              <div className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 shadow-sm" style={{ width: `${getZoneWidths().optimal}%` }} />
              <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 shadow-sm rounded-r-full" style={{ width: `${getZoneWidths().high}%` }} />
            </div>

            <div
              className="absolute top-1/2 w-4 h-4 bg-white border-3 border-slate-700 rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 z-10 ring-2 ring-white"
              style={{ left: `${getIndicatorPosition()}%` }}
            >
              <div className="absolute inset-0.5 bg-slate-700 rounded-full"></div>
            </div>
          </div>

          <div className="flex justify-center mt-2">
            <div className="text-center px-2 py-1 bg-green-50 rounded-lg border border-green-200">
              <div className="text-green-600 font-medium text-xs">Optimal: {ranges.optimalMin}-{ranges.optimalMax}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className={`font-medium capitalize ${getStatusColor(status)}`}>
            {status}
          </span>
          <div className="flex items-center gap-1 text-gray-500">
            <Calendar className="w-3 h-3" />
            <span>{lastTest}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiometricCard;