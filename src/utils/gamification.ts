// Sistema de gamificación

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface UserProgress {
  points: number;
  level: number;
  badges: Badge[];
  completedModules: string[];
  moduleProgress: Record<string, number>; // 0-100
}

const BADGES: Badge[] = [
  {
    id: 'architect-mean',
    name: 'Arquitecto del Promedio',
    description: 'Dominaste la media y outliers',
    icon: '📊',
    unlocked: false,
  },
  {
    id: 'master-dispersion',
    name: 'Maestro de la Dispersión',
    description: 'Comprendiste varianza y desviación estándar',
    icon: '📈',
    unlocked: false,
  },
  {
    id: 'hunter-correlation',
    name: 'Cazador de Correlaciones',
    description: 'Identificaste patrones lineales y no lineales',
    icon: '🔍',
    unlocked: false,
  },
  {
    id: 'adjuster-lines',
    name: 'Ajustador de Rectas',
    description: 'Dominaste regresión lineal y residuales',
    icon: '📉',
    unlocked: false,
  },
  {
    id: 'strategist-threshold',
    name: 'Estratega de Umbrales',
    description: 'Aplicaste probabilidad en decisiones',
    icon: '🎯',
    unlocked: false,
  },
];

const POINTS_PER_INTERACTION = 10;
const POINTS_PER_CHALLENGE = 50;
const POINTS_PER_MODULE = 100;

export function getInitialProgress(): UserProgress {
  const stored = localStorage.getItem('userProgress');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        badges: BADGES.map(badge => {
          const storedBadge = parsed.badges?.find((b: Badge) => b.id === badge.id);
          return storedBadge || badge;
        }),
      };
    } catch {
      // Si hay error, usar valores por defecto
    }
  }
  
  return {
    points: 0,
    level: 1,
    badges: BADGES.map(b => ({ ...b })),
    completedModules: [],
    moduleProgress: {},
  };
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem('userProgress', JSON.stringify(progress));
}

export function addPoints(progress: UserProgress, amount: number): UserProgress {
  const newPoints = progress.points + amount;
  const newLevel = Math.floor(newPoints / 500) + 1;
  
  return {
    ...progress,
    points: newPoints,
    level: newLevel,
  };
}

export function unlockBadge(progress: UserProgress, badgeId: string): UserProgress {
  const badge = progress.badges.find(b => b.id === badgeId);
  if (badge && !badge.unlocked) {
    badge.unlocked = true;
    badge.unlockedAt = new Date();
    return addPoints(progress, 100); // Bonus por insignia
  }
  return progress;
}

export function completeModule(progress: UserProgress, moduleId: string): UserProgress {
  if (!progress.completedModules.includes(moduleId)) {
    progress.completedModules.push(moduleId);
    return addPoints(progress, POINTS_PER_MODULE);
  }
  return progress;
}

export function updateModuleProgress(
  progress: UserProgress,
  moduleId: string,
  percentage: number
): UserProgress {
  return {
    ...progress,
    moduleProgress: {
      ...progress.moduleProgress,
      [moduleId]: Math.max(progress.moduleProgress[moduleId] || 0, percentage),
    },
  };
}

export function getLevelTitle(level: number): string {
  if (level < 3) return 'Principiante';
  if (level < 6) return 'Intermedio';
  if (level < 10) return 'Avanzado';
  return 'Experto';
}


