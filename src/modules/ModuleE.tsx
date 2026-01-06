import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import Challenge from '../components/Challenge';
import PythonCodeBlock from '../components/PythonCodeBlock';
import { UserProgress, updateModuleProgress, addPoints, unlockBadge } from '../utils/gamification';
import { linearRegression, predict, meanSquaredError, generateLinearData } from '../utils/statistics';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, LineChart } from 'recharts';

interface ModuleEProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleE({ progress, onProgressChange }: ModuleEProps) {
  const [slope, setSlope] = useState(2);
  const [intercept, setIntercept] = useState(10);
  const [showAutoFit, setShowAutoFit] = useState(false);
  const [challengeLevel, setChallengeLevel] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-e', 30);
    onProgressChange(newProgress);
  }, []);

  // Generar datos sintéticos
  const generateData = () => {
    return generateLinearData(20, 2, 10, 3);
  };

  const [data, setData] = useState(generateData());

  const xValues = data.map(d => d.x);
  const yValues = data.map(d => d.y);

  // Regresión automática (mínimos cuadrados)
  const autoRegression = linearRegression(xValues, yValues);

  // Predicciones con recta manual
  const manualPredictions = xValues.map(x => predict({ slope, intercept, rSquared: 0, residuals: [] }, x));
  const mseManual = meanSquaredError(yValues, manualPredictions);

  // Predicciones con recta automática
  const autoPredictions = xValues.map(x => predict(autoRegression, x));
  const mseAuto = meanSquaredError(yValues, autoPredictions);

  // Datos para graficar la recta
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const lineData = [
    { x: minX, y: intercept + slope * minX },
    { x: maxX, y: intercept + slope * maxX },
  ];

  const autoLineData = [
    { x: minX, y: autoRegression.intercept + autoRegression.slope * minX },
    { x: maxX, y: autoRegression.intercept + autoRegression.slope * maxX },
  ];

  // Residuales
  const residuals = yValues.map((y, i) => ({
    x: xValues[i],
    residual: y - (intercept + slope * xValues[i]),
  }));

  const handleInteraction = () => {
    const newProgress = addPoints(progress, 5);
    onProgressChange(newProgress);
  };

  const handleChallengeComplete = (success: boolean) => {
    if (success && !challengeCompleted) {
      setChallengeCompleted(true);
      const newProgress = unlockBadge(progress, 'adjuster-lines');
      onProgressChange(newProgress);
    }
  };

  // Datos para desafío
  const challengeData = {
    easy: generateLinearData(10, 1.5, 5, 1),
    medium: generateLinearData(15, 2.5, 8, 2),
    hard: generateLinearData(20, 3, 12, 3),
  };

  const [challengeDataState, setChallengeDataState] = useState(challengeData[challengeLevel]);
  const [challengeSlope, setChallengeSlope] = useState(1);
  const [challengeIntercept, setChallengeIntercept] = useState(5);

  useEffect(() => {
    setChallengeDataState(challengeData[challengeLevel]);
    const challengeRegression = linearRegression(
      challengeDataState.map(d => d.x),
      challengeDataState.map(d => d.y)
    );
    setChallengeSlope(challengeRegression.slope);
    setChallengeIntercept(challengeRegression.intercept);
  }, [challengeLevel]);

  const challengeX = challengeDataState.map(d => d.x);
  const challengeY = challengeDataState.map(d => d.y);
  const challengePredictions = challengeX.map(x => challengeIntercept + challengeSlope * x);
  const challengeMSE = meanSquaredError(challengeY, challengePredictions);
  const optimalRegression = linearRegression(challengeX, challengeY);
  const optimalMSE = meanSquaredError(challengeY, challengeX.map(x => predict(optimalRegression, x)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo E: Regresión Lineal Simple
        </h1>
        <p className="text-lg text-gray-600">
          Predicción con líneas rectas
        </p>
      </div>

      <Card title="Objetivo de la Regresión Lineal">
        <div className="space-y-4">
          <p className="text-gray-700">
            La <strong>regresión lineal simple</strong> busca predecir una variable <strong>y</strong>
            usando otra variable <strong>x</strong> mediante una línea recta.
          </p>

          <ConceptBox title="Ecuación de la Recta" type="info">
            <div className="space-y-2">
              <p className="font-mono text-lg bg-gray-100 p-3 rounded">
                y = a + b × x
              </p>
              <p className="text-sm text-gray-700">
                Donde:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li><strong>y</strong> = variable que queremos predecir (variable dependiente)</li>
                <li><strong>x</strong> = variable que usamos para predecir (variable independiente)</li>
                <li><strong>a</strong> = intercepto (valor de y cuando x = 0)</li>
                <li><strong>b</strong> = pendiente (cuánto cambia y por cada unidad que aumenta x)</li>
              </ul>
            </div>
          </ConceptBox>

          <PythonCodeBlock
            title="Regresión Lineal en Python"
            description="Implementación usando scikit-learn y NumPy"
            code={`# Método 1: Usando scikit-learn (recomendado para ML)
from sklearn.linear_model import LinearRegression  # Importar el algoritmo de regresión
import numpy as np  # Librería para manejo de arrays numéricos

# Datos de ejemplo
X = np.array([[1], [2], [3], [4], [5]])  # Variable independiente (debe ser 2D para sklearn)
y = np.array([2, 4, 6, 8, 10])  # Variable dependiente (objetivo a predecir)

# Crear y entrenar el modelo
modelo = LinearRegression()  # Instanciar el objeto del modelo
modelo.fit(X, y)  # Entrenar el modelo buscando la mejor recta (mínimos cuadrados)

# Obtener parámetros
pendiente = modelo.coef_[0]  # Coeficiente que multiplica a la X
intercepto = modelo.intercept_  # Valor de Y cuando X es cero
print(f"Ecuación: y = {intercepto:.2f} + {pendiente:.2f} * x")  # Mostrar la fórmula aprendida

# Hacer predicciones
predicciones = modelo.predict(X)  # Calcular valores estimados basados en la recta
print(f"Predicciones: {predicciones}")  # Comparar con los valores originales

# Método 2: Usando NumPy (mínimos cuadrados manual)
X = np.array([1, 2, 3, 4, 5])  # Datos X simplificados
y = np.array([2, 4, 6, 8, 10])  # Datos Y simplificados

# Calcular pendiente y intercepto
n = len(X)  # Número de observaciones
pendiente = (n * np.sum(X * y) - np.sum(X) * np.sum(y)) / (n * np.sum(X**2) - np.sum(X)**2)  # Fórmula de b
intercepto = np.mean(y) - pendiente * np.mean(X)  # Fórmula de a
print(f"Pendiente: {pendiente:.2f}, Intercepto: {intercepto:.2f}")  # Mostrar resultados manuales

# Método 3: Usando statsmodels (más estadísticas)
import statsmodels.api as sm  # Librería para análisis estadístico profundo

X = sm.add_constant(X)  # Agregar columna de unos para poder calcular el intercepto
modelo = sm.OLS(y, X).fit()  # Ajustar modelo de Mínimos Cuadrados Ordinarios (OLS)
print(modelo.summary())  # Mostrar tabla completa de métricas (R2, P-values, etc.)`}
          />
        </div>
      </Card>

      <Card title="Interpretación de Parámetros">
        <div className="space-y-4">
          <ConceptBox title="Intercepto (a)" type="tip">
            <p className="text-gray-700">
              El <strong>intercepto</strong> es el valor de y cuando x = 0. Representa el punto
              donde la recta cruza el eje Y.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Interpretación práctica:</strong> Si x = 0, ¿cuál es el valor base de y?
              A veces el intercepto no tiene sentido práctico (ej: si x = 0 es imposible o no tiene sentido).
            </p>
          </ConceptBox>

          <ConceptBox title="Pendiente (b)" type="tip">
            <p className="text-gray-700">
              La <strong>pendiente</strong> indica cuánto cambia y por cada unidad que aumenta x.
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Pendiente positiva:</strong> A medida que x aumenta, y aumenta</li>
              <li><strong>Pendiente negativa:</strong> A medida que x aumenta, y disminuye</li>
              <li><strong>Pendiente grande:</strong> Cambios pequeños en x producen cambios grandes en y</li>
              <li><strong>Pendiente pequeña:</strong> Cambios grandes en x producen cambios pequeños en y</li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Mínimos Cuadrados">
        <div className="space-y-4">
          <ConceptBox title="¿Cómo encontramos la mejor recta?" type="important">
            <p className="text-gray-700">
              El método de <strong>mínimos cuadrados</strong> encuentra la recta que minimiza
              la suma de los errores al cuadrado.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Intuición:</strong> Queremos que la recta esté lo más cerca posible de todos
              los puntos. Medimos la distancia vertical de cada punto a la recta (residual),
              la elevamos al cuadrado, y sumamos todas. La mejor recta minimiza esta suma.
            </p>
          </ConceptBox>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Fórmula de mínimos cuadrados:</strong>
            </p>
            <p className="font-mono text-xs bg-white p-2 rounded mt-2">
              b = Σ[(xᵢ - x̄)(yᵢ - ȳ)] / Σ(xᵢ - x̄)²<br />
              a = ȳ - b × x̄
            </p>
          </div>
        </div>
      </Card>

      <Card title="Residuales">
        <div className="space-y-4">
          <ConceptBox title="¿Qué son los Residuales?" type="info">
            <p className="text-gray-700">
              Los <strong>residuales</strong> son la diferencia entre el valor real (y) y el valor
              predicho por la recta (ŷ):
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              residual = y - ŷ
            </p>
            <p className="text-sm text-gray-700">
              Los residuales nos dicen qué tan bien ajusta la recta a los datos:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Residual pequeño:</strong> La predicción está cerca del valor real</li>
              <li><strong>Residual grande:</strong> La predicción está lejos del valor real</li>
              <li><strong>Residual positivo:</strong> El valor real está por encima de la predicción</li>
              <li><strong>Residual negativo:</strong> El valor real está por debajo de la predicción</li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Card title="R²: Medida de Ajuste">
        <div className="space-y-4">
          <ConceptBox title="Coeficiente de Determinación" type="important">
            <p className="text-gray-700">
              <strong>R²</strong> (R cuadrado) mide qué proporción de la variabilidad en y es
              explicada por el modelo. Va de 0 a 1:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>R² = 1:</strong> El modelo explica toda la variabilidad (ajuste perfecto)</li>
              <li><strong>R² = 0:</strong> El modelo no explica nada (no mejor que predecir la media)</li>
              <li><strong>R² &gt; 0.7:</strong> Buen ajuste</li>
              <li><strong>R² &lt; 0.3:</strong> Ajuste pobre</li>
            </ul>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Interpretación:</strong> Si R² = 0.8, significa que el 80% de la variabilidad
              en y es explicada por x. El 20% restante es "ruido" o variabilidad no explicada.
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Interacción: Ajusta la Recta Manualmente">
        <div className="space-y-4">
          <p className="text-gray-700">
            Ajusta la pendiente y el intercepto manualmente y compara con el ajuste automático
            (mínimos cuadrados).
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pendiente (b): {slope.toFixed(2)}
              </label>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.1"
                value={slope}
                onChange={(e) => {
                  setSlope(parseFloat(e.target.value));
                  handleInteraction();
                }}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Intercepto (a): {intercept.toFixed(2)}
              </label>
              <input
                type="range"
                min="-20"
                max="40"
                step="1"
                value={intercept}
                onChange={(e) => {
                  setIntercept(parseFloat(e.target.value));
                  handleInteraction();
                }}
                className="w-full"
              />
            </div>
          </div>

          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis dataKey="y" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
                <Line
                  dataKey="y"
                  data={lineData}
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                  label="Tu recta"
                />
                {showAutoFit && (
                  <Line
                    dataKey="y"
                    data={autoLineData}
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    label="Ajuste automático"
                  />
                )}
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-3 bg-red-50 rounded">
              <div className="text-xs text-gray-600">Tu ajuste</div>
              <div className="text-sm font-semibold">MSE: {mseManual.toFixed(2)}</div>
            </div>
            {showAutoFit && (
              <div className="p-3 bg-green-50 rounded">
                <div className="text-xs text-gray-600">Ajuste automático</div>
                <div className="text-sm font-semibold">MSE: {mseAuto.toFixed(2)}</div>
                <div className="text-xs text-gray-600 mt-1">R²: {autoRegression.rSquared.toFixed(3)}</div>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowAutoFit(!showAutoFit)}
            className="btn-primary w-full"
          >
            {showAutoFit ? 'Ocultar' : 'Mostrar'} Ajuste Automático (Mínimos Cuadrados)
          </button>

          {showAutoFit && (
            <div className="p-3 bg-green-50 rounded">
              <p className="text-sm text-green-800">
                <strong>Observa:</strong> El ajuste automático (verde) minimiza el MSE.
                Tu recta (roja) probablemente tiene un MSE mayor. Esto es lo que hace el algoritmo
                de mínimos cuadrados: encuentra la recta que minimiza el error.
              </p>
            </div>
          )}
        </div>
      </Card>

      <Card title="Visualización de Residuales">
        <div className="space-y-4">
          <p className="text-gray-700">
            Observa los residuales (errores) de tu ajuste manual.
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={residuals}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="residual"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ fill: '#0ea5e9', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="y"
                  data={[{ x: 0, y: 0 }, { x: Math.max(...xValues), y: 0 }]}
                  stroke="#ef4444"
                  strokeDasharray="5 5"
                  dot={false}
                  label="Cero (sin error)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-sm text-blue-800">
              <strong>Interpretación:</strong> Los puntos por encima de la línea roja (cero) tienen
              residual positivo (el valor real está por encima de la predicción). Los puntos por debajo
              tienen residual negativo. Un buen modelo tiene residuales pequeños y distribuidos
              aleatoriamente alrededor de cero.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Supuestos Básicos">
        <div className="space-y-4">
          <ConceptBox title="Condiciones para Regresión Lineal" type="warning">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Linealidad:</strong> La relación entre x e y debe ser aproximadamente lineal.
                Si no lo es, considera transformaciones (log, sqrt) o modelos no lineales.
              </li>
              <li>
                <strong>Independencia:</strong> Las observaciones deben ser independientes entre sí.
                No debe haber autocorrelación (ej: datos de series temporales).
              </li>
              <li>
                <strong>Homocedasticidad:</strong> La varianza de los residuales debe ser constante
                a lo largo de todos los valores de x. Si no, hay heterocedasticidad.
              </li>
              <li>
                <strong>Outliers:</strong> Los valores extremos pueden distorsionar la recta.
                Identifícalos y decide si eliminarlos o usar métodos robustos.
              </li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Uso en Machine Learning">
        <div className="space-y-4">
          <ConceptBox title="Base de Modelos Supervisados" type="important">
            <p className="text-gray-700">
              La regresión lineal simple es la base de muchos modelos más complejos:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Regresión múltiple:</strong> Extiende a múltiples variables x</li>
              <li><strong>Regresión polinomial:</strong> Usa potencias de x (x², x³)</li>
              <li><strong>Redes neuronales:</strong> Cada neurona es esencialmente una regresión lineal
                seguida de una función de activación</li>
              <li><strong>Regularización:</strong> Ridge y Lasso son extensiones de regresión lineal</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="Baseline" type="tip">
            <p className="text-gray-700">
              La regresión lineal simple sirve como <strong>baseline</strong> (línea base):
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Antes de usar modelos complejos (random forests, redes neuronales), prueba regresión
              lineal. Si un modelo complejo no mejora significativamente sobre la regresión lineal,
              puede que no valga la pena la complejidad adicional.
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Challenge
        title="Ajusta la Recta"
        description={`Logra el menor error posible ajustando la pendiente y el intercepto (Nivel: ${challengeLevel})`}
        onComplete={handleChallengeComplete}
        points={50}
      >
        <div className="space-y-4">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setChallengeLevel('easy')}
              className={`px-3 py-1 rounded ${challengeLevel === 'easy' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
            >
              Fácil
            </button>
            <button
              onClick={() => setChallengeLevel('medium')}
              className={`px-3 py-1 rounded ${challengeLevel === 'medium' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
            >
              Medio
            </button>
            <button
              onClick={() => setChallengeLevel('hard')}
              className={`px-3 py-1 rounded ${challengeLevel === 'hard' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
            >
              Difícil
            </button>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={challengeDataState}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis dataKey="y" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
                <Line
                  dataKey="y"
                  data={[
                    { x: Math.min(...challengeX), y: challengeIntercept + challengeSlope * Math.min(...challengeX) },
                    { x: Math.max(...challengeX), y: challengeIntercept + challengeSlope * Math.max(...challengeX) },
                  ]}
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pendiente: {challengeSlope.toFixed(2)}
              </label>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.1"
                value={challengeSlope}
                onChange={(e) => setChallengeSlope(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Intercepto: {challengeIntercept.toFixed(2)}
              </label>
              <input
                type="range"
                min="-20"
                max="40"
                step="1"
                value={challengeIntercept}
                onChange={(e) => setChallengeIntercept(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded">
            <div className="text-sm space-y-1">
              <div>Tu MSE: <strong>{challengeMSE.toFixed(2)}</strong></div>
              <div>MSE óptimo: <strong>{optimalMSE.toFixed(2)}</strong></div>
              <div className="text-xs text-gray-600">
                Diferencia: {Math.abs(challengeMSE - optimalMSE).toFixed(2)}
              </div>
            </div>
          </div>

          {Math.abs(challengeMSE - optimalMSE) < 0.5 && (
            <div className="text-green-600 font-semibold text-center">
              ¡Excelente ajuste! ✓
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
            <li>El objetivo de la regresión lineal (predecir y usando x)</li>
            <li>Cómo interpretar intercepto y pendiente</li>
            <li>El método de mínimos cuadrados</li>
            <li>Qué son los residuales y cómo interpretarlos</li>
            <li>R² como medida de ajuste</li>
            <li>Supuestos básicos de la regresión lineal</li>
            <li>Uso en ML como baseline y base de modelos complejos</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}


