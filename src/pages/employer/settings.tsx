import React from 'react';
import { Settings } from 'lucide-react';

const EmployerSettings: React.FC = () => {
  return (
    <div>
      <div className="flex items-center mb-6">
        <Settings className="h-8 w-8 text-blue-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Company Settings</h1>
          <p className="text-gray-600 mt-1">Configure health program settings and preferences</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-lg mb-6">
          Manage company-wide health program configuration and administrative settings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Program Configuration</h3>
            <p className="text-blue-600">Health program parameters</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Privacy Settings</h3>
            <p className="text-green-600">Data privacy and access controls</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Notifications</h3>
            <p className="text-purple-600">Alert and notification preferences</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerSettings;