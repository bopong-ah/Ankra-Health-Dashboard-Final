import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Building2, Users, Stethoscope, LayoutDashboard, MessageCircle, BarChart3, FileText, Settings, Heart, Target, Menu, X, ChartColumn } from 'lucide-react';

type UserType = 'employer' | 'employee' | 'physician';

const Navbar: React.FC = () => {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getCurrentUserType = (): UserType => {
    if (router.pathname.startsWith('/employer')) return 'employer';
    if (router.pathname.startsWith('/employee')) return 'employee';
    if (router.pathname.startsWith('/physician')) return 'physician';
    return 'employer';
  };

  const userType = getCurrentUserType();

  const userTypeConfig = {
    employer: {
      icon: Building2,
      label: 'Employer Portal',
      color: 'blue',
      pages: [
        { href: '/employer', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/employer/employees', label: 'Employees', icon: Users },
        { href: '/employer/analytics', label: 'Analytics', icon: BarChart3 },
        { href: '/employer/reports', label: 'Reports', icon: FileText },
        { href: '/employer/settings', label: 'Settings', icon: Settings },
      ]
    },
    employee: {
      icon: Users,
      label: 'Employee Portal',
      color: 'green',
      pages: [
        { href: '/employee', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/employee/profile', label: 'AI Chat', icon: MessageCircle },
        { href: '/employee/lab-upload', label: 'Lab Upload', icon: ChartColumn },
        { href: '/employee/goals', label: 'Goals', icon: Target },
        { href: '/employee/settings', label: 'Settings', icon: Settings },
      ]
    },
    physician: {
      icon: Stethoscope,
      label: 'Physician Portal',
      color: 'purple',
      pages: [
        { href: '/physician/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/physician/patients', label: 'Patients', icon: Users },
        { href: '/physician/notes', label: 'Clinical Notes', icon: FileText },
        { href: '/physician/reports', label: 'Reports', icon: BarChart3 },
        { href: '/physician/settings', label: 'Settings', icon: Settings },
      ]
    }
  };

  const currentConfig = userTypeConfig[userType];
  const CurrentIcon = currentConfig.icon;

  const switchUserType = (newType: UserType) => {
    const route = newType === 'physician' ? `/${newType}/dashboard` : `/${newType}`;
    router.push(route);
    setMobileMenuOpen(false);
  };

  const getColorClasses = (color: string, variant: 'bg' | 'text' | 'border') => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-500' },
      green: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-500' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-500' }
    };
    return colorMap[color as keyof typeof colorMap]?.[variant] || '';
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:bg-white lg:border-r lg:border-gray-200">
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center h-16 px-4 bg-white border-b border-gray-200">
            <img src="/Ankra+Health+Logo.png" alt="Ankra Health" className="w-8 h-8 mr-3" />
            <div>
              <h1 className="text-lg font-bold text-gray-900">Ankra Health</h1>
              <p className={`text-sm ${getColorClasses(currentConfig.color, 'text')}`}>{currentConfig.label}</p>
            </div>
          </div>

          <nav className="flex-1 px-2 py-4 space-y-1">
            {currentConfig.pages.map((page) => {
              const PageIcon = page.icon;
              const isActive = router.pathname === page.href;

              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${isActive
                    ? `${getColorClasses(currentConfig.color, 'bg')} ${getColorClasses(currentConfig.color, 'text')}`
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >
                  <PageIcon className={`mr-3 w-5 h-5 ${isActive ? getColorClasses(currentConfig.color, 'text') : 'text-gray-400 group-hover:text-gray-500'
                    }`} />
                  {page.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-shrink-0 p-4 border-t border-gray-200">
            <div className="space-y-2">
              {Object.entries(userTypeConfig).map(([type, config]) => {
                const TypeIcon = config.icon;
                const isCurrentType = type === userType;

                return (
                  <button
                    key={type}
                    onClick={() => switchUserType(type as UserType)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${isCurrentType
                      ? `${getColorClasses(config.color, 'bg')} ${getColorClasses(config.color, 'text')}`
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                  >
                    <TypeIcon className={`mr-3 w-4 h-4 ${isCurrentType ? getColorClasses(config.color, 'text') : 'text-gray-400'
                      }`} />
                    {config.label.replace(' Portal', '')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200">
        <div className="flex items-center justify-between h-16 px-4">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center">
            <img src="/Ankra+Health+Logo.png" alt="Ankra Health" className="w-6 h-6 mr-2" />
            <h1 className="text-lg font-bold text-gray-900">Ankra Health</h1>
          </div>

          <div className="w-10" />
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-5 h-16">
          {currentConfig.pages.map((page) => {
            const PageIcon = page.icon;
            const isActive = router.pathname === page.href;

            return (
              <Link
                key={page.href}
                href={page.href}
                className={`flex flex-col items-center justify-center space-y-1 ${isActive
                  ? getColorClasses(currentConfig.color, 'text')
                  : 'text-gray-400 hover:text-gray-600'
                  }`}
              >
                <PageIcon className="w-5 h-5" />
                <span className="text-xs">{page.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black opacity-50" onClick={() => setMobileMenuOpen(false)} />

          <div className="relative flex flex-col w-full max-w-xs bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>

            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <img src="/Ankra+Health+Logo.png" alt="Ankra Health" className="w-8 h-8 mr-3" />
                <div>
                  <h1 className="text-lg font-bold text-gray-900">Ankra Health</h1>
                  <p className={`text-sm ${getColorClasses(currentConfig.color, 'text')}`}>{currentConfig.label}</p>
                </div>
              </div>

              <div className="mt-8 px-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Switch Portal</h3>
                <div className="mt-4 space-y-2">
                  {Object.entries(userTypeConfig).map(([type, config]) => {
                    const TypeIcon = config.icon;
                    const isCurrentType = type === userType;

                    return (
                      <button
                        key={type}
                        onClick={() => switchUserType(type as UserType)}
                        className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${isCurrentType
                          ? `${getColorClasses(config.color, 'bg')} ${getColorClasses(config.color, 'text')}`
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                      >
                        <TypeIcon className={`mr-3 w-5 h-5 ${isCurrentType ? getColorClasses(config.color, 'text') : 'text-gray-400'
                          }`} />
                        {config.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;