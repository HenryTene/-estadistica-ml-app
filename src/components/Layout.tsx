import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { UserProgress } from '../utils/gamification';

interface LayoutProps {
  children: React.ReactNode;
  currentModule: string;
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function Layout({ children, currentModule, progress, onProgressChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentModule={currentModule}
        progress={progress}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}


