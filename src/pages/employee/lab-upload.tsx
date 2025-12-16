import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Upload, FileText, Calendar, CheckCircle, Eye } from 'lucide-react';

interface LabResult {
  id: number;
  testDate: string;
  totalTests: number;
  status: string;
}

const EmployeeRecommendations: React.FC = () => {
  const router = useRouter();
  const [labs, setLabs] = useState<LabResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        const response = await fetch('/api/employee/labs');
        if (response.ok) {
          const data = await response.json();
          setLabs(data);
        }
      } catch (error) {
        console.error('Error fetching labs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLabs();
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Dummy handler - doesn't actually upload
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Dummy handler - doesn't actually upload
  };

  const viewLabResult = (labId: number) => {
    router.push(`/employee/lab/${labId}`);
  };

  return (
    <div>
      <div className="flex items-center mb-6">
        <Upload className="h-8 w-8 text-teal-600 mr-3" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lab Upload</h1>
          <p className="text-gray-600 mt-1">Upload and manage your lab results</p>
        </div>
      </div>

      {/* File Upload Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Upload New Lab Results</h2>
        
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            dragActive
              ? 'border-teal-500 bg-teal-50'
              : 'border-gray-300 hover:border-teal-400 hover:bg-gray-50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Drag and drop your lab files here
          </h3>
          <p className="text-gray-600 mb-4">
            or click to browse files (PDF, JPG, PNG)
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="inline-flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 cursor-pointer transition-colors"
          >
            <Upload className="w-4 h-4 mr-2" />
            Choose Files
          </label>
        </div>
      </div>

      {/* Lab Results List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Lab Results</h2>
        
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : labs.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No lab results uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {labs.map((lab) => (
              <div
                key={lab.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-teal-300 hover:bg-teal-50 transition-all cursor-pointer space-y-3 sm:space-y-0"
                onClick={() => viewLabResult(lab.id)}
              >
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="p-2 bg-teal-100 rounded-lg flex-shrink-0">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                      Lab Results - {new Date(lab.testDate).toLocaleDateString()}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-xs sm:text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">{new Date(lab.testDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <FileText className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
                        <span>{lab.totalTests} tests</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between sm:justify-end space-x-3">
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    <span className="text-xs sm:text-sm font-medium">{lab.status}</span>
                  </div>
                  <button className="p-2 text-teal-600 hover:bg-teal-100 rounded-lg transition-colors flex-shrink-0">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeRecommendations;