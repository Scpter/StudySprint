import { Trophy, Flame, User } from 'lucide-react';

interface HeaderProps {
  user: {
    displayName: string;
    xpPoints: number;
    currentLevel: number;
    currentStreak: number;
  };
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">StudySprint</span>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-amber-50 px-3 py-1.5 rounded-full">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-semibold text-orange-700">
                {user.currentStreak} day streak
              </span>
            </div>

            <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded-full">
              <Trophy className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-blue-700">
                Level {user.currentLevel} • {user.xpPoints} XP
              </span>
            </div>

            <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
