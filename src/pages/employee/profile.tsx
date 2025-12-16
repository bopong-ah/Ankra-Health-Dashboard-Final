import React from 'react';
import { MessageCircle } from 'lucide-react';
import AIChat from '@/components/employee/AIChat';

const EmployeeProfile: React.FC = () => {
  return (
    <div>
      <div className="flex items-center mb-6">
        <MessageCircle className="h-8 w-8 text-teal-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Health Chat</h1>
          <p className="text-gray-600 mt-1">Get personalized health insights and answers to your questions</p>
        </div>
      </div>

      <div className="h-full">
        <AIChat />
      </div>
    </div>
  );
};

export default EmployeeProfile;