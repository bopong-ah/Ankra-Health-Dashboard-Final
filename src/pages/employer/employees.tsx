import React, { useState, useEffect } from 'react';
import { Users, Search, UserPlus, Settings, Mail, MapPin, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  location: string;
  hireDate: string;
  lastLogin: string;
  accountStatus: string;
  onboardingStatus: string;
  profileComplete: boolean;
  questionnaireComplete: boolean;
  programsEnrolled: number;
  communicationPrefs: string;
}

interface EmployeesData {
  employees: Employee[];
  totalEmployees: number;
  activeUsers: number;
  pendingOnboarding: number;
  incompleteProfiles: number;
}

const EmployerEmployees: React.FC = () => {
  const [data, setData] = useState<EmployeesData>({
    employees: [],
    totalEmployees: 0,
    activeUsers: 0,
    pendingOnboarding: 0,
    incompleteProfiles: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/employer/employees');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error('Failed to load employees:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredEmployees = data.employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'All' || employee.department === filterDepartment;
    const matchesStatus = filterStatus === 'All' || employee.accountStatus === filterStatus;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departments = ['All', ...Array.from(new Set(data.employees.map(e => e.department)))];

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Dormant': return 'bg-yellow-100 text-yellow-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOnboardingBadgeColor = (status: string) => {
    switch (status) {
      case 'Complete': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Not Started': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-screen bg-gray-100 -m-6 p-4 lg:p-6 flex flex-col overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 lg:mb-6">
        <div className="flex items-center mb-4 lg:mb-0">
          <Users className="h-6 w-6 lg:h-8 lg:w-8 text-blue-600 mr-3" />
          <div>
            <h1 className="text-xl lg:text-3xl font-bold text-gray-900">Employee Management</h1>
            <p className="text-sm lg:text-base text-gray-600 mt-1">Manage user accounts and onboarding</p>
          </div>
        </div>
        <div className="flex gap-2 lg:gap-3">
          <button className="bg-blue-600 text-white px-3 py-2 lg:px-4 rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm lg:text-base">
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Employee</span>
          </button>
          <button className="bg-gray-600 text-white px-3 py-2 lg:px-4 rounded-lg hover:bg-gray-700 flex items-center gap-2 text-sm lg:text-base">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Bulk Actions</span>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-4 lg:mb-6">
        <div className="bg-white rounded-lg p-3 lg:p-6 shadow-sm border border-gray-200">
          <div className="text-lg lg:text-2xl font-bold text-blue-600">{data.totalEmployees}</div>
          <div className="text-xs lg:text-sm text-gray-600">Total Employees</div>
        </div>
        <div className="bg-white rounded-lg p-3 lg:p-6 shadow-sm border border-gray-200">
          <div className="text-lg lg:text-2xl font-bold text-green-600">{data.activeUsers}</div>
          <div className="text-xs lg:text-sm text-gray-600">Active Users</div>
        </div>
        <div className="bg-white rounded-lg p-3 lg:p-6 shadow-sm border border-gray-200">
          <div className="text-lg lg:text-2xl font-bold text-orange-600">{data.pendingOnboarding}</div>
          <div className="text-xs lg:text-sm text-gray-600">Pending Onboarding</div>
        </div>
        <div className="bg-white rounded-lg p-3 lg:p-6 shadow-sm border border-gray-200">
          <div className="text-lg lg:text-2xl font-bold text-red-600">{data.incompleteProfiles}</div>
          <div className="text-xs lg:text-sm text-gray-600">Incomplete Profiles</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm border border-gray-200 mb-4 lg:mb-6">
        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm lg:text-base text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="px-3 lg:px-4 py-2 text-sm lg:text-base text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 lg:px-4 py-2 text-sm lg:text-base text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Dormant">Dormant</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex-1 min-h-0">
        <div className="h-full overflow-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="hidden sm:table-cell px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="hidden lg:table-cell px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Onboarding</th>
                <th className="hidden md:table-cell px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded animate-pulse"></div></td>
                  </tr>
                ))
              ) : (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-3 lg:px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                        <div className="text-xs lg:text-sm text-gray-500 flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {employee.email}
                        </div>
                      </div>
                    </td>
                    <td className="hidden sm:table-cell px-3 lg:px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                        {employee.department}
                      </span>
                    </td>
                    <td className="px-3 lg:px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(employee.accountStatus)}`}>
                        {employee.accountStatus}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-3 lg:px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getOnboardingBadgeColor(employee.onboardingStatus)}`}>
                        {employee.onboardingStatus}
                      </span>
                    </td>
                    <td className="hidden md:table-cell px-3 lg:px-6 py-4 text-sm text-gray-500">
                      {employee.lastLogin}
                    </td>
                    <td className="px-3 lg:px-6 py-4">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-900" title="Manage Account">
                          <Settings className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900" title="Send Message">
                          <Mail className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {!loading && filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No employees found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployerEmployees;