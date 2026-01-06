import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import { UserProgress, updateModuleProgress, addPoints } from '../utils/gamification';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ModuleAProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleA({ progress, onProgressChange }: ModuleAProps) {
  const [signalNoise, setSignalNoise] = useState(0.5);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (hasInteracted) {
      const newProgress = updateModuleProgress(progress, 'module-a', 50);
      onProgressChange(newProgress);
    }
  }, [hasInteracted]);

  // Generar datos con señal y ruido
  const generateData = (signalRatio: number) => {
    const data = [];
    const n = 50;
    for (let i = 0; i < n; i++) {
      const signal = i * 2; // Patrón lineal
      const noise = (Math.random() - 0.5) * 100 * (1 - signalRatio);
      data.push({ x: i, y: signal + noise });
    }
    return data;
  };

  const data = generateData(signalNoise);

  const handleInteraction = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      const newProgress = addPoints(progress, 10);
      onProgressChange(newProgress);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo A: Fundamentos de Datos y Patrones
        </h1>
        <p className="text-lg text-gray-600">
          Preparando el terreno para estadística aplicada
        </p>
      </div>

      <Card title="¿Qué son los datos?">
        <div className="space-y-4">
          <p className="text-gray-700">
            Antes de aplicar estadística, necesitamos entender la estructura básica de los datos.
          </p>

          <ConceptBox title="Variable" type="info">
            <p>
              Una <strong>variable</strong> es una característica que puede tomar diferentes valores.
              Por ejemplo: edad, altura, precio, temperatura.
            </p>
            <p className="mt-2">
              En Machine Learning, las variables se llaman <strong>features</strong> o características.
            </p>
          </ConceptBox>

          <ConceptBox title="Observación" type="info">
            <p>
              Una <strong>observación</strong> es un registro individual que contiene valores para
              todas las variables. Cada fila en una tabla representa una observación.
            </p>
            <p className="mt-2">
              Ejemplo: Si tenemos variables "edad" y "salario", una observación podría ser:
              edad=30, salario=50000.
            </p>
          </ConceptBox>

          <ConceptBox title="Dataset" type="info">
            <p>
              Un <strong>dataset</strong> es una colección de observaciones. Es nuestra materia prima
              para análisis estadístico y modelado.
            </p>
            <p className="mt-2">
              En ML, dividimos el dataset en: entrenamiento (para aprender) y prueba (para validar).
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Patrón vs Ruido">
        <div className="space-y-4">
          <p className="text-gray-700">
            Los datos reales contienen <strong>señal</strong> (patrones útiles) y <strong>ruido</strong> (variación aleatoria).
            Identificar esta diferencia es crucial para ML.
          </p>

          <ConceptBox title="Señal (Patrón)" type="tip">
            <p>
              La <strong>señal</strong> es la información útil que queremos capturar. Representa relaciones
              reales entre variables que podemos usar para predecir.
            </p>
            <p className="mt-2">
              Ejemplo: La relación entre horas de estudio y calificaciones es una señal.
            </p>
          </ConceptBox>

          <ConceptBox title="Ruido" type="warning">
            <p>
              El <strong>ruido</strong> es variación aleatoria que no aporta información útil. Puede
              venir de errores de medición, factores no controlados, o variabilidad natural.
            </p>
            <p className="mt-2">
              <strong>Peligro en ML:</strong> Si un modelo aprende demasiado ruido, se sobreajusta
              y no generaliza bien a nuevos datos.
            </p>
          </ConceptBox>

          <div className="mt-6">
            <h4 className="font-semibold mb-3">Interactúa: Señal vs Ruido</h4>
            <p className="text-sm text-gray-600 mb-4">
              Ajusta el control para ver cómo cambia la relación entre señal y ruido en los datos.
            </p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Proporción de Señal: {(signalNoise * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={signalNoise}
                onChange={(e) => {
                  setSignalNoise(parseFloat(e.target.value));
                  handleInteraction();
                }}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Más ruido</span>
                <span>Más señal</span>
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" name="Variable X" />
                  <YAxis dataKey="y" name="Variable Y" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter dataKey="y" fill="#0ea5e9" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <p className="text-sm text-gray-700">
                <strong>Observa:</strong> Con más señal, el patrón es más claro. Con más ruido,
                los puntos se dispersan más y el patrón se vuelve menos evidente.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Outliers: Valores Atípicos">
        <div className="space-y-4">
          <p className="text-gray-700">
            Los <strong>outliers</strong> son observaciones que se alejan significativamente del resto
            de los datos. Pueden distorsionar nuestras medidas estadísticas.
          </p>

          <ConceptBox title="¿Por qué importan los outliers?" type="important">
            <p>
              Los outliers pueden:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Distorsionar la <strong>media</strong> (la arrastran hacia ellos)</li>
              <li>Aumentar artificialmente la <strong>varianza</strong></li>
              <li>Hacer que modelos de ML aprendan patrones incorrectos</li>
              <li>Ocultar relaciones reales entre variables</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="¿Qué hacer con outliers?" type="tip">
            <p>
              No siempre debemos eliminarlos. Primero debemos:
            </p>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li><strong>Identificarlos:</strong> Usar visualizaciones (box plots, scatter plots)</li>
              <li><strong>Entenderlos:</strong> ¿Son errores de medición o valores reales?</li>
              <li><strong>Decidir:</strong> Eliminar, transformar, o usar medidas robustas (mediana)</li>
            </ol>
          </ConceptBox>

          <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-800">
              <strong>En ML:</strong> Algunos algoritmos son más sensibles a outliers que otros.
              Los modelos basados en distancia (KNN, clustering) son especialmente vulnerables.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Resumen del Módulo">
        <div className="space-y-2">
          <p className="text-gray-700">
            Has aprendido los conceptos fundamentales:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Variables, observaciones y datasets</li>
            <li>La diferencia entre señal (patrón) y ruido</li>
            <li>Qué son los outliers y por qué importan</li>
          </ul>
          <p className="mt-4 text-gray-600">
            Estos conceptos son la base para entender las medidas estadísticas que veremos a continuación.
          </p>
        </div>
      </Card>
    </div>
  );
}


