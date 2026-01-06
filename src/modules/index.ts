import { Module } from '../types';
import ModuleA from './ModuleA';
import ModuleB from './ModuleB';
import ModuleC from './ModuleC';
import ModuleD from './ModuleD';
import ModuleE from './ModuleE';
import ModuleF from './ModuleF';
import ModuleG from './ModuleG';

export const modules: Module[] = [
  {
    id: 'module-a',
    title: 'Fundamentos',
    description: 'Variables, observaciones y patrones',
    icon: '📋',
    component: ModuleA,
  },
  {
    id: 'module-b',
    title: 'Media',
    description: 'El centro de gravedad de los datos',
    icon: '📊',
    component: ModuleB,
  },
  {
    id: 'module-c',
    title: 'Varianza & SD',
    description: 'Medir la dispersión',
    icon: '📈',
    component: ModuleC,
  },
  {
    id: 'module-d',
    title: 'Correlación',
    description: 'Relaciones entre variables',
    icon: '🔍',
    component: ModuleD,
  },
  {
    id: 'module-e',
    title: 'Regresión',
    description: 'Predicción con líneas rectas',
    icon: '📉',
    component: ModuleE,
  },
  {
    id: 'module-f',
    title: 'Probabilidad',
    description: 'Incertidumbre y decisiones',
    icon: '🎲',
    component: ModuleF,
  },
  {
    id: 'module-g',
    title: 'Caso Práctico',
    description: 'Aplicación práctica completa',
    icon: '🎯',
    component: ModuleG,
  },
];


