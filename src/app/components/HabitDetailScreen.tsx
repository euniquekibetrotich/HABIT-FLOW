import { ArrowLeft, Flame, CheckCircle2, Edit2, Calendar } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completed: boolean;
  frequency: string;
}

interface HabitDetailScreenProps {
  habit: Habit;
  onBack: () => void;
  onMarkComplete: () => void;
  onEdit: () => void;
}

export function HabitDetailScreen({ habit, onBack, onMarkComplete, onEdit }: HabitDetailScreenProps) {
  // Mock weekly data for the chart
  const weekData = [
    { day: 'Mon', completed: 1 },
    { day: 'Tue', completed: 1 },
    { day: 'Wed', completed: 0 },
    { day: 'Thu', completed: 1 },
    { day: 'Fri', completed: 1 },
    { day: 'Sat', completed: 1 },
    { day: 'Sun', completed: habit.completed ? 1 : 0 },
  ];

  // Mock calendar week
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completedDays = [true, true, false, true, true, true, habit.completed];

  return (
    <div className="h-full bg-white flex flex-col overflow-auto">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={onEdit}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <Edit2 className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="text-6xl mb-4">{habit.icon}</div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {habit.name}
          </h1>
          <p className="text-emerald-100">
            {habit.frequency.charAt(0).toUpperCase() + habit.frequency.slice(1)} habit
          </p>
        </div>

        {/* Streak Counter */}
        <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 text-center">
          <Flame className="w-12 h-12 text-orange-400 mx-auto mb-3" />
          <p className="text-5xl font-bold text-white mb-2">
            {habit.streak}
          </p>
          <p className="text-emerald-100">
            Day Streak
          </p>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="px-6 py-8">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-gray-700" />
          <h3 className="text-lg font-semibold text-gray-900">
            This Week
          </h3>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs text-gray-500 mb-2">{day}</div>
              <div
                className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${
                  completedDays[index]
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {completedDays[index] ? (
                  <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
                ) : (
                  <span className="text-lg font-semibold">{index + 13}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Chart */}
      <div className="px-6 pb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Weekly Progress
        </h3>
        <div className="bg-gray-50 rounded-3xl p-6">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis hide />
              <Bar 
                dataKey="completed" 
                fill="#10B981" 
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Action Button */}
      <div className="px-6 pb-8 mt-auto">
        <Button
          onClick={onMarkComplete}
          disabled={habit.completed}
          className={`w-full h-14 rounded-2xl transition-all ${
            habit.completed
              ? 'bg-gray-200 text-gray-500'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-200'
          }`}
        >
          {habit.completed ? (
            <>
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Completed Today
            </>
          ) : (
            'Mark as Completed'
          )}
        </Button>
      </div>
    </div>
  );
}
