import { Sparkles } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function OnboardingScreen({ onGetStarted, onLogin }: OnboardingScreenProps) {
  return (
    <div className="flex flex-col items-center justify-between h-full px-6 py-12 bg-gradient-to-b from-emerald-50 to-white">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-200">
          <Sparkles className="w-10 h-10 text-white" strokeWidth={2.5} />
        </div>
        
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          HabitFlow
        </h1>
        
        <p className="text-lg text-gray-600 max-w-xs">
          Build better habits, one day at a time
        </p>
      </div>
      
      <div className="w-full space-y-4">
        <Button 
          onClick={onGetStarted}
          className="w-full h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-200 transition-all"
        >
          Get Started
        </Button>
        
        <button
          onClick={onLogin}
          className="w-full h-14 text-gray-600 hover:text-gray-900 transition-colors"
        >
          Log in
        </button>
      </div>
    </div>
  );
}
