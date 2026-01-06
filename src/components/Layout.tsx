import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { UserProgress, getLevelTitle } from '../utils/gamification';

interface LayoutProps {
  children: React.ReactNode;
  currentModule: string;
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function Layout({ children, currentModule, progress, onProgressChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const unlockedBadges = progress.badges.filter(b => b.unlocked).length;
  const totalBadges = progress.badges.length;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentModule={currentModule}
        progress={progress}
      />
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span className="text-lg font-semibold text-gray-800">{getLevelTitle(progress.level)}</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-xl">⭐</span>
                <span className="text-sm font-medium text-gray-700">{progress.points} puntos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🏆</span>
                <span className="text-sm font-medium text-gray-700">{unlockedBadges}/{totalBadges}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}


