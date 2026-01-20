import { User, Bell, Palette, Database, LogOut, ChevronRight } from 'lucide-react';

interface ProfileScreenProps {
  onBack?: () => void;
}

export function ProfileScreen({ onBack }: ProfileScreenProps) {
  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', color: 'bg-blue-100 text-blue-600' },
        { icon: Bell, label: 'Notifications', color: 'bg-purple-100 text-purple-600' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Palette, label: 'Theme', color: 'bg-pink-100 text-pink-600', badge: 'Light' },
        { icon: Database, label: 'Data Backup', color: 'bg-emerald-100 text-emerald-600' },
      ],
    },
  ];

  return (
    <div className="h-full bg-gray-50 overflow-auto pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-3xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          Profile
        </h1>
        <p className="text-gray-500">
          Manage your account
        </p>
      </div>

      {/* User Info Card */}
      <div className="px-6 py-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 shadow-lg shadow-emerald-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Sarah Johnson
              </h2>
              <p className="text-emerald-100">
                Member since Jan 2025
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
            <div className="text-center">
              <p className="text-2xl font-bold text-white mb-1">18</p>
              <p className="text-xs text-emerald-100">Total Habits</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white mb-1">82%</p>
              <p className="text-xs text-emerald-100">Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white mb-1">45</p>
              <p className="text-xs text-emerald-100">Days Active</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-6 space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h3 className="text-sm font-semibold text-gray-500 mb-3 px-2">
              {group.title}
            </h3>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              {group.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="flex-1 text-left font-medium text-gray-900">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-sm text-gray-500">{item.badge}</span>
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* About Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 px-2">
            About
          </h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors border-b border-gray-100">
              <span className="font-medium text-gray-900">Help Center</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors border-b border-gray-100">
              <span className="font-medium text-gray-900">Privacy Policy</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
              <span className="font-medium text-gray-900">Terms of Service</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full bg-white rounded-2xl p-5 shadow-sm hover:bg-red-50 transition-colors group">
          <div className="flex items-center justify-center gap-3">
            <LogOut className="w-5 h-5 text-red-600" />
            <span className="font-semibold text-red-600">
              Log Out
            </span>
          </div>
        </button>

        {/* App Version */}
        <p className="text-center text-sm text-gray-400 pb-6">
          HabitFlow v1.0.0
        </p>
      </div>
    </div>
  );
}
