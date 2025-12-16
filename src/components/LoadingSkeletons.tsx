import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

export const MetricCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-gray-200">
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <Skeleton height={16} width="60%" className="mb-2" />
        <Skeleton height={32} width="40%" className="mb-1" />
        <Skeleton height={14} width="50%" />
      </div>
      <Skeleton circle height={32} width={32} />
    </div>
  </div>
);

export const ChartSkeleton: React.FC<{ height?: number }> = ({ height = 300 }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <Skeleton height={24} width="40%" className="mb-4" />
    <Skeleton height={height} />
  </div>
);

export const TableSkeleton: React.FC = () => (
  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <Skeleton height={28} width="30%" />
        <div className="flex gap-2">
          <Skeleton height={36} width={120} />
          <Skeleton height={36} width={100} />
          <Skeleton height={36} width={140} />
        </div>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-6 gap-4 py-4 border-b border-gray-200">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={16} />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="grid grid-cols-6 gap-4 py-4">
            {Array.from({ length: 6 }).map((_, j) => (
              <Skeleton key={j} height={16} />
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const BiometricPanelSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center">
        <Skeleton circle height={24} width={24} className="mr-2" />
        <Skeleton height={20} width="60%" />
      </div>
      <Skeleton height={16} width="30%" />
    </div>
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex justify-between items-center">
          <Skeleton height={16} width="40%" />
          <Skeleton height={16} width="20%" />
        </div>
      ))}
    </div>
  </div>
);

export const ListSkeleton: React.FC<{ items?: number }> = ({ items = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: items }).map((_, i) => (
      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
        <div className="flex items-center gap-3">
          <Skeleton circle height={24} width={24} />
          <Skeleton height={16} width={120} />
        </div>
        <Skeleton height={16} width={60} />
      </div>
    ))}
  </div>
);

export const CardSkeleton: React.FC = () => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <Skeleton height={20} width="60%" className="mb-4" />
    <Skeleton height={100} className="mb-4" />
    <div className="flex justify-between">
      <Skeleton height={16} width="30%" />
      <Skeleton height={16} width="20%" />
    </div>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <Skeleton height={36} width="40%" className="mb-2" />
        <Skeleton height={20} width="60%" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <MetricCardSkeleton key={i} />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <ChartSkeleton key={i} />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <ChartSkeleton key={i} />
        ))}
      </div>
    </div>
  </SkeletonTheme>
);

// Hook for consistent loading delays (optional - helps with perceived performance)
export const useLoadingDelay = (loading: boolean, minDelay: number = 300) => {
  const [showLoading, setShowLoading] = React.useState(loading);
  
  React.useEffect(() => {
    if (loading) {
      setShowLoading(true);
    } else {
      const timer = setTimeout(() => setShowLoading(false), minDelay);
      return () => clearTimeout(timer);
    }
  }, [loading, minDelay]);
  
  return showLoading;
};