import React from 'react';
import { Calendar, FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface LabSummaryProps {
  testDate: string;
  totalTests: number;
  normalCount: number;
  abnormalCount: number;
}

const LabSummary: React.FC<LabSummaryProps> = ({
  testDate,
  totalTests,
  normalCount,
  abnormalCount
}) => {
  const normalPercentage = Math.round((normalCount / totalTests) * 100);
  
  return (
    <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 border border-teal-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-teal-600 rounded-xl">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Lab Results Summary</h2>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Test Date: {testDate}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{totalTests}</div>
          <div className="text-sm text-gray-600">Total Tests</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <div className="text-2xl font-bold text-green-600">{normalCount}</div>
          </div>
          <div className="text-sm text-gray-600">Normal</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <AlertTriangle className="w-4 h-4 text-orange-600" />
            <div className="text-2xl font-bold text-orange-600">{abnormalCount}</div>
          </div>
          <div className="text-sm text-gray-600">Abnormal</div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-teal-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Overall Health Score</span>
          <span className={`font-bold ${normalPercentage >= 80 ? 'text-green-600' : normalPercentage >= 60 ? 'text-orange-600' : 'text-red-600'}`}>
            {normalPercentage}% Normal
          </span>
        </div>
      </div>
    </div>
  );
};

export default LabSummary;