import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import ConceptBox from "../components/ConceptBox";
import PythonCodeBlock from "../components/PythonCodeBlock";
import {
  UserProgress,
  updateModuleProgress,
  addPoints,
} from "../utils/gamification";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ModuleAProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleA({ progress, onProgressChange }: ModuleAProps) {
  const [signalNoise, setSignalNoise] = useState(0.5);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (hasInteracted) {
      const newProgress = updateModuleProgress(progress, "module-a", 50);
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

  const moduleProgress = progress.moduleProgress["module-a"] || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Fundamentos de Datos y Patrones
        </h1>
        <p className="text-base text-gray-600 mb-4">
          Variables, observaciones, patrones vs ruido y outliers
        </p>
        {moduleProgress > 0 && (
          <div className="mt-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden max-w-md">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${moduleProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <Card title="Intuición ¿Qué es un dato?">
        <div className="space-y-4">
          <p className="text-gray-700">
            Imagina que eres un detective. Cada <strong>observación</strong> es
            un caso, cada <strong>variable</strong> es una pista, y el{" "}
            <strong>dataset</strong> es tu archivo completo de casos.
          </p>
          <div className="mt-4">
            <button onClick={handleInteraction} className="btn-primary">
              Entendido ✓
            </button>
          </div>
        </div>
      </Card>

      <Card title="Definición Vocabulario esencial">
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="font-semibold text-gray-800 mb-1">Variable</p>
            <p className="text-gray-700 text-sm">
              Característica medible que puede tomar diferentes valores (ej:
              precio, edad)
            </p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="font-semibold text-gray-800 mb-1">Observación</p>
            <p className="text-gray-700 text-sm">
              Un registro o fila de datos (ej: un cliente, una venta)
            </p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="font-semibold text-gray-800 mb-1">Dataset</p>
            <p className="text-gray-700 text-sm">
              Colección organizada de observaciones con sus variables
            </p>
          </div>

          <PythonCodeBlock
            title="Trabajar con Datos en Python"
            description="Cargar y explorar datasets básicos"
            code={`# Cargar datos desde un archivo CSV
import pandas as pd  # Importar la librería pandas para manejo de datos

# Leer un archivo CSV
df = pd.read_csv('datos.csv')  # Cargar el archivo 'datos.csv' en un DataFrame
print(df.head())  # Mostrar las primeras 5 filas del dataset
print(df.info())  # Mostrar información técnica (tipos, nulos, memoria)

# Acceder a variables (columnas)
precios = df['precio']  # Extraer la columna 'precio' como una Serie
edades = df['edad']     # Extraer la columna 'edad' como una Serie

# Acceder a observaciones (filas)
primera_observacion = df.iloc[0]  # Obtener la primera fila usando su índice posicional
print(f"Primera observación: {primera_observacion}")  # Imprimir los datos de la primera fila

# Crear un dataset simple
datos = {  # Definir un diccionario con los datos
    'nombre': ['Ana', 'Luis', 'María'],  # Columna de nombres
    'edad': [25, 30, 28],  # Columna de edades
    'salario': [50000, 60000, 55000]  # Columna de salarios
}
df = pd.DataFrame(datos)  # Convertir el diccionario en un DataFrame de pandas
print(df)  # Mostrar el DataFrame resultante en pantalla

# Información básica del dataset
print(f"Número de observaciones: {len(df)}")  # Contar y mostrar cuántas filas tiene el dataset
print(f"Variables: {df.columns.tolist()}")  # Listar y mostrar los nombres de las columnas
print(f"Tipos de datos: {df.dtypes}")  # Mostrar el tipo de dato de cada columna (int, float, object)`}
          />
        </div>
      </Card>

      <Card title="Intuición Patrón vs Ruido">
        <div className="space-y-4">
          <p className="text-gray-700 mb-4">
            Cualquier dataset tiene dos componentes:
          </p>
          <div className="border-l-4 border-green-500 pl-4 py-2 mb-3">
            <p className="font-semibold text-gray-800 mb-1">Patrón (Señal)</p>
            <p className="text-gray-700 text-sm">
              La tendencia real subyacente. Por ejemplo, 'a más publicidad, más
              ventas'.
            </p>
          </div>
          <div className="border-l-4 border-yellow-500 pl-4 py-2 mb-3">
            <p className="font-semibold text-gray-800 mb-1">Ruido</p>
            <p className="text-gray-700 text-sm">
              Variación aleatoria que no representa la tendencia real. El
              cliente que compró mucho solo porque era su cumpleaños.
            </p>
          </div>
          <p className="text-gray-700 font-medium mt-4">
            El objetivo del ML: Encontrar el patrón (señal) y separarlo del
            ruido.
          </p>

          <div className="mt-6">
            <h4 className="font-semibold mb-3">Interactúa: Señal vs Ruido</h4>
            <p className="text-sm text-gray-600 mb-4">
              Ajusta el control para ver cómo cambia la relación entre señal y
              ruido en los datos.
            </p>

            <div className="mb-4">
              <label
                htmlFor="signal-noise-slider"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Proporción de Señal: {(signalNoise * 100).toFixed(0)}%
              </label>
              <input
                id="signal-noise-slider"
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
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter dataKey="y" fill="#0ea5e9" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <p className="text-sm text-gray-700">
                <strong>Observa:</strong> Con más señal, el patrón es más claro.
                Con más ruido, los puntos se dispersan más y el patrón se vuelve
                menos evidente.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Outliers: Valores Atípicos">
        <div className="space-y-4">
          <p className="text-gray-700">
            Los <strong>outliers</strong> son observaciones que se alejan
            significativamente del resto de los datos. Pueden distorsionar
            nuestras medidas estadísticas.
          </p>

          <ConceptBox title="¿Por qué importan los outliers?" type="important">
            <p>Los outliers pueden:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Distorsionar la <strong>media</strong> (la arrastran hacia
                ellos)
              </li>
              <li>
                Aumentar artificialmente la <strong>varianza</strong>
              </li>
              <li>Hacer que modelos de ML aprendan patrones incorrectos</li>
              <li>Ocultar relaciones reales entre variables</li>
            </ul>
          </ConceptBox>

          <ConceptBox title="¿Qué hacer con outliers?" type="tip">
            <p>No siempre debemos eliminarlos. Primero debemos:</p>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li>
                <strong>Identificarlos:</strong> Usar visualizaciones (box
                plots, scatter plots)
              </li>
              <li>
                <strong>Entenderlos:</strong> ¿Son errores de medición o valores
                reales?
              </li>
              <li>
                <strong>Decidir:</strong> Eliminar, transformar, o usar medidas
                robustas (mediana)
              </li>
            </ol>
          </ConceptBox>

          <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-800">
              <strong>En ML:</strong> Algunos algoritmos son más sensibles a
              outliers que otros. Los modelos basados en distancia (KNN,
              clustering) son especialmente vulnerables.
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
            Estos conceptos son la base para entender las medidas estadísticas
            que veremos a continuación.
          </p>
        </div>
      </Card>
    </div>
  );
}
