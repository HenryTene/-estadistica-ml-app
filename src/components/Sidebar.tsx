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
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white shadow-xl border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-lg font-bold text-primary-700 whitespace-nowrap truncate">
                📚 Estadística & ML
              </h1>
              <button
                onClick={onToggle}
                className="lg:hidden text-gray-500 hover:text-gray-700 flex-shrink-0 p-1"
                aria-label="Cerrar menú"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress Card */}
          <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 border-b border-gray-200">
            <div className="text-xs text-gray-600 mb-1 font-medium">Nivel {progress.level}</div>
            <div className="text-lg font-bold text-primary-700 mb-2 whitespace-nowrap truncate">
              {getLevelTitle(progress.level)}
            </div>
            <div className="text-xs text-gray-600 mb-3">
              {progress.points} puntos
            </div>
            <div className="flex flex-wrap gap-1.5">
              {progress.badges
                .filter(b => b.unlocked)
                .map(badge => (
                  <span
                    key={badge.id}
                    className="text-xl"
                    title={badge.name}
                    role="img"
                    aria-label={badge.name}
                  >
                    {badge.icon}
                  </span>
                ))}
            </div>
          </div>

          {/* Modules List */}
          <nav className="flex-1 overflow-y-auto p-3">
            <ul className="space-y-1.5">
              {modules.map((module) => {
                const isCompleted = progress.completedModules.includes(module.id);
                const moduleProgress = progress.moduleProgress[module.id] || 0;
                const isActive = currentModule === module.id;

                return (
                  <li key={module.id}>
                    <button
                      onClick={() => navigateToModule(module.id)}
                      className={`w-full text-left p-2.5 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-primary-100 text-primary-700 font-semibold shadow-sm'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-base flex-shrink-0">{module.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm whitespace-nowrap truncate">
                              {module.title}
                            </span>
                            {isCompleted && (
                              <span className="text-green-500 flex-shrink-0" aria-label="Completado">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </span>
                            )}
                          </div>
                          {module.description && (
                            <p className="text-xs text-gray-500 mt-0.5 whitespace-nowrap truncate">
                              {module.description}
                            </p>
                          )}
                        </div>
                      </div>
                      {moduleProgress > 0 && moduleProgress < 100 && (
                        <div className="mt-2">
                          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary-500 transition-all duration-300"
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
        </div>
      </aside>
    </>
  );
}


