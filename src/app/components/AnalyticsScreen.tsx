import { TrendingUp, Award, Target, Flame } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface AnalyticsScreenProps {
  onBack?: () => void;
}

export function AnalyticsScreen({ onBack }: AnalyticsScreenProps) {
  // Mock data for charts
  const weeklyData = [
    { day: 'Mon', rate: 80 },
    { day: 'Tue', rate: 100 },
    { day: 'Wed', rate: 60 },
    { day: 'Thu', rate: 100 },
    { day: 'Fri', rate: 80 },
    { day: 'Sat', rate: 100 },
    { day: 'Sun', rate: 60 },
  ];

  const monthlyData = [
    { week: 'Week 1', completed: 18 },
    { week: 'Week 2', completed: 22 },
    { week: 'Week 3', completed: 15 },
    { week: 'Week 4', completed: 25 },
  ];

  const habitStats = [
    { name: 'Drink Water', completion: 95, streak: 12 },
    { name: 'Exercise', completion: 85, streak: 7 },
    { name: 'Read', completion: 70, streak: 5 },
    { name: 'Meditate', completion: 80, streak: 8 },
  ];

  return (
    <div className="h-full bg-gray-50 overflow-auto pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-3xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Analytics
        </h1>
        <p className="text-gray-500">
          Your progress overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
            <Target className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">82%</p>
          <p className="text-sm text-gray-500">This Week</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
            <Flame className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-500">Best Streak</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">+15%</p>
          <p className="text-sm text-gray-500">vs Last Week</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
            <Award className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-500">Total Habits</p>
        </div>
      </div>

      {/* Weekly Completion Rate */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Weekly Completion Rate
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weeklyData}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Progress */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Completed Habits
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData}>
              <XAxis 
                dataKey="week" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis hide />
              <Bar 
                dataKey="completed" 
                fill="#3B82F6" 
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Habit Performance */}
      <div className="px-6 pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Habit Performance
        </h3>
        <div className="space-y-3">
          {habitStats.map((habit, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{habit.name}</h4>
                <div className="flex items-center gap-1 text-orange-600">
                  <Flame className="w-4 h-4" />
                  <span className="text-sm font-semibold">{habit.streak}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${habit.completion}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {habit.completion}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="px-6 pb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Achievements
        </h3>
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-5 border border-yellow-200">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🏆</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Week Warrior
                </h4>
                <p className="text-sm text-gray-600">
                  Completed all habits for 7 days straight
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-200">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🔥</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Streak Master
                </h4>
                <p className="text-sm text-gray-600">
                  Maintained a 10-day streak
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
