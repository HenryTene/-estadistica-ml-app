// Datasets sintéticos para los ejercicios

export interface SyntheticDataset {
  id: string;
  name: string;
  description: string;
  data: Array<{ x: number; y: number; label?: string }>;
  metadata: {
    source: string;
    variables: string[];
    useCase: string;
  };
}

// Dataset 1: Ventas vs Publicidad
export const salesDataset: SyntheticDataset = {
  id: 'sales',
  name: 'Ventas vs Publicidad',
  description: 'Relación entre gasto en publicidad y ventas mensuales',
  data: [
    { x: 100, y: 1200 },
    { x: 150, y: 1500 },
    { x: 200, y: 1800 },
    { x: 250, y: 2100 },
    { x: 300, y: 2400 },
    { x: 350, y: 2700 },
    { x: 400, y: 3000 },
    { x: 450, y: 3200 },
    { x: 500, y: 3500 },
    { x: 550, y: 3800 },
    { x: 600, y: 4000 },
    { x: 650, y: 4200 },
  ],
  metadata: {
    source: 'Sintético',
    variables: ['Gasto en publicidad (miles $)', 'Ventas (miles $)'],
    useCase: 'Predecir ventas basado en inversión publicitaria',
  },
};

// Dataset 2: Churn (abandono de clientes)
export const churnDataset: SyntheticDataset = {
  id: 'churn',
  name: 'Análisis de Churn',
  description: 'Relación entre tiempo de uso del servicio y probabilidad de abandono',
  data: [
    { x: 1, y: 0.85, label: 'Alto riesgo' },
    { x: 2, y: 0.70, label: 'Alto riesgo' },
    { x: 3, y: 0.55, label: 'Medio riesgo' },
    { x: 4, y: 0.40, label: 'Medio riesgo' },
    { x: 5, y: 0.25, label: 'Bajo riesgo' },
    { x: 6, y: 0.15, label: 'Bajo riesgo' },
    { x: 7, y: 0.10, label: 'Bajo riesgo' },
    { x: 8, y: 0.08, label: 'Bajo riesgo' },
    { x: 9, y: 0.05, label: 'Bajo riesgo' },
    { x: 10, y: 0.03, label: 'Bajo riesgo' },
  ],
  metadata: {
    source: 'Sintético',
    variables: ['Meses como cliente', 'Probabilidad de churn'],
    useCase: 'Identificar clientes en riesgo de abandono',
  },
};

// Dataset 3: Rendimiento académico
export const academicDataset: SyntheticDataset = {
  id: 'academic',
  name: 'Rendimiento Académico',
  description: 'Relación entre horas de estudio y calificación final',
  data: [
    { x: 5, y: 60 },
    { x: 10, y: 65 },
    { x: 15, y: 70 },
    { x: 20, y: 75 },
    { x: 25, y: 80 },
    { x: 30, y: 82 },
    { x: 35, y: 85 },
    { x: 40, y: 88 },
    { x: 45, y: 90 },
    { x: 50, y: 92 },
  ],
  metadata: {
    source: 'Sintético',
    variables: ['Horas de estudio semanales', 'Calificación final'],
    useCase: 'Predecir calificaciones basado en tiempo de estudio',
  },
};

export const allDatasets: SyntheticDataset[] = [
  salesDataset,
  churnDataset,
  academicDataset,
];


