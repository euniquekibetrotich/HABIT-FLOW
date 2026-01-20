import { Plus, Flame, CheckCircle2, Circle } from 'lucide-react';

interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completed: boolean;
  frequency: string;
}

interface HomeScreenProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: () => void;
  onHabitClick: (id: string) => void;
}

export function HomeScreen({ habits, onToggleHabit, onAddHabit, onHabitClick }: HomeScreenProps) {
  const completedToday = habits.filter(h => h.completed).length;
  const totalHabits = habits.length;
  const progressPercent = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const formatDate = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="h-full bg-gray-50 overflow-auto pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-3xl shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900 mb-1">
          {getGreeting()}
        </h2>
        <p className="text-gray-500">
          {formatDate()}
        </p>
      </div>

      {/* Progress Card */}
      <div className="px-6 py-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 shadow-lg shadow-emerald-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-emerald-100 text-sm mb-1">Today's Progress</p>
              <p className="text-white text-3xl font-bold">
                {completedToday}/{totalHabits}
              </p>
            </div>
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {Math.round(progressPercent)}%
              </span>
            </div>
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Habits List */}
      <div className="px-6 space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Habits
        </h3>
        
        {habits.map(habit => (
          <div
            key={habit.id}
            className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => onToggleHabit(habit.id)}
                className="flex-shrink-0"
              >
                {habit.completed ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-500" strokeWidth={2} />
                ) : (
                  <Circle className="w-7 h-7 text-gray-300" strokeWidth={2} />
                )}
              </button>
              
              <div 
                className="flex-1 cursor-pointer"
                onClick={() => onHabitClick(habit.id)}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{habit.icon}</span>
                  <h4 className={`font-semibold ${habit.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                    {habit.name}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-600">
                    {habit.streak} day{habit.streak !== 1 ? 's' : ''} streak
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={onAddHabit}
        className="fixed bottom-24 right-6 w-16 h-16 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-200 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
      >
        <Plus className="w-7 h-7" strokeWidth={2.5} />
      </button>
    </div>
  );
}
