import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import Challenge from '../components/Challenge';
import PythonCodeBlock from '../components/PythonCodeBlock';
import { UserProgress, updateModuleProgress, addPoints, unlockBadge } from '../utils/gamification';
import { correlation, generateCorrelatedData, generateLinearData } from '../utils/statistics';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ModuleDProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleD({ progress, onProgressChange }: ModuleDProps) {
  const [correlationStrength, setCorrelationStrength] = useState(0.7);
  const [noiseLevel, setNoiseLevel] = useState(0.3);
  const [hasOutlier, setHasOutlier] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [challengeAnswer, setChallengeAnswer] = useState<string>('');

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-d', 30);
    onProgressChange(newProgress);
  }, []);

  // Generar datos con correlación controlada
  const generateData = (strength: number, noise: number) => {
    const n = 30;
    const data = [];
    for (let i = 0; i < n; i++) {
      const x = i;
      const y = strength * x + (Math.random() - 0.5) * noise * 50;
      data.push({ x, y });
    }
    return data;
  };

  let scatterData = generateData(correlationStrength, noiseLevel);
  
  // Agregar outlier si está activado
  if (hasOutlier) {
    scatterData = [...scatterData, { x: 15, y: 200 }];
  }

  const xValues = scatterData.map(d => d.x);
  const yValues = scatterData.map(d => d.y);
  const currentCorrelation = correlation(xValues, yValues);

  // Datos no lineales para comparación
  const nonlinearData = Array.from({ length: 30 }, (_, i) => ({
    x: i,
    y: Math.sin(i / 5) * 20 + 50 + (Math.random() - 0.5) * 5,
  }));

  const nonlinearX = nonlinearData.map(d => d.x);
  const nonlinearY = nonlinearData.map(d => d.y);
  const nonlinearCorr = correlation(nonlinearX, nonlinearY);

  const handleInteraction = () => {
    const newProgress = addPoints(progress, 5);
    onProgressChange(newProgress);
  };

  const handleChallengeComplete = (success: boolean) => {
    if (success && !challengeCompleted) {
      setChallengeCompleted(true);
      const newProgress = unlockBadge(progress, 'hunter-correlation');
      onProgressChange(newProgress);
    }
  };

  const challengeScenarios = [
    {
      id: 'linear',
      data: generateLinearData(20, 2, 10, 5),
      correct: 'lineal',
      description: 'Relación lineal clara',
    },
    {
      id: 'nonlinear',
      data: Array.from({ length: 20 }, (_, i) => ({
        x: i,
        y: Math.pow(i - 10, 2) / 2 + 20 + (Math.random() - 0.5) * 3,
      })),
      correct: 'no-lineal',
      description: 'Relación no lineal (curva)',
    },
    {
      id: 'none',
      data: Array.from({ length: 20 }, () => ({
        x: Math.random() * 20,
        y: Math.random() * 50,
      })),
      correct: 'ninguna',
      description: 'Sin relación aparente',
    },
  ];

  const [currentChallenge, setCurrentChallenge] = useState(0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo D: Correlación
        </h1>
        <p className="text-lg text-gray-600">
          Relaciones entre variables
        </p>
      </div>

      <Card title="Intuición: ¿Qué es la Correlación?">
        <div className="space-y-4">
          <p className="text-gray-700">
            La <strong>correlación</strong> mide qué tan "alineados" se mueven dos variables.
            Si cuando una aumenta, la otra también aumenta, hay correlación positiva.
            Si cuando una aumenta, la otra disminuye, hay correlación negativa.
          </p>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Analogía:</strong> Imagina dos personas caminando. Si siempre caminan
              juntas en la misma dirección, tienen alta correlación positiva. Si uno va hacia
              adelante y el otro hacia atrás, tienen correlación negativa. Si caminan de forma
              independiente, no hay correlación.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Correlación de Pearson">
        <div className="space-y-4">
          <ConceptBox title="Definición y Fórmula" type="info">
            <div className="space-y-2">
              <p className="text-gray-700">
                La <strong>correlación de Pearson (r)</strong> mide la relación lineal entre dos variables.
              </p>
              <p className="font-mono text-sm bg-gray-100 p-3 rounded">
                r = Σ[(xᵢ - x̄)(yᵢ - ȳ)] / √[Σ(xᵢ - x̄)² × Σ(yᵢ - ȳ)²]
              </p>
              <p className="text-sm text-gray-700">
                El resultado siempre está entre <strong>-1 y 1</strong>:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li><strong>r = 1:</strong> Correlación positiva perfecta (línea recta creciente)</li>
                <li><strong>r = -1:</strong> Correlación negativa perfecta (línea recta decreciente)</li>
                <li><strong>r = 0:</strong> No hay correlación lineal</li>
                <li><strong>|r| &gt; 0.7:</strong> Correlación fuerte</li>
                <li><strong>|r| &lt; 0.3:</strong> Correlación débil</li>
              </ul>
            </div>
          </ConceptBox>

          <ConceptBox title="Interpretación del Signo" type="tip">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Positivo (+):</strong> Cuando X aumenta, Y tiende a aumentar.
                Ejemplo: Más horas de estudio → Mejores calificaciones.
              </li>
              <li>
                <strong>Negativo (-):</strong> Cuando X aumenta, Y tiende a disminuir.
                Ejemplo: Más días de lluvia → Menos ventas de helados.
              </li>
            </ul>
          </ConceptBox>

          <PythonCodeBlock
            title="Cálculo de Correlación en Python"
            description="Correlación de Pearson usando NumPy, SciPy y pandas"
            code={`# Método 1: Usando NumPy
import numpy as np  # Importar librería para cálculos de matrices y estadística

x = np.array([1, 2, 3, 4, 5])  # Definir variable independiente (causa potencial)
y = np.array([2, 4, 6, 8, 10])  # Definir variable dependiente (efecto potencial)
correlacion = np.corrcoef(x, y)[0, 1]  # Obtener el coeficiente de Pearson de la matriz
print(f"Correlación: {correlacion:.3f}")  # Imprimir la fuerza de la relación (de -1 a 1)

# Método 2: Usando SciPy (más opciones)
from scipy.stats import pearsonr  # Importar función específica para Pearson

x = [1, 2, 3, 4, 5]  # Datos de entrada X
y = [2, 4, 6, 8, 10]  # Datos de entrada Y
correlacion, p_value = pearsonr(x, y)  # Calcular coeficiente y su significancia (p-value)
print(f"Correlación: {correlacion:.3f}")  # Mostrar el valor de r
print(f"P-value: {p_value:.4f}")  # Mostrar probabilidad de que r sea por puro azar

# Método 3: Usando pandas (para DataFrames)
import pandas as pd  # Importar herramienta para análisis de tablas

df = pd.DataFrame({  # Crear un conjunto de datos estructurado
    'horas_estudio': [1, 2, 3, 4, 5],  # Columna X
    'calificaciones': [60, 70, 80, 90, 100]  # Columna Y
})
correlacion = df['horas_estudio'].corr(df['calificaciones'])  # Calcular r entre dos columnas
print(f"Correlación: {correlacion:.3f}")  # Mostrar el grado de asociación lineal

# Matriz de correlación para múltiples variables
df = pd.DataFrame({  # Crear dataset con tres variables
    'x1': [1, 2, 3, 4, 5],  # Primera variable
    'x2': [2, 4, 6, 8, 10],  # Segunda variable (correlacionada con x1)
    'x3': [5, 4, 3, 2, 1]  # Tercera variable (correlación negativa con x1)
})
matriz_correlacion = df.corr()  # Generar tabla cruzada con todas las correlaciones
print(matriz_correlacion)  # Imprimir matriz completa de relaciones`}
          />
        </div>
      </Card>

      <Card title="⚠️ Correlación ≠ Causalidad">
        <div className="space-y-4">
          <ConceptBox title="El Error Más Común" type="warning">
            <p className="text-gray-700 font-semibold text-lg mb-2">
              ⚠️ Correlación NO implica causalidad
            </p>
            <p className="text-gray-700">
              Si dos variables están correlacionadas, <strong>NO significa</strong> que una cause la otra.
              Puede haber:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Causalidad directa:</strong> X causa Y (ej: ejercicio → pérdida de peso)</li>
              <li><strong>Causalidad inversa:</strong> Y causa X (ej: riqueza → educación, o viceversa?)</li>
              <li><strong>Variable confusora:</strong> Una tercera variable Z causa tanto X como Y
                (ej: helados y ahogamientos están correlacionados porque ambos aumentan en verano)</li>
              <li><strong>Coincidencia:</strong> La correlación es pura casualidad</li>
            </ul>
          </ConceptBox>

          <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-800">
              <strong>Ejemplo clásico:</strong> Hay correlación entre ventas de helados y ahogamientos.
              ¿Los helados causan ahogamientos? No. Ambos aumentan en verano (variable confusora: temperatura).
            </p>
          </div>
        </div>
      </Card>

      <Card title="No Linealidad">
        <div className="space-y-4">
          <ConceptBox title="Correlación Solo Mide Relaciones Lineales" type="important">
            <p className="text-gray-700">
              La correlación de Pearson <strong>solo detecta relaciones lineales</strong>.
              Puede haber relaciones fuertes pero no lineales que la correlación no captura.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Ejemplo: Una relación en forma de U (cuadrática) puede tener correlación cercana a 0,
              pero hay claramente un patrón en los datos.
            </p>
          </ConceptBox>

          <div className="mt-4">
            <h4 className="font-semibold mb-2">Ejemplo: Relación No Lineal</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={nonlinearData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" />
                  <YAxis dataKey="y" />
                  <Tooltip />
                  <Scatter dataKey="y" fill="#10b981" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="p-3 bg-gray-50 rounded mt-2">
              <p className="text-sm text-gray-700">
                <strong>Correlación:</strong> {nonlinearCorr.toFixed(3)} (baja, aunque hay un patrón claro)
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Interacción: Scatter Plot Controlable">
        <div className="space-y-4">
          <p className="text-gray-700">
            Ajusta la fuerza de la relación y el nivel de ruido para ver cómo cambia la correlación.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fuerza de Relación: {correlationStrength.toFixed(2)}
              </label>
              <input
                type="range"
                min="-1"
                max="1"
                step="0.1"
                value={correlationStrength}
                onChange={(e) => {
                  setCorrelationStrength(parseFloat(e.target.value));
                  handleInteraction();
                }}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nivel de Ruido: {noiseLevel.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={noiseLevel}
                onChange={(e) => {
                  setNoiseLevel(parseFloat(e.target.value));
                  handleInteraction();
                }}
                className="w-full"
              />
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={scatterData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis dataKey="y" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="p-4 bg-primary-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-700 mb-1">
              Correlación: {currentCorrelation.toFixed(3)}
            </div>
            <div className="text-sm text-gray-700">
              {Math.abs(currentCorrelation) > 0.7 ? 'Correlación fuerte' :
               Math.abs(currentCorrelation) > 0.3 ? 'Correlación moderada' :
               'Correlación débil'}
            </div>
          </div>

          <button
            onClick={() => {
              setHasOutlier(!hasOutlier);
              handleInteraction();
            }}
            className="btn-secondary w-full"
          >
            {hasOutlier ? '➖ Remover Outlier' : '➕ Agregar Outlier'}
          </button>

          {hasOutlier && (
            <div className="p-3 bg-yellow-50 rounded">
              <p className="text-sm text-yellow-800">
                <strong>Observa:</strong> El outlier puede distorsionar significativamente la correlación.
                Esto muestra por qué es importante identificar y manejar outliers antes de calcular correlaciones.
              </p>
            </div>
          )}
        </div>
      </Card>

      <Card title="Uso en Machine Learning">
        <div className="space-y-4">
          <ConceptBox title="Selección de Features" type="important">
            <p className="text-gray-700">
              La correlación ayuda a:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Identificar features relevantes:</strong> Variables con alta correlación
                con el target son buenas candidatas para el modelo</li>
              <li><strong>Detectar multicolinealidad:</strong> Si dos features están muy correlacionadas
                entre sí, pueden ser redundantes (una puede eliminar la otra)</li>
              <li><strong>Reducir dimensionalidad:</strong> Eliminar features correlacionadas reduce
                complejidad sin perder mucha información</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="Diagnóstico de Modelos" type="tip">
            <p className="text-gray-700">
              La correlación entre predicciones y valores reales (en datos de prueba) indica
              qué tan bien el modelo captura la relación lineal.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Limitación:</strong> Si la relación es no lineal, la correlación puede ser
              baja incluso si el modelo es bueno. Por eso también usamos otras métricas (R², MSE).
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Challenge
        title="Cazador de Patrones"
        description="Identifica si hay relación lineal, no lineal o ninguna relación en cada escenario"
        onComplete={handleChallengeComplete}
        points={50}
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Escenario {currentChallenge + 1} de {challengeScenarios.length}</strong>
            </p>
            <p className="text-xs text-gray-600">{challengeScenarios[currentChallenge].description}</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={challengeScenarios[currentChallenge].data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis dataKey="y" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              ¿Qué tipo de relación observas?
            </label>
            <select
              value={challengeAnswer}
              onChange={(e) => setChallengeAnswer(e.target.value)}
              className="input-field w-full"
            >
              <option value="">Selecciona una opción</option>
              <option value="lineal">Relación lineal</option>
              <option value="no-lineal">Relación no lineal</option>
              <option value="ninguna">Ninguna relación</option>
            </select>
          </div>

          {challengeAnswer && (
            <div className="p-3 rounded">
              {challengeAnswer === challengeScenarios[currentChallenge].correct ? (
                <div className="bg-green-100 text-green-800">
                  ✓ Correcto! {currentChallenge < challengeScenarios.length - 1 ? (
                    <button
                      onClick={() => {
                        setCurrentChallenge(currentChallenge + 1);
                        setChallengeAnswer('');
                      }}
                      className="btn-primary mt-2"
                    >
                      Siguiente escenario
                    </button>
                  ) : (
                    <span className="block mt-2">¡Has completado todos los escenarios!</span>
                  )}
                </div>
              ) : (
                <div className="bg-red-100 text-red-800">
                  ✗ Incorrecto. Intenta de nuevo observando el patrón en el gráfico.
                </div>
              )}
            </div>
          )}
        </div>
      </Challenge>

      <Card title="Resumen del Módulo">
        <div className="space-y-2">
          <p className="text-gray-700">
            Has aprendido:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Qué mide la correlación de Pearson (rango -1 a 1)</li>
            <li>Cómo interpretar el signo y la magnitud</li>
            <li>La diferencia crítica entre correlación y causalidad</li>
            <li>Por qué la correlación solo detecta relaciones lineales</li>
            <li>Cómo los outliers pueden distorsionar la correlación</li>
            <li>Uso en ML (selección de features, diagnóstico)</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}


