// Utilidades estadísticas

export interface DataPoint {
  x: number;
  y: number;
}

export interface Dataset {
  values: number[];
  label?: string;
}

// Media aritmética
export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

// Varianza
export function variance(values: number[]): number {
  if (values.length === 0) return 0;
  const m = mean(values);
  const squaredDiffs = values.map(val => Math.pow(val - m, 2));
  return mean(squaredDiffs);
}

// Desviación estándar
export function standardDeviation(values: number[]): number {
  return Math.sqrt(variance(values));
}

// Mediana
export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

// Correlación de Pearson
export function correlation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length === 0) return 0;
  
  const meanX = mean(x);
  const meanY = mean(y);
  
  let numerator = 0;
  let sumSqX = 0;
  let sumSqY = 0;
  
  for (let i = 0; i < x.length; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    numerator += diffX * diffY;
    sumSqX += diffX * diffX;
    sumSqY += diffY * diffY;
  }
  
  const denominator = Math.sqrt(sumSqX * sumSqY);
  return denominator === 0 ? 0 : numerator / denominator;
}

// Regresión lineal simple: y = a + b*x
export interface LinearRegression {
  slope: number;      // b
  intercept: number;  // a
  rSquared: number;  // R²
  residuals: number[];
}

export function linearRegression(x: number[], y: number[]): LinearRegression {
  if (x.length !== y.length || x.length === 0) {
    return { slope: 0, intercept: 0, rSquared: 0, residuals: [] };
  }
  
  const n = x.length;
  const meanX = mean(x);
  const meanY = mean(y);
  
  let sumXY = 0;
  let sumX2 = 0;
  let sumY2 = 0;
  
  for (let i = 0; i < n; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    sumXY += diffX * diffY;
    sumX2 += diffX * diffX;
    sumY2 += diffY * diffY;
  }
  
  const slope = sumX2 === 0 ? 0 : sumXY / sumX2;
  const intercept = meanY - slope * meanX;
  
  // Calcular R²
  let ssRes = 0;
  let ssTot = 0;
  const residuals: number[] = [];
  
  for (let i = 0; i < n; i++) {
    const predicted = intercept + slope * x[i];
    const residual = y[i] - predicted;
    residuals.push(residual);
    ssRes += residual * residual;
    ssTot += (y[i] - meanY) * (y[i] - meanY);
  }
  
  const rSquared = ssTot === 0 ? 0 : 1 - (ssRes / ssTot);
  
  return { slope, intercept, rSquared, residuals };
}

// Predecir con regresión lineal
export function predict(regression: LinearRegression, x: number): number {
  return regression.intercept + regression.slope * x;
}

// Generar datos sintéticos
export function generateLinearData(
  n: number,
  slope: number,
  intercept: number,
  noise: number = 0
): DataPoint[] {
  const data: DataPoint[] = [];
  for (let i = 0; i < n; i++) {
    const x = i;
    const y = intercept + slope * x + (Math.random() - 0.5) * noise;
    data.push({ x, y });
  }
  return data;
}

// Generar datos con correlación específica
export function generateCorrelatedData(
  n: number,
  correlation: number,
  noise: number = 0.1
): DataPoint[] {
  const data: DataPoint[] = [];
  const x = Array.from({ length: n }, (_, i) => i);
  
  for (let i = 0; i < n; i++) {
    const y = correlation * x[i] + (Math.random() - 0.5) * noise * 10;
    data.push({ x: x[i], y });
  }
  
  return data;
}

// Calcular error cuadrático medio (MSE)
export function meanSquaredError(actual: number[], predicted: number[]): number {
  if (actual.length !== predicted.length || actual.length === 0) return 0;
  const errors = actual.map((a, i) => Math.pow(a - predicted[i], 2));
  return mean(errors);
}


