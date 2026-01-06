import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { getInitialProgress, saveProgress, UserProgress } from './utils/gamification';
import { modules } from './modules';

function App() {
  const [progress, setProgress] = useState<UserProgress>(getInitialProgress);
  const [currentModule, setCurrentModule] = useState<string>('module-a');

  useEffect(() => {
    // Sincronizar con hash de URL
    const handleHashChange = () => {
      const hash = window.location.hash;
      const match = hash.match(/#\/module\/(.+)/);
      if (match) {
        setCurrentModule(match[1]);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleProgressChange = (newProgress: UserProgress) => {
    setProgress(newProgress);
  };

  const CurrentModuleComponent = modules.find(m => m.id === currentModule)?.component || modules[0].component;

  return (
    <Layout
      currentModule={currentModule}
      progress={progress}
      onProgressChange={handleProgressChange}
    >
      <CurrentModuleComponent
        progress={progress}
        onProgressChange={handleProgressChange}
      />
    </Layout>
  );
}

export default App;


