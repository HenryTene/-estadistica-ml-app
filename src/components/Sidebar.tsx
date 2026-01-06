import { UserProgress, getLevelTitle } from '../utils/gamification';
import { modules } from '../modules';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentModule: string;
  progress: UserProgress;
}

export default function Sidebar({ isOpen, onToggle, currentModule, progress }: SidebarProps) {
  const navigateToModule = (moduleId: string) => {
    window.location.hash = `#/module/${moduleId}`;
  };

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-blue-900 shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-5 border-b border-blue-800">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h1 className="text-lg font-bold text-white whitespace-nowrap truncate">
                Estadística ML
              </h1>
              <button
                onClick={onToggle}
                className="lg:hidden text-blue-200 hover:text-white flex-shrink-0 p-1"
                aria-label="Cerrar menú"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-blue-200">Fundamentos para ML</p>
          </div>

          {/* Modules List */}
          <nav className="flex-1 overflow-y-auto p-4">
            <h2 className="text-xs font-semibold text-blue-300 uppercase tracking-wider mb-3">Módulos</h2>
            <ul className="space-y-2">
              {modules.map((module) => {
                const isCompleted = progress.completedModules.includes(module.id);
                const moduleProgress = progress.moduleProgress[module.id] || 0;
                const isActive = currentModule === module.id;

                return (
                  <li key={module.id}>
                    <button
                      onClick={() => navigateToModule(module.id)}
                      className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-blue-700 text-white font-semibold'
                          : 'hover:bg-blue-800 text-blue-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 mb-2">
                        <span className="text-base flex-shrink-0">{module.icon}</span>
                        <span className="font-medium text-sm whitespace-nowrap truncate flex-1">
                          {module.title}
                        </span>
                        {isCompleted && (
                          <span className="text-green-400 flex-shrink-0" aria-label="Completado">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </span>
                        )}
                      </div>
                      {moduleProgress > 0 && (
                        <div className="mt-2">
                          <div className="h-1.5 bg-blue-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-400 transition-all duration-300"
                              style={{ width: `${moduleProgress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-blue-800 mt-auto">
            <div className="text-xs text-blue-300 mb-1">Nivel: {getLevelTitle(progress.level)}</div>
            <div className="text-sm text-white font-medium">{progress.points} pts</div>
          </div>
        </div>
      </aside>
    </>
  );
}


