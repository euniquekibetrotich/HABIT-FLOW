import { useState } from 'react';
import { OnboardingScreen } from '@/app/components/OnboardingScreen';
import { HomeScreen } from '@/app/components/HomeScreen';
import { AddHabitScreen } from '@/app/components/AddHabitScreen';
import { HabitDetailScreen } from '@/app/components/HabitDetailScreen';
import { AnalyticsScreen } from '@/app/components/AnalyticsScreen';
import { ProfileScreen } from '@/app/components/ProfileScreen';
import { BottomNav } from '@/app/components/BottomNav';

interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completed: boolean;
  frequency: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  // Mock habit data
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', name: 'Drink Water', icon: '💧', streak: 7, completed: true, frequency: 'daily' },
    { id: '2', name: 'Exercise', icon: '💪', streak: 5, completed: true, frequency: 'daily' },
    { id: '3', name: 'Read', icon: '📚', streak: 3, completed: false, frequency: 'daily' },
    { id: '4', name: 'Meditate', icon: '🧘', streak: 12, completed: true, frequency: 'daily' },
    { id: '5', name: 'Early Sleep', icon: '🌙', streak: 2, completed: false, frequency: 'daily' },
  ]);

  const handleGetStarted = () => {
    setCurrentScreen('main');
    setActiveTab('home');
  };

  const handleLogin = () => {
    setCurrentScreen('main');
    setActiveTab('home');
  };

  const handleToggleHabit = (id: string) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const handleAddHabit = () => {
    setCurrentScreen('addHabit');
  };

  const handleSaveHabit = (newHabit: {
    name: string;
    icon: string;
    frequency: string;
    reminderTime: string;
  }) => {
    const habit: Habit = {
      id: Date.now().toString(),
      name: newHabit.name,
      icon: newHabit.icon,
      streak: 0,
      completed: false,
      frequency: newHabit.frequency,
    };
    setHabits([...habits, habit]);
    setCurrentScreen('main');
    setActiveTab('home');
  };

  const handleHabitClick = (id: string) => {
    setSelectedHabitId(id);
    setCurrentScreen('habitDetail');
  };

  const handleMarkComplete = () => {
    if (selectedHabitId) {
      setHabits(habits.map(habit => 
        habit.id === selectedHabitId 
          ? { ...habit, completed: true, streak: habit.streak + 1 } 
          : habit
      ));
    }
  };

  const handleBackToHome = () => {
    setCurrentScreen('main');
    setActiveTab('home');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const selectedHabit = selectedHabitId ? habits.find(h => h.id === selectedHabitId) : null;

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      {/* Mobile Frame */}
      <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white shadow-2xl overflow-hidden relative">
        {/* Screen Content */}
        <div className="h-full overflow-hidden bg-white">
          {currentScreen === 'onboarding' && (
            <OnboardingScreen onGetStarted={handleGetStarted} onLogin={handleLogin} />
          )}

          {currentScreen === 'main' && (
            <>
              {activeTab === 'home' && (
                <HomeScreen
                  habits={habits}
                  onToggleHabit={handleToggleHabit}
                  onAddHabit={handleAddHabit}
                  onHabitClick={handleHabitClick}
                />
              )}
              {activeTab === 'analytics' && <AnalyticsScreen />}
              {activeTab === 'profile' && <ProfileScreen />}
              <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            </>
          )}

          {currentScreen === 'addHabit' && (
            <AddHabitScreen onBack={handleBackToHome} onSave={handleSaveHabit} />
          )}

          {currentScreen === 'habitDetail' && selectedHabit && (
            <HabitDetailScreen
              habit={selectedHabit}
              onBack={handleBackToHome}
              onMarkComplete={handleMarkComplete}
              onEdit={handleBackToHome}
            />
          )}
        </div>
      </div>
    </div>
  );
}
