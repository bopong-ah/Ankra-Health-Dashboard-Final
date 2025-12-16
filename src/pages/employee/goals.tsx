import React, { useState } from 'react';
import { Target, Trophy, Flame, CheckCircle, Plus, Star, Calendar, Clock, Award, TrendingUp, Zap, Activity, Heart } from 'lucide-react';

const EmployeeGoals: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [completedGoals, setCompletedGoals] = useState<string[]>([]);

  const dailyGoals = [
    { id: '1', title: 'Hydration Target', description: '8 glasses of water', points: 10, completed: false, streak: 3, category: 'nutrition' },
    { id: '2', title: 'Step Goal', description: '10,000 steps today', points: 15, completed: true, streak: 7, category: 'activity' },
    { id: '3', title: 'Nutrition Focus', description: '5 servings fruits & vegetables', points: 20, completed: false, streak: 2, category: 'nutrition' },
    { id: '4', title: 'Sleep Quality', description: '8 hours of restful sleep', points: 25, completed: false, streak: 1, category: 'wellness' }
  ];

  const weeklyGoals = [
    { id: '5', title: 'Fitness Routine', description: 'Complete 3 workout sessions', points: 50, progress: 2, target: 3, category: 'activity' },
    { id: '6', title: 'Mindfulness Practice', description: '30 minutes of meditation', points: 30, progress: 15, target: 30, category: 'wellness' },
    { id: '7', title: 'Health Assessment', description: 'Complete quarterly review', points: 100, progress: 0, target: 1, category: 'health' }
  ];

  const activeRecommendations = [
    { id: '1', title: 'Sodium Reduction Plan', priority: 'high', dueDate: '2024-01-15', progress: 60, category: 'nutrition' },
    { id: '2', title: 'Fiber Intake Boost', priority: 'medium', dueDate: '2024-01-20', progress: 30, category: 'nutrition' },
    { id: '3', title: 'Annual Physical Exam', priority: 'high', dueDate: '2024-01-10', progress: 0, category: 'health' }
  ];

  const availableRecommendations = [
    { id: '4', title: 'Morning Mobility Routine', category: 'Exercise', points: 40, description: 'Start your day with gentle stretching' },
    { id: '5', title: 'Mediterranean Diet Trial', category: 'Nutrition', points: 60, description: 'Explore heart-healthy eating patterns' },
    { id: '6', title: 'Stress Management Workshop', category: 'Mental Health', points: 35, description: 'Learn effective coping strategies' }
  ];

  const completedHistory = [
    { id: '1', title: 'Cholesterol Screening', completedDate: '2024-01-01', points: 100, category: 'health' },
    { id: '2', title: 'Weight Management Goal', completedDate: '2023-12-28', points: 150, category: 'wellness' },
    { id: '3', title: 'Smoking Cessation Program', completedDate: '2023-12-15', points: 500, category: 'health' }
  ];

  const toggleGoal = (goalId: string) => {
    setCompletedGoals(prev =>
      prev.includes(goalId)
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const totalPoints = 1250;
  const weeklyStreak = 5;
  const level = Math.floor(totalPoints / 500) + 1;
  const nextLevelPoints = level * 500;
  const progressToNext = ((totalPoints % 500) / 500) * 100;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'activity': return Activity;
      case 'nutrition': return Heart;
      case 'wellness': return Star;
      case 'health': return Target;
      default: return Zap;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'activity': return 'from-blue-500 to-cyan-500';
      case 'nutrition': return 'from-green-500 to-emerald-500';
      case 'wellness': return 'from-purple-500 to-violet-500';
      case 'health': return 'from-red-500 to-pink-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  return (
    <div className="h-full w-full bg-gray-50 p-3 sm:p-6">
      <div className="w-full space-y-4 sm:space-y-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Health & Wellness Goals</h1>
              <p className="text-gray-600 text-sm">Track your progress and achieve your health objectives</p>
            </div>
            <div className="flex items-center gap-3 sm:gap-6">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-gray-900">{totalPoints}</div>
                <div className="text-xs sm:text-sm text-gray-500">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">Level {level}</div>
                <div className="text-xs sm:text-sm text-gray-500">Current Level</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-orange-600">{weeklyStreak}</div>
                <div className="text-xs sm:text-sm text-gray-500">Day Streak</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 sm:mt-8 p-3 sm:p-6 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs sm:text-sm font-medium text-gray-700">Progress to Level {level + 1}</span>
              <span className="text-xs sm:text-sm text-gray-500">{totalPoints} / {nextLevelPoints} points</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressToNext}%` }}
              />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 sm:p-2">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: Target },
              { id: 'daily', label: 'Daily Goals', icon: Calendar },
              { id: 'weekly', label: 'Weekly Goals', icon: Clock },
              { id: 'recommendations', label: 'Recommendations', icon: TrendingUp },
              { id: 'discover', label: 'Discover', icon: Plus },
              { id: 'achievements', label: 'Achievements', icon: Award }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-8">
          {activeTab === 'overview' && (
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Focus</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {dailyGoals.slice(0, 4).map(goal => {
                    const Icon = getCategoryIcon(goal.category);
                    return (
                      <div key={goal.id} className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${getCategoryColor(goal.category)} flex items-center justify-center`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <button
                            onClick={() => toggleGoal(goal.id)}
                            className={`w-6 h-6 rounded-full flex items-center justify-center ${goal.completed || completedGoals.includes(goal.id)
                              ? 'bg-green-500 text-white'
                              : 'border-2 border-gray-300 hover:border-green-500'
                              }`}
                          >
                            {(goal.completed || completedGoals.includes(goal.id)) && <CheckCircle className="w-4 h-4" />}
                          </button>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">{goal.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{goal.description}</p>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">{goal.points} points</span>
                          <div className="flex items-center gap-1 text-orange-600">
                            <Flame className="w-3 h-3" />
                            <span>{goal.streak}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {weeklyGoals.map(goal => {
                    const Icon = getCategoryIcon(goal.category);
                    const progress = (goal.progress / goal.target) * 100;
                    return (
                      <div key={goal.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${getCategoryColor(goal.category)} flex items-center justify-center`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{goal.title}</h3>
                            <p className="text-sm text-gray-600">{goal.description}</p>
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-black">{goal.progress}/{goal.target}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`bg-gradient-to-r ${getCategoryColor(goal.category)} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">{goal.points} points</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'daily' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Daily Goals</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {dailyGoals.map(goal => {
                  const Icon = getCategoryIcon(goal.category);
                  return (
                    <div key={goal.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${getCategoryColor(goal.category)} flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                            <p className="text-gray-600">{goal.description}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleGoal(goal.id)}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${goal.completed || completedGoals.includes(goal.id)
                            ? 'bg-green-500 text-white shadow-lg'
                            : 'border-2 border-gray-300 hover:border-green-500 hover:bg-green-50'
                            }`}
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-600">{goal.points} points</span>
                        <div className="flex items-center gap-1 text-orange-600">
                          <Flame className="w-4 h-4" />
                          <span className="text-sm font-medium">{goal.streak} day streak</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'weekly' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Weekly Goals</h2>
              <div className="space-y-4 sm:space-y-6">
                {weeklyGoals.map(goal => {
                  const Icon = getCategoryIcon(goal.category);
                  const progress = (goal.progress / goal.target) * 100;
                  return (
                    <div key={goal.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${getCategoryColor(goal.category)} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                          <p className="text-gray-600">{goal.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-black">{goal.progress}/{goal.target}</div>
                          <div className="text-sm text-gray-500">{goal.points} points</div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`bg-gradient-to-r ${getCategoryColor(goal.category)} h-3 rounded-full transition-all duration-500`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Active Recommendations</h2>
              <div className="space-y-4">
                {activeRecommendations.map(rec => (
                  <div key={rec.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${rec.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                        {rec.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-600">{rec.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${rec.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">Due: {rec.dueDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'discover' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Discover New Goals</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {availableRecommendations.map(rec => (
                  <div key={rec.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer group">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{rec.title}</h3>
                    <p className="text-gray-600 mb-4">{rec.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-500">{rec.category}</span>
                      <span className="text-sm font-medium text-green-600">{rec.points} points</span>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      Add Goal
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Completed Goals</h2>
              <div className="space-y-4">
                {completedHistory.map(item => (
                  <div key={item.id} className="p-4 sm:p-6 border border-gray-200 rounded-lg bg-green-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.title}</h3>
                          <p className="text-gray-600">Completed on {item.completedDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">+{item.points}</div>
                        <div className="text-sm text-gray-500">points earned</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeGoals;