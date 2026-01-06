import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import Challenge from '../components/Challenge';
import PythonCodeBlock from '../components/PythonCodeBlock';
import { UserProgress, updateModuleProgress, addPoints, unlockBadge } from '../utils/gamification';
import { mean, median } from '../utils/statistics';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface ModuleBProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleB({ progress, onProgressChange }: ModuleBProps) {
  const [dataset, setDataset] = useState<number[]>([10, 15, 20, 25, 30]);
  const [challengeTarget, setChallengeTarget] = useState(20);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-b', 30);
    onProgressChange(newProgress);
  }, []);

  const currentMean = mean(dataset);
  const currentMedian = median(dataset);

  const handleValueChange = (index: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newDataset = [...dataset];
    newDataset[index] = numValue;
    setDataset(newDataset);
    const newProgress = addPoints(progress, 5);
    onProgressChange(newProgress);
  };

  const handleAddOutlier = () => {
    const maxValue = Math.max(...dataset);
    const outlier = maxValue * 3;
    setDataset([...dataset, outlier]);
    const newProgress = addPoints(progress, 10);
    onProgressChange(newProgress);
  };

  const handleChallengeComplete = (success: boolean) => {
    if (success && !challengeCompleted) {
      setChallengeCompleted(true);
      const newProgress = unlockBadge(progress, 'architect-mean');
      onProgressChange(newProgress);
    }
  };

  const chartData = dataset.map((value, index) => ({
    name: `Valor ${index + 1}`,
    value,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo B: Media
        </h1>
        <p className="text-lg text-gray-600">
          El centro de gravedad de los datos
        </p>
      </div>

      <Card title="Intuición: ¿Qué es la Media?">
        <div className="space-y-4">
          <p className="text-gray-700">
            La <strong>media aritmética</strong> es como el "centro de gravedad" de tus datos.
            Imagina que cada valor es un peso en una balanza: la media es el punto donde todo se equilibra.
          </p>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Analogía:</strong> Si tienes 5 personas con edades 20, 25, 30, 35, 40 años,
              la media es 30 años. No significa que todos tengan 30, sino que si "repartieras"
              la edad total (150 años) equitativamente, cada uno tendría 30.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Definición Formal">
        <div className="space-y-4">
          <ConceptBox title="Fórmula de la Media" type="info">
            <div className="space-y-2">
              <p className="font-mono text-lg bg-gray-100 p-3 rounded">
                x̄ = (x₁ + x₂ + ... + xₙ) / n
              </p>
              <p className="text-sm text-gray-700">
                Donde:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li><strong>x̄</strong> (x barra) = media</li>
                <li><strong>x₁, x₂, ..., xₙ</strong> = valores individuales</li>
                <li><strong>n</strong> = número de observaciones</li>
              </ul>
            </div>
          </ConceptBox>

          <p className="text-gray-700">
            En palabras: <strong>suma todos los valores y divide entre la cantidad de valores</strong>.
          </p>

          <PythonCodeBlock
            title="Cálculo de la Media en Python"
            description="Implementación manual y usando NumPy"
            code={`# Método 1: Cálculo manual
datos = [10, 15, 20, 25, 30]  # Definir una lista de números
media = sum(datos) / len(datos)  # Sumar todos los elementos y dividir por el total
print(f"Media: {media}")  # Imprimir el resultado del cálculo manual

# Método 2: Usando NumPy (recomendado)
import numpy as np  # Importar la librería especializada en cálculo numérico

datos = np.array([10, 15, 20, 25, 30])  # Convertir la lista en un array de NumPy
media = np.mean(datos)  # Usar la función optimizada de NumPy para calcular la media
print(f"Media: {media}")  # Imprimir la media calculada con NumPy

# Método 3: Usando pandas (para DataFrames)
import pandas as pd  # Importar la librería para manipulación de tablas

df = pd.DataFrame({'valores': [10, 15, 20, 25, 30]})  # Crear un DataFrame con una columna
media = df['valores'].mean()  # Calcular la media de la columna 'valores'
print(f"Media: {media}")  # Imprimir la media obtenida mediante pandas`}
          />
        </div>
      </Card>

      <Card title="Interpretación">
        <div className="space-y-4">
          <ConceptBox title="¿Qué significa un valor alto o bajo?" type="tip">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Media alta:</strong> Los valores tienden a ser grandes. Ejemplo: media de
                salarios = $50,000 indica que, en promedio, los salarios son altos.
              </li>
              <li>
                <strong>Media baja:</strong> Los valores tienden a ser pequeños. Ejemplo: media de
                errores = 2 indica que, en promedio, hay pocos errores.
              </li>
              <li>
                <strong>Media cercana a cero:</strong> Los valores están balanceados alrededor de cero.
                Importante en ML para normalización.
              </li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Interacción: Dataset Editable">
        <div className="space-y-4">
          <p className="text-gray-700">
            Modifica los valores del dataset y observa cómo cambia la media en tiempo real.
          </p>

          <div className="grid grid-cols-5 gap-2 mb-4">
            {dataset.map((value, index) => (
              <div key={index} className="flex flex-col">
                <label className="text-xs text-gray-600 mb-1">Valor {index + 1}</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => handleValueChange(index, e.target.value)}
                  className="input-field text-center"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-primary-50 rounded-lg">
              <div className="text-sm text-gray-600">Media</div>
              <div className="text-2xl font-bold text-primary-700">{currentMean.toFixed(2)}</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600">Mediana</div>
              <div className="text-2xl font-bold text-green-700">{currentMedian.toFixed(2)}</div>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0ea5e9" />
                <ReferenceLine y={currentMean} stroke="#ef4444" strokeDasharray="5 5" label="Media" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <button
            onClick={handleAddOutlier}
            className="btn-secondary w-full"
          >
            ➕ Inyectar Outlier (valor extremo)
          </button>

          <div className="p-3 bg-yellow-50 rounded">
            <p className="text-sm text-yellow-800">
              <strong>Observa:</strong> Cuando agregas un outlier, la media se desplaza hacia él,
              pero la mediana se mantiene más estable. Por eso la mediana es más "robusta" a outliers.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Media vs Mediana">
        <div className="space-y-4">
          <ConceptBox title="¿Cuándo usar cada una?" type="warning">
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Usa la media cuando:</strong>
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Los datos no tienen outliers significativos</li>
                <li>Necesitas una medida que use toda la información</li>
                <li>Los datos están normalmente distribuidos</li>
              </ul>

              <p className="mt-3">
                <strong>Usa la mediana cuando:</strong>
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Hay outliers que distorsionan la media</li>
                <li>Quieres una medida "robusta"</li>
                <li>Los datos están sesgados (skewed)</li>
              </ul>
            </div>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Uso en Machine Learning">
        <div className="space-y-4">
          <ConceptBox title="Normalización Centrada" type="important">
            <p className="text-gray-700">
              En ML, frecuentemente <strong>centramos</strong> las variables restando la media:
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              x_centrado = x - x̄
            </p>
            <p className="text-sm text-gray-700">
              Esto hace que la media de la variable centrada sea 0, lo cual ayuda a:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li>Estabilizar el entrenamiento de modelos</li>
              <li>Facilitar la interpretación de coeficientes</li>
              <li>Mejorar la convergencia de algoritmos</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="Baseline y Residuales" type="tip">
            <p className="text-gray-700">
              La media también sirve como <strong>baseline</strong> (línea base) para modelos:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li>Un modelo debe ser mejor que predecir siempre la media</li>
              <li>Los <strong>residuales</strong> (error = valor_real - media) miden cuánto se aleja cada punto de la media</li>
              <li>Si un modelo no mejora sobre la media, no está aprendiendo nada útil</li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Errores Comunes">
        <div className="space-y-4">
          <ConceptBox title="Trampas a Evitar" type="warning">
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Confundir media con mediana:</strong> La media es sensible a outliers,
                la mediana no. En datos sesgados, pueden diferir mucho.
              </li>
              <li>
                <strong>Usar media en datos categóricos:</strong> No tiene sentido calcular
                la media de categorías (ej: "rojo", "azul", "verde").
              </li>
              <li>
                <strong>Ignorar outliers:</strong> Si hay valores extremos, la media puede
                no representar bien el "centro" de los datos.
              </li>
              <li>
                <strong>Media de medias:</strong> No promedies medias de grupos diferentes
                sin considerar el tamaño de cada grupo (usa media ponderada).
              </li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Challenge
        title="Rescata el Promedio"
        description="Ajusta los valores del dataset para alcanzar una media objetivo con el mínimo cambio posible"
        onComplete={handleChallengeComplete}
        points={50}
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Objetivo:</strong> Lograr una media de <strong>{challengeTarget}</strong>
            </p>
            <p className="text-sm text-gray-700">
              Media actual: <strong>{currentMean.toFixed(2)}</strong>
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Diferencia: {Math.abs(currentMean - challengeTarget).toFixed(2)}
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {dataset.map((value, index) => (
              <input
                key={index}
                type="number"
                value={value}
                onChange={(e) => handleValueChange(index, e.target.value)}
                className="input-field text-center"
              />
            ))}
          </div>

          <div className="flex justify-center">
            {Math.abs(currentMean - challengeTarget) < 0.1 ? (
              <div className="text-green-600 font-semibold">¡Objetivo alcanzado! ✓</div>
            ) : (
              <div className="text-gray-600">Ajusta los valores para alcanzar el objetivo</div>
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
            <li>La media como "centro de gravedad" de los datos</li>
            <li>Cómo calcular e interpretar la media</li>
            <li>La diferencia entre media y mediana</li>
            <li>Por qué la media es sensible a outliers</li>
            <li>Cómo se usa la media en ML (normalización, baseline)</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}


