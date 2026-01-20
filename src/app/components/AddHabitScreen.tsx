import { useState } from 'react';
import { ArrowLeft, Sparkles, Droplet, Dumbbell, Book, Coffee, Moon, Heart, Brain, Leaf } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';

interface AddHabitScreenProps {
  onBack: () => void;
  onSave: (habit: {
    name: string;
    icon: string;
    frequency: string;
    reminderTime: string;
  }) => void;
}

const habitIcons = [
  { icon: '💧', name: 'Water', component: Droplet },
  { icon: '💪', name: 'Exercise', component: Dumbbell },
  { icon: '📚', name: 'Read', component: Book },
  { icon: '☕', name: 'Coffee', component: Coffee },
  { icon: '🌙', name: 'Sleep', component: Moon },
  { icon: '❤️', name: 'Health', component: Heart },
  { icon: '🧠', name: 'Meditate', component: Brain },
  { icon: '🌱', name: 'Nature', component: Leaf },
  { icon: '✨', name: 'Other', component: Sparkles },
];

export function AddHabitScreen({ onBack, onSave }: AddHabitScreenProps) {
  const [habitName, setHabitName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('💧');
  const [frequency, setFrequency] = useState('daily');
  const [reminderTime, setReminderTime] = useState('09:00');

  const handleSave = () => {
    if (habitName.trim()) {
      onSave({
        name: habitName,
        icon: selectedIcon,
        frequency,
        reminderTime,
      });
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            New Habit
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-auto px-6 py-6">
        <div className="space-y-8">
          {/* Habit Name */}
          <div className="space-y-2">
            <Label htmlFor="habit-name" className="text-gray-700">
              Habit Name
            </Label>
            <Input
              id="habit-name"
              placeholder="e.g., Drink 8 glasses of water"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              className="h-14 rounded-2xl border-gray-200 focus:border-emerald-500"
            />
          </div>

          {/* Icon Selector */}
          <div className="space-y-3">
            <Label className="text-gray-700">
              Choose an Icon
            </Label>
            <div className="grid grid-cols-5 gap-3">
              {habitIcons.map((item) => (
                <button
                  key={item.icon}
                  onClick={() => setSelectedIcon(item.icon)}
                  className={`aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all ${
                    selectedIcon === item.icon
                      ? 'bg-emerald-100 ring-2 ring-emerald-500 scale-105'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div className="space-y-3">
            <Label className="text-gray-700">
              Frequency
            </Label>
            <div className="grid grid-cols-3 gap-3">
              {['Daily', 'Weekly', 'Custom'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => setFrequency(freq.toLowerCase())}
                  className={`h-12 rounded-2xl font-medium transition-all ${
                    frequency === freq.toLowerCase()
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          {/* Reminder Time */}
          <div className="space-y-2">
            <Label htmlFor="reminder-time" className="text-gray-700">
              Reminder Time
            </Label>
            <Input
              id="reminder-time"
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="h-14 rounded-2xl border-gray-200 focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="px-6 py-6 border-t border-gray-100">
        <Button
          onClick={handleSave}
          disabled={!habitName.trim()}
          className="w-full h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-200 disabled:bg-gray-300 disabled:shadow-none transition-all"
        >
          Save Habit
        </Button>
      </div>
    </div>
  );
}
