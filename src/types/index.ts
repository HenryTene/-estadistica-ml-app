export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  component: React.ComponentType;
}

export interface ModuleProgress {
  moduleId: string;
  completed: boolean;
  progress: number; // 0-100
}


