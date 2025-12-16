import React, { useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import PopulationHealthCard from '../../components/physician/PopulationHealthCard';
import BiomarkerTrendsCard from '../../components/physician/BiomarkerTrendsCard';
import PatientEngagementCard from '../../components/physician/PatientEngagementCard';
import PatientMonitoringCard from '../../components/physician/PatientMonitoringCard';

const PhysicianDashboard: React.FC = () => {

  return (
    <div className="min-h-screen bg-gray-100 -m-6 p-4 lg:p-6">
      <div className="min-h-screen flex flex-col space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Ankra Health Systems</h1>
                <p className="text-sm text-gray-600">Clinical Operations Dashboard</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 lg:h-[calc(100vh-11rem)]">
          {/* Left Side - Other Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              <PopulationHealthCard />
              <PatientEngagementCard />
            </div>
            <div className="flex-1">
              <PatientMonitoringCard />
            </div>
          </div>
          
          {/* Right Side - Critical Biomarkers Full Height */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <BiomarkerTrendsCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysicianDashboard;