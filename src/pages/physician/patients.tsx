import React from 'react';
import { Users } from 'lucide-react';
import PatientTable from '../../components/physician/PatientTable';

const PhysicianPatients: React.FC = () => {

  return (
    <div className="min-h-screen bg-gray-100 -m-6 p-4 lg:p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Patient Management</h1>
              <p className="text-sm text-gray-600">Monitor and manage patient health records</p>
            </div>
          </div>
        </div>

        {/* Patient Table Component */}
        <PatientTable />
      </div>
    </div>
  );
};

export default PhysicianPatients;