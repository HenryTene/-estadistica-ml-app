import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import Challenge from '../components/Challenge';
import PythonCodeBlock from '../components/PythonCodeBlock';
import { UserProgress, updateModuleProgress, addPoints, unlockBadge } from '../utils/gamification';
import { mean, variance, standardDeviation } from '../utils/statistics';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceArea } from 'recharts';

interface ModuleCProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleC({ progress, onProgressChange }: ModuleCProps) {
  const [dispersion, setDispersion] = useState(1);
  const [dataset1, setDataset1] = useState<number[]>([10, 12, 14, 16, 18]);
  const [dataset2, setDataset2] = useState<number[]>([5, 10, 15, 20, 25]);
  const [challengeTarget, setChallengeTarget] = useState(5);
  const [challengeMean, setChallengeMean] = useState(15);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-c', 30);
    onProgressChange(newProgress);
    setChallengeTarget(Math.floor(Math.random() * 10) + 3);
    setChallengeMean(Math.floor(Math.random() * 20) + 10);
  }, []);

  // Generar datos con dispersión controlada
  const generateData = (baseMean: number, dispersionLevel: number) => {
    const n = 30;
    const data = [];
    for (let i = 0; i < n; i++) {
      const value = baseMean + (Math.random() - 0.5) * dispersionLevel * 10;
      data.push({ x: i, y: value });
    }
    return data;
  };

  const scatterData = generateData(15, dispersion);
  const meanValue = mean(scatterData.map(d => d.y));
  const sdValue = standardDeviation(scatterData.map(d => d.y));

  const mean1 = mean(dataset1);
  const mean2 = mean(dataset2);
  const sd1 = standardDeviation(dataset1);
  const sd2 = standardDeviation(dataset2);

  const handleDispersionChange = (value: number) => {
    setDispersion(value);
    const newProgress = addPoints(progress, 5);
    onProgressChange(newProgress);
  };

  const handleChallengeComplete = (success: boolean) => {
    if (success && !challengeCompleted) {
      setChallengeCompleted(true);
      const newProgress = unlockBadge(progress, 'master-dispersion');
      onProgressChange(newProgress);
    }
  };

  // Calcular puntos dentro de ±1σ
  const pointsWithin1SD = scatterData.filter(d => 
    Math.abs(d.y - meanValue) <= sdValue
  ).length;
  const percentageWithin1SD = (pointsWithin1SD / scatterData.length) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo C: Varianza y Desviación Estándar
        </h1>
        <p className="text-lg text-gray-600">
          Medir qué tan dispersos están los datos
        </p>
      </div>

      <Card title="Intuición: ¿Qué mide la Dispersión?">
        <div className="space-y-4">
          <p className="text-gray-700">
            La <strong>dispersión</strong> mide qué tan "esparcidos" o "concentrados" están los datos
            alrededor de la media. Es como medir qué tan uniforme es un grupo.
          </p>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Analogía:</strong> Imagina dos grupos de estudiantes con la misma calificación
              media (75). En el grupo A, todos tienen entre 73-77. En el grupo B, hay calificaciones
              desde 50 hasta 100. Ambos tienen la misma media, pero el grupo B tiene mayor dispersión.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Varianza">
        <div className="space-y-4">
          <ConceptBox title="Definición y Fórmula" type="info">
            <div className="space-y-2">
              <p className="text-gray-700">
                La <strong>varianza</strong> mide el promedio de las desviaciones al cuadrado respecto a la media.
              </p>
              <p className="font-mono text-lg bg-gray-100 p-3 rounded">
                σ² = Σ(xᵢ - x̄)² / n
              </p>
              <p className="text-sm text-gray-700">
                Donde:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li><strong>σ²</strong> (sigma cuadrado) = varianza</li>
                <li><strong>xᵢ - x̄</strong> = desviación de cada valor respecto a la media</li>
                <li>Elevamos al cuadrado para que todas las desviaciones sean positivas</li>
              </ul>
            </div>
          </ConceptBox>

          <ConceptBox title="Interpretación" type="tip">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Varianza alta:</strong> Los datos están muy dispersos, hay mucha variabilidad.
              </li>
              <li>
                <strong>Varianza baja:</strong> Los datos están concentrados cerca de la media, hay poca variabilidad.
              </li>
              <li>
                <strong>Varianza cero:</strong> Todos los valores son iguales (no hay variación).
              </li>
            </ul>
          </ConceptBox>

          <PythonCodeBlock
            title="Cálculo de Varianza en Python"
            description="Implementación manual y usando NumPy"
            code={`# Método 1: Cálculo manual de varianza
datos = [10, 12, 14, 16, 18]  # Definir lista de datos
media = sum(datos) / len(datos)  # Calcular la media aritmética
varianza = sum((x - media) ** 2 for x in datos) / len(datos)  # Promedio de desviaciones al cuadrado
print(f"Varianza: {varianza}")  # Imprimir resultado manual

# Método 2: Usando NumPy (recomendado)
import numpy as np  # Librería para cálculo numérico

datos = np.array([10, 12, 14, 16, 18])  # Crear array de NumPy
varianza = np.var(datos)  # Calcular varianza poblacional (N)
varianza_muestral = np.var(datos, ddof=1)  # Calcular varianza muestral (N-1)
print(f"Varianza poblacional: {varianza}")  # Mostrar varianza poblacional
print(f"Varianza muestral: {varianza_muestral}")  # Mostrar varianza muestral

# Método 3: Usando pandas
import pandas as pd  # Librería para análisis de datos

df = pd.DataFrame({'valores': [10, 12, 14, 16, 18]})  # Crear DataFrame
varianza = df['valores'].var()  # Calcular varianza muestral por defecto
print(f"Varianza: {varianza}")  # Mostrar resultado de pandas`}
          />
        </div>
      </Card>

      <Card title="Desviación Estándar">
        <div className="space-y-4">
          <ConceptBox title="¿Por qué usar Desviación Estándar?" type="important">
            <p className="text-gray-700">
              La varianza está en <strong>unidades al cuadrado</strong> (ej: dólares², metros²),
              lo cual es difícil de interpretar. La <strong>desviación estándar</strong> es la raíz
              cuadrada de la varianza, y está en las mismas unidades que los datos originales.
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              σ = √σ²
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Ejemplo: Si la varianza de alturas es 25 cm², la desviación estándar es 5 cm,
              que es mucho más interpretable.
            </p>
          </ConceptBox>

          <ConceptBox title="Interpretación de la Desviación Estándar" type="tip">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>SD alta:</strong> Mayor incertidumbre y variabilidad. Los valores están
                más alejados de la media.
              </li>
              <li>
                <strong>SD baja:</strong> Menor incertidumbre. Los valores están más cerca de la media.
              </li>
              <li>
                <strong>Regla empírica (68-95-99.7):</strong> En distribuciones normales:
                <ul className="list-disc list-inside ml-4 mt-1">
                  <li>~68% de datos dentro de ±1σ</li>
                  <li>~95% de datos dentro de ±2σ</li>
                  <li>~99.7% de datos dentro de ±3σ</li>
                </ul>
              </li>
            </ul>
          </ConceptBox>

          <PythonCodeBlock
            title="Cálculo de Desviación Estándar en Python"
            description="La desviación estándar es la raíz cuadrada de la varianza"
            code={`# Método 1: Cálculo manual
import math  # Importar librería para funciones matemáticas como raíz cuadrada

datos = [10, 12, 14, 16, 18]  # Lista de valores
media = sum(datos) / len(datos)  # Calcular promedio central
varianza = sum((x - media) ** 2 for x in datos) / len(datos)  # Calcular dispersión al cuadrado
desviacion_estandar = math.sqrt(varianza)  # Obtener la raíz para volver a unidades originales
print(f"Desviación estándar: {desviacion_estandar:.2f}")  # Imprimir con 2 decimales

# Método 2: Usando NumPy (recomendado)
import numpy as np  # Librería estándar para ciencia de datos

datos = np.array([10, 12, 14, 16, 18])  # Crear estructura de datos eficiente
desviacion_estandar = np.std(datos)  # Calcular desviación estándar poblacional
desv_muestral = np.std(datos, ddof=1)  # Calcular desviación estándar muestral
print(f"SD poblacional: {desviacion_estandar:.2f}")  # Mostrar SD de la población
print(f"SD muestral: {desv_muestral:.2f}")  # Mostrar SD de la muestra

# Método 3: Usando pandas
import pandas as pd  # Librería para manejo de tablas

df = pd.DataFrame({'valores': [10, 12, 14, 16, 18]})  # Crear tabla de datos
desviacion_estandar = df['valores'].std()  # pandas calcula la muestral por defecto
print(f"Desviación estándar: {desviacion_estandar:.2f}")  # Mostrar resultado final

# Calcular ambos juntos
print(f"Media: {np.mean(datos):.2f}")  # Mostrar media redondeada
print(f"Varianza: {np.var(datos):.2f}")  # Mostrar varianza redondeada
print(f"Desviación estándar: {np.std(datos):.2f}")  # Mostrar SD redondeada`}
          />
        </div>
      </Card>

      <Card title="Dispersión vs Error">
        <div className="space-y-4">
          <ConceptBox title="Conceptos Relacionados pero Diferentes" type="warning">
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Dispersión:</strong> Variabilidad natural en los datos. No es un "error",
                es parte de la realidad que estamos midiendo.
              </p>
              <p>
                <strong>Error:</strong> Diferencia entre el valor real y el valor predicho por un modelo.
                Es algo que queremos minimizar.
              </p>
              <p className="mt-2 text-sm">
                <strong>En ML:</strong> Un modelo puede tener baja dispersión en sus predicciones
                pero alto error si está sesgado sistemáticamente.
              </p>
            </div>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Interacción: Comparar Datasets">
        <div className="space-y-4">
          <p className="text-gray-700">
            Compara dos datasets con la misma media pero diferente dispersión.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold mb-2">Dataset 1</h4>
              <div className="text-sm space-y-1">
                <div>Media: <strong>{mean1.toFixed(2)}</strong></div>
                <div>SD: <strong>{sd1.toFixed(2)}</strong></div>
                <div>Varianza: <strong>{variance(dataset1).toFixed(2)}</strong></div>
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold mb-2">Dataset 2</h4>
              <div className="text-sm space-y-1">
                <div>Media: <strong>{mean2.toFixed(2)}</strong></div>
                <div>SD: <strong>{sd2.toFixed(2)}</strong></div>
                <div>Varianza: <strong>{variance(dataset2).toFixed(2)}</strong></div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-700">
              <strong>Observa:</strong> Ambos datasets tienen medias similares, pero el Dataset 2
              tiene mayor dispersión (mayor SD y varianza). Esto significa que sus valores están
              más esparcidos.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Interacción: Control de Dispersión">
        <div className="space-y-4">
          <p className="text-gray-700">
            Ajusta el nivel de dispersión y observa cómo cambian la varianza y desviación estándar.
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nivel de Dispersión: {dispersion.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={dispersion}
              onChange={(e) => handleDispersionChange(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="p-3 bg-primary-50 rounded">
              <div className="text-xs text-gray-600">Media</div>
              <div className="text-xl font-bold text-primary-700">{meanValue.toFixed(2)}</div>
            </div>
            <div className="p-3 bg-green-50 rounded">
              <div className="text-xs text-gray-600">Desv. Estándar</div>
              <div className="text-xl font-bold text-green-700">{sdValue.toFixed(2)}</div>
            </div>
            <div className="p-3 bg-purple-50 rounded">
              <div className="text-xs text-gray-600">Varianza</div>
              <div className="text-xl font-bold text-purple-700">{variance(scatterData.map(d => d.y)).toFixed(2)}</div>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={scatterData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" />
                <YAxis />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
                <ReferenceLine y={meanValue} stroke="#ef4444" strokeDasharray="5 5" label="Media" />
                <ReferenceArea
                  y1={meanValue - sdValue}
                  y2={meanValue + sdValue}
                  fill="#0ea5e9"
                  fillOpacity={0.2}
                  label="±1σ"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-sm text-blue-800">
              <strong>Banda ±1σ:</strong> {pointsWithin1SD} de {scatterData.length} puntos
              ({percentageWithin1SD.toFixed(1)}%) están dentro de una desviación estándar de la media.
            </p>
            <p className="text-xs text-blue-700 mt-1">
              En una distribución normal, esperaríamos ~68% de los puntos en esta banda.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Uso en Machine Learning">
        <div className="space-y-4">
          <ConceptBox title="Estandarización (Z-score)" type="important">
            <p className="text-gray-700">
              En ML, frecuentemente <strong>estandarizamos</strong> las variables usando la media y
              desviación estándar:
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              z = (x - x̄) / σ
            </p>
            <p className="text-sm text-gray-700">
              Esto transforma los datos para que tengan media 0 y desviación estándar 1. Beneficios:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li>Variables en diferentes escalas se vuelven comparables</li>
              <li>Mejora la convergencia de algoritmos de optimización</li>
              <li>Facilita la interpretación de coeficientes</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="Modelos Basados en Distancia" type="tip">
            <p className="text-gray-700">
              Algoritmos como KNN, clustering, y SVM son sensibles a la escala de las variables.
              Si una variable tiene SD=1000 y otra SD=0.1, la primera dominará las distancias.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Solución:</strong> Estandarizar todas las variables antes de entrenar.
            </p>
          </ConceptBox>

          <ConceptBox title="Estabilidad de Predicción" type="tip">
            <p className="text-gray-700">
              Una desviación estándar alta en los datos de entrada puede indicar:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li>Mayor incertidumbre en las predicciones</li>
              <li>Necesidad de más datos para entrenar modelos robustos</li>
              <li>Posible necesidad de transformaciones (log, sqrt) para estabilizar la varianza</li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Challenge
        title="Domina la Dispersión"
        description={`Logra una desviación estándar de ${challengeTarget.toFixed(1)} sin cambiar la media de ${challengeMean.toFixed(1)}`}
        onComplete={handleChallengeComplete}
        points={50}
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Objetivos:</strong>
            </p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>Media: <strong>{challengeMean.toFixed(1)}</strong> (actual: {mean(dataset1).toFixed(1)})</li>
              <li>Desviación Estándar: <strong>{challengeTarget.toFixed(1)}</strong> (actual: {sd1.toFixed(1)})</li>
            </ul>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {dataset1.map((value, index) => (
              <input
                key={index}
                type="number"
                value={value}
                onChange={(e) => {
                  const newVal = parseFloat(e.target.value) || 0;
                  const newDataset = [...dataset1];
                  newDataset[index] = newVal;
                  setDataset1(newDataset);
                }}
                className="input-field text-center"
              />
            ))}
          </div>

          <div className="flex justify-center">
            {Math.abs(mean(dataset1) - challengeMean) < 0.5 && 
             Math.abs(sd1 - challengeTarget) < 0.5 ? (
              <div className="text-green-600 font-semibold">¡Objetivos alcanzados! ✓</div>
            ) : (
              <div className="text-gray-600">Ajusta los valores para alcanzar ambos objetivos</div>
            )}
          </div>
        </div>
      </Challenge>

      <Card title="Resumen del Módulo">
        <div className="space-y-2">
          <p className="text-gray-700">
            Has aprendido:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Varianza y desviación estándar como medidas de dispersión</li>
            <li>Por qué la SD es más interpretable que la varianza</li>
            <li>Cómo interpretar valores altos y bajos de dispersión</li>
            <li>La diferencia entre dispersión y error</li>
            <li>Cómo se usa en ML (estandarización, modelos basados en distancia)</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}


