import React from 'react';
import { Settings } from 'lucide-react';

const PhysicianSettings: React.FC = () => {
  return (
    <div>
      <div className="flex items-center mb-6">
        <Settings className="h-8 w-8 text-purple-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clinical Settings</h1>
          <p className="text-gray-600 mt-1">Configure clinical workflow and preferences</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-lg mb-6">
          Manage clinical dashboard settings and workflow preferences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2">Clinical Preferences</h3>
            <p className="text-purple-600">Customize clinical workflows</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Alert Settings</h3>
            <p className="text-blue-600">Configure clinical alerts</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-2">Integration Settings</h3>
            <p className="text-green-600">EHR and system integrations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysicianSettings;