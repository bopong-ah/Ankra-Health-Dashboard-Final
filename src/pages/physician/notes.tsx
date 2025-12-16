import React, { useState } from 'react';
import { FileText, Plus, Search, Calendar, User, Clock, Edit, Trash2 } from 'lucide-react';

const PhysicianNotes: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('recent');
  const [searchTerm, setSearchTerm] = useState('');

  const clinicalNotes = [
    {
      id: 'CN-001',
      patientId: 'PT-1847',
      patientName: 'Sarah Johnson',
      type: 'Progress Note',
      date: '2024-01-15',
      time: '14:30',
      summary: 'Patient shows improvement in glucose control. HbA1c decreased from 7.2% to 6.8%. Continue current medication regimen.',
      tags: ['Diabetes', 'Follow-up'],
      status: 'Completed'
    },
    {
      id: 'CN-002',
      patientId: 'PT-2156',
      patientName: 'Michael Chen',
      type: 'Assessment',
      date: '2024-01-14',
      time: '10:15',
      summary: 'Initial cardiovascular risk assessment. Elevated LDL cholesterol (165 mg/dL). Recommend lifestyle modifications and statin therapy.',
      tags: ['Cardiology', 'Risk Assessment'],
      status: 'Completed'
    },
    {
      id: 'CN-003',
      patientId: 'PT-1523',
      patientName: 'David Thompson',
      type: 'Treatment Plan',
      date: '2024-01-13',
      time: '16:45',
      summary: 'Comprehensive diabetes management plan. Insulin adjustment, dietary counseling scheduled. Follow-up in 4 weeks.',
      tags: ['Diabetes', 'Treatment Plan'],
      status: 'Draft'
    },
    {
      id: 'CN-004',
      patientId: 'PT-0934',
      patientName: 'Emily Rodriguez',
      type: 'Consultation',
      date: '2024-01-12',
      time: '11:20',
      summary: 'Preventive care consultation. All biomarkers within normal limits. Discussed lifestyle maintenance strategies.',
      tags: ['Preventive Care', 'Wellness'],
      status: 'Completed'
    }
  ];

  const aiRecommendations = [
    {
      id: 'AI-001',
      patientId: 'PT-1847',
      recommendation: 'Consider increasing metformin dosage based on recent glucose trends',
      confidence: 'High',
      status: 'Pending Review'
    },
    {
      id: 'AI-002',
      patientId: 'PT-2156',
      recommendation: 'Schedule lipid panel recheck in 6 weeks post-statin initiation',
      confidence: 'High',
      status: 'Approved'
    },
    {
      id: 'AI-003',
      patientId: 'PT-1523',
      recommendation: 'Refer to nutritionist for advanced diabetes meal planning',
      confidence: 'Medium',
      status: 'Under Review'
    }
  ];

  const filteredNotes = clinicalNotes.filter(note => 
    note.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Pending Review': return 'bg-blue-100 text-blue-800';
      case 'Under Review': return 'bg-orange-100 text-orange-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 -m-6 p-4 lg:p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Clinical Notes</h1>
                <p className="text-sm text-gray-600">Document and manage patient clinical notes</p>
              </div>
            </div>
            
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'recent', label: 'Recent Notes' },
              { id: 'ai', label: 'AI Recommendations' },
              { id: 'templates', label: 'Templates' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 lg:px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search notes, patients, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-700"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        {selectedTab === 'recent' && (
          <div className="space-y-4">
            {filteredNotes.map(note => (
              <div key={note.id} className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{note.type}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(note.status)}`}>
                        {note.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-700 mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{note.patientName} ({note.patientId})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{note.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{note.time}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-900 mb-3">{note.summary}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {note.tags.map((tag, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-800 p-2">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800 p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedTab === 'ai' && (
          <div className="space-y-4">
            {aiRecommendations.map(rec => (
              <div key={rec.id} className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">AI Recommendation</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(rec.status)}`}>
                        {rec.status}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-700 mb-2">
                      Patient: {rec.patientId} • Confidence: {rec.confidence}
                    </div>
                    
                    <p className="text-gray-900">{rec.recommendation}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                      Approve
                    </button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedTab === 'templates' && (
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Progress Note Template', description: 'Standard progress note format' },
                { name: 'Initial Assessment', description: 'New patient assessment template' },
                { name: 'Follow-up Visit', description: 'Follow-up appointment notes' },
                { name: 'Treatment Plan', description: 'Comprehensive treatment planning' },
                { name: 'Discharge Summary', description: 'Patient discharge documentation' },
                { name: 'Consultation Note', description: 'Specialist consultation format' }
              ].map((template, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                  <h3 className="font-medium text-gray-900 mb-2">{template.name}</h3>
                  <p className="text-sm text-gray-700">{template.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhysicianNotes;