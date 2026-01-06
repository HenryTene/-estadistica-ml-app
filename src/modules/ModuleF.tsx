import React, { useState, useEffect } from 'react';
import PythonCodeBlock from '../components/PythonCodeBlock';
import Card from '../components/Card';
import ConceptBox from '../components/ConceptBox';
import Challenge from '../components/Challenge';
import { UserProgress, updateModuleProgress, addPoints, unlockBadge } from '../utils/gamification';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ModuleFProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleF({ progress, onProgressChange }: ModuleFProps) {
  const [coinFlips, setCoinFlips] = useState<number[]>([]);
  const [threshold, setThreshold] = useState(0.5);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [challengeThreshold, setChallengeThreshold] = useState(0.5);

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-f', 30);
    onProgressChange(newProgress);
  }, []);

  const handleFlipCoin = () => {
    const result = Math.random() < 0.5 ? 0 : 1; // 0 = cara, 1 = sello
    setCoinFlips([...coinFlips, result]);
    const newProgress = addPoints(progress, 2);
    onProgressChange(newProgress);
  };

  const headsCount = coinFlips.filter(f => f === 0).length;
  const tailsCount = coinFlips.filter(f => f === 1).length;
  const totalFlips = coinFlips.length;
  const observedProbHeads = totalFlips > 0 ? headsCount / totalFlips : 0;
  const observedProbTails = totalFlips > 0 ? tailsCount / totalFlips : 0;

  // Simulación de clasificación con umbral
  const generateClassificationData = (threshold: number) => {
    const n = 100;
    const data = [];
    let truePositives = 0;
    let falsePositives = 0;
    let trueNegatives = 0;
    let falseNegatives = 0;

    for (let i = 0; i < n; i++) {
      const actualPositive = Math.random() < 0.3; // 30% son realmente positivos
      const predictedProb = actualPositive
        ? 0.4 + Math.random() * 0.5 // Probabilidad alta si es positivo
        : Math.random() * 0.4; // Probabilidad baja si es negativo
      const predictedPositive = predictedProb >= threshold;

      if (actualPositive && predictedPositive) truePositives++;
      else if (!actualPositive && predictedPositive) falsePositives++;
      else if (!actualPositive && !predictedPositive) trueNegatives++;
      else if (actualPositive && !predictedPositive) falseNegatives++;
    }

    return {
      truePositives,
      falsePositives,
      trueNegatives,
      falseNegatives,
      precision: truePositives / (truePositives + falsePositives) || 0,
      recall: truePositives / (truePositives + falseNegatives) || 0,
    };
  };

  const classificationData = generateClassificationData(threshold);

  const handleChallengeComplete = (success: boolean) => {
    if (success && !challengeCompleted) {
      setChallengeCompleted(true);
      const newProgress = unlockBadge(progress, 'strategist-threshold');
      onProgressChange(newProgress);
    }
  };

  // Calcular costo para el desafío
  const calculateCost = (t: number) => {
    const data = generateClassificationData(t);
    // Costo: falsos positivos cuestan 2, falsos negativos cuestan 5
    return data.falsePositives * 2 + data.falseNegatives * 5;
  };

  const currentCost = calculateCost(challengeThreshold);
  const optimalThreshold = Array.from({ length: 100 }, (_, i) => i / 100)
    .reduce((best, t) => calculateCost(t) < calculateCost(best) ? t : best, 0.5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo F: Probabilidad Básica
        </h1>
        <p className="text-lg text-gray-600">
          Incertidumbre y decisiones
        </p>
      </div>

      <Card title="Intuición: ¿Qué es la Probabilidad?">
        <div className="space-y-4">
          <p className="text-gray-700">
            La <strong>probabilidad</strong> es una medida de incertidumbre. Nos dice qué tan probable
            es que ocurra un evento, expresado como un número entre 0 y 1.
          </p>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Escala de probabilidad:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-blue-800 mt-2 space-y-1">
              <li><strong>0:</strong> Imposible (nunca ocurrirá)</li>
              <li><strong>0.5:</strong> Equiprobable (tan probable que sí como que no)</li>
              <li><strong>1:</strong> Seguro (siempre ocurrirá)</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card title="Conceptos Fundamentales">
        <div className="space-y-4">
          <ConceptBox title="Evento" type="info">
            <p className="text-gray-700">
              Un <strong>evento</strong> es un resultado o conjunto de resultados de un experimento.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Ejemplos: "Obtener cara al lanzar una moneda", "Que llueva mañana", "Que un cliente
              abandone el servicio".
            </p>
          </ConceptBox>

          <ConceptBox title="Espacio Muestral" type="info">
            <p className="text-gray-700">
              El <strong>espacio muestral</strong> es el conjunto de todos los resultados posibles
              de un experimento.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Ejemplo: Al lanzar un dado, el espacio muestral es {'{1, 2, 3, 4, 5, 6}'}.
            </p>
          </ConceptBox>

          <ConceptBox title="Probabilidad de un Evento" type="tip">
            <p className="text-gray-700">
              La probabilidad de un evento A se calcula como:
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              P(A) = Número de resultados favorables / Número total de resultados posibles
            </p>
            <p className="text-sm text-gray-700">
              Ejemplo: P(cara) = 1/2 = 0.5 (una cara de dos resultados posibles)
            </p>
          </ConceptBox>

          <PythonCodeBlock
            title="Cálculos de Probabilidad en Python"
            description="Simulación de eventos y cálculos probabilísticos"
            code={`# Simulación de lanzamiento de moneda
import random  # Importar librería para generar aleatoriedad

def lanzar_moneda():  # Definir función para simular un lanzamiento
    return random.choice(['cara', 'sello'])  # Elegir aleatoriamente entre dos opciones

# Simular 1000 lanzamientos
resultados = [lanzar_moneda() for _ in range(1000)]  # Ejecutar la función mil veces
probabilidad_cara = resultados.count('cara') / len(resultados)  # Calcular frecuencia relativa
print(f"Probabilidad observada de cara: {probabilidad_cara:.3f}")  # Mostrar resultado empírico

# Probabilidad teórica
probabilidad_teorica = 0.5  # Valor esperado ideal para una moneda justa
print(f"Probabilidad teórica: {probabilidad_teorica}")  # Mostrar valor de referencia

# Probabilidad conjunta (eventos independientes)
prob_cara = 0.5  # Probabilidad de cara en un tiro
prob_sello = 0.5  # Probabilidad de sello en un tiro
prob_dos_caras = prob_cara * prob_cara  # Multiplicar probabilidades individuales
print(f"P(cara y cara): {prob_dos_caras}")  # Resultado: 0.25 (1/4)

# Probabilidad condicional
# Ejemplo: P(lluvia | nublado)
prob_nublado = 0.3  # Probabilidad general de que esté nublado
prob_lluvia_y_nublado = 0.2  # Probabilidad de que ambos ocurran simultáneamente
prob_lluvia_dado_nublado = prob_lluvia_y_nublado / prob_nublado  # Aplicar fórmula de Bayes simplificada
print(f"P(lluvia | nublado): {prob_lluvia_dado_nublado:.3f}")  # Probabilidad ajustada a la condición

# Usando NumPy para distribuciones
import numpy as np  # Importar librería para manejo de datos numéricos masivos

# Distribución binomial (n lanzamientos, probabilidad p)
n_lanzamientos = 10  # Número de ensayos por experimento
prob_exito = 0.5  # Probabilidad de éxito en cada ensayo
exitos = np.random.binomial(n_lanzamientos, prob_exito, 1000)  # Simular 1000 experimentos binominales
prob_5_caras = np.mean(exitos == 5)  # Calcular qué porcentaje de veces salieron exactamente 5 éxitos
print(f"Probabilidad de 5 caras en 10 lanzamientos: {prob_5_caras:.3f}")  # Mostrar probabilidad estimada`}
          />
        </div>
      </Card>

      <Card title="Probabilidad Conjunta">
        <div className="space-y-4">
          <ConceptBox title="Eventos Independientes" type="info">
            <p className="text-gray-700">
              La <strong>probabilidad conjunta</strong> P(A y B) es la probabilidad de que ocurran
              ambos eventos A y B.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              Si los eventos son <strong>independientes</strong> (uno no afecta al otro):
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              P(A y B) = P(A) × P(B)
            </p>
            <p className="text-sm text-gray-700">
              Ejemplo: P(cara y cara) = 0.5 × 0.5 = 0.25 (al lanzar dos monedas)
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Probabilidad Condicional">
        <div className="space-y-4">
          <ConceptBox title="A Dado B" type="important">
            <p className="text-gray-700">
              La <strong>probabilidad condicional</strong> P(A|B) es la probabilidad de que ocurra A
              <strong> dado que</strong> ya ocurrió B.
            </p>
            <p className="font-mono bg-gray-100 p-3 rounded my-2">
              P(A|B) = P(A y B) / P(B)
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Ejemplo práctico:</strong> Si sabemos que un cliente tiene más de 10 años
              de antigüedad, ¿cuál es la probabilidad de que abandone? Esto es P(abandono | antigüedad &gt; 10).
            </p>
          </ConceptBox>

          <div className="p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>En ML:</strong> Los modelos probabilísticos (como Naive Bayes) usan probabilidad
              condicional para hacer predicciones. Por ejemplo: P(clase | features).
            </p>
          </div>
        </div>
      </Card>

      <Card title="Interacción: Simulador de Moneda">
        <div className="space-y-4">
          <p className="text-gray-700">
            Lanza una moneda virtual y observa cómo las frecuencias observadas se acercan a la
            probabilidad esperada (0.5) a medida que aumentas el número de lanzamientos.
          </p>

          <button onClick={handleFlipCoin} className="btn-primary w-full mb-4">
            🪙 Lanzar Moneda
          </button>

          {totalFlips > 0 && (
            <>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm text-gray-600">Cara (0)</div>
                  <div className="text-2xl font-bold text-blue-700">{headsCount}</div>
                  <div className="text-xs text-gray-600">
                    Probabilidad observada: {(observedProbHeads * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-sm text-gray-600">Sello (1)</div>
                  <div className="text-2xl font-bold text-green-700">{tailsCount}</div>
                  <div className="text-xs text-gray-600">
                    Probabilidad observada: {(observedProbTails * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Cara', count: headsCount, expected: totalFlips * 0.5 },
                    { name: 'Sello', count: tailsCount, expected: totalFlips * 0.5 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0ea5e9" name="Observado" />
                    <Bar dataKey="expected" fill="#94a3b8" name="Esperado" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Ley de los Grandes Números:</strong> A medida que aumentas el número de
                  lanzamientos, la probabilidad observada se acerca a la probabilidad teórica (50%).
                  Con {totalFlips} lanzamientos, observaste {(observedProbHeads * 100).toFixed(1)}% de caras.
                </p>
              </div>

              <button
                onClick={() => setCoinFlips([])}
                className="btn-secondary w-full mt-2"
              >
                Reiniciar
              </button>
            </>
          )}
        </div>
      </Card>

      <Card title="Umbrales de Decisión">
        <div className="space-y-4">
          <ConceptBox title="Clasificación con Probabilidad" type="important">
            <p className="text-gray-700">
              En ML, muchos modelos producen <strong>probabilidades</strong> (ej: probabilidad de
              que un email sea spam = 0.85). Para clasificar, necesitamos un <strong>umbral</strong>:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li>Si P(clase) &gt; umbral → Clasificar como positiva</li>
              <li>Si P(clase) ≤ umbral → Clasificar como negativa</li>
            </ul>
            <p className="text-sm text-gray-700 mt-2">
              El umbral por defecto suele ser 0.5, pero puede ajustarse según el contexto.
            </p>
          </ConceptBox>

          <ConceptBox title="Trade-offs" type="warning">
            <p className="text-gray-700">
              Cambiar el umbral afecta el balance entre:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Falsos positivos:</strong> Clasificar como positivo cuando es negativo</li>
              <li><strong>Falsos negativos:</strong> Clasificar como negativo cuando es positivo</li>
            </ul>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Umbral bajo:</strong> Más falsos positivos, menos falsos negativos<br />
              <strong>Umbral alto:</strong> Menos falsos positivos, más falsos negativos
            </p>
          </ConceptBox>
        </div>
      </Card>

      <Card title="Interacción: Umbral de Decisión">
        <div className="space-y-4">
          <p className="text-gray-700">
            Ajusta el umbral de decisión y observa cómo cambian los falsos positivos y falsos negativos.
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Umbral: {threshold.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={threshold}
              onChange={(e) => {
                setThreshold(parseFloat(e.target.value));
                const newProgress = addPoints(progress, 2);
                onProgressChange(newProgress);
              }}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600">Verdaderos Positivos</div>
              <div className="text-2xl font-bold text-green-700">{classificationData.truePositives}</div>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600">Falsos Positivos</div>
              <div className="text-2xl font-bold text-red-700">{classificationData.falsePositives}</div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600">Verdaderos Negativos</div>
              <div className="text-2xl font-bold text-blue-700">{classificationData.trueNegatives}</div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="text-sm text-gray-600">Falsos Negativos</div>
              <div className="text-2xl font-bold text-yellow-700">{classificationData.falseNegatives}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Precisión</div>
              <div className="text-lg font-semibold">{(classificationData.precision * 100).toFixed(1)}%</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">Recall (Sensibilidad)</div>
              <div className="text-lg font-semibold">{(classificationData.recall * 100).toFixed(1)}%</div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 rounded mt-4">
            <p className="text-sm text-blue-800">
              <strong>Observa:</strong> Con umbral bajo, capturas más casos positivos (alto recall)
              pero cometes más falsos positivos (baja precisión). Con umbral alto, reduces falsos
              positivos (alta precisión) pero puedes perder casos positivos (bajo recall).
            </p>
          </div>
        </div>
      </Card>

      <Card title="Uso en Machine Learning">
        <div className="space-y-4">
          <ConceptBox title="Interpretación de Salidas Probabilísticas" type="important">
            <p className="text-gray-700">
              Muchos modelos de ML producen probabilidades:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Regresión logística:</strong> P(clase | features)</li>
              <li><strong>Random Forest:</strong> Proporción de árboles que votan por cada clase</li>
              <li><strong>Redes neuronales:</strong> Salida de softmax (probabilidades normalizadas)</li>
            </ul>
            <p className="text-sm text-gray-700 mt-2">
              Estas probabilidades nos dan más información que una clasificación binaria: nos dicen
              qué tan seguros estamos de la predicción.
            </p>
          </ConceptBox>

          <ConceptBox title="Ajuste de Umbral según Contexto" type="tip">
            <p className="text-gray-700">
              El umbral óptimo depende del costo de cada tipo de error:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 text-sm text-gray-700 space-y-1">
              <li><strong>Detección de fraude:</strong> Falsos negativos son muy costosos → umbral bajo</li>
              <li><strong>Spam:</strong> Falsos positivos molestan al usuario → umbral alto</li>
              <li><strong>Diagnóstico médico:</strong> Falsos negativos pueden ser críticos → umbral bajo</li>
            </ul>
          </ConceptBox>
        </div>
      </Card>

      <Challenge
        title="Decide con Incertidumbre"
        description="Elige el umbral que minimice el costo total (falsos positivos cuestan 2, falsos negativos cuestan 5)"
        onComplete={handleChallengeComplete}
        points={50}
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-700 mb-2">
              <strong>Objetivo:</strong> Minimizar el costo total
            </p>
            <p className="text-xs text-gray-600">
              Costo = (Falsos Positivos × 2) + (Falsos Negativos × 5)
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Umbral: {challengeThreshold.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={challengeThreshold}
              onChange={(e) => setChallengeThreshold(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="p-4 bg-red-50 rounded">
            <div className="text-sm text-gray-700 mb-2">
              <strong>Costo actual:</strong> {currentCost.toFixed(0)}
            </div>
            <div className="text-xs text-gray-600">
              Costo óptimo: {calculateCost(optimalThreshold).toFixed(0)} (umbral: {optimalThreshold.toFixed(2)})
            </div>
          </div>

          {Math.abs(currentCost - calculateCost(optimalThreshold)) < 2 && (
            <div className="text-green-600 font-semibold text-center">
              ¡Umbral óptimo encontrado! ✓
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
            <li>Probabilidad como medida de incertidumbre (0-1)</li>
            <li>Eventos, espacio muestral y probabilidad básica</li>
            <li>Probabilidad conjunta e independencia</li>
            <li>Probabilidad condicional (A dado B)</li>
            <li>Umbrales de decisión y trade-offs</li>
            <li>Cómo interpretar salidas probabilísticas en ML</li>
            <li>Ajuste de umbral según costo de errores</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}


