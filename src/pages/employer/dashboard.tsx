import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import EmployeeHealthTable from '@/components/employer/EmployeeHealthTable';
import HealthCategoryTrends from '@/components/employer/HealthCategoryTrends';
import HealthScoreTrend from '@/components/employer/HealthScoreTrend';
import EmployerMetricsGrid from '@/components/employer/EmployerMetricsGrid';

const EmployerDashboard: React.FC = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <LayoutDashboard className="h-8 w-8 text-blue-600 mr-3" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Company Health Overview</h1>
            <p className="text-gray-600 mt-1">Monitor workforce health, identify risks, and track engagement</p>
          </div>
        </div>
      </div>

      <EmployerMetricsGrid className="mb-6" />
      <HealthScoreTrend className="mb-8" />
      <HealthCategoryTrends className="mb-8" />
      <EmployeeHealthTable className="mb-8" />

    </div>
  );
};

export default EmployerDashboard;