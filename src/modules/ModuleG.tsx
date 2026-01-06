import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { UserProgress, updateModuleProgress, completeModule } from '../utils/gamification';
import { mean, standardDeviation, correlation, linearRegression, predict } from '../utils/statistics';
import { salesDataset } from '../utils/datasets';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from 'recharts';
import jsPDF from 'jspdf';

interface ModuleGProps {
  progress: UserProgress;
  onProgressChange: (progress: UserProgress) => void;
}

export default function ModuleG({ progress, onProgressChange }: ModuleGProps) {
  const [selectedVariable, setSelectedVariable] = useState<'advertising' | 'sales'>('advertising');
  const [decisions, setDecisions] = useState<string[]>([]);

  useEffect(() => {
    const newProgress = updateModuleProgress(progress, 'module-g', 20);
    onProgressChange(newProgress);
  }, []);

  const xValues = salesDataset.data.map(d => d.x);
  const yValues = salesDataset.data.map(d => d.y);

  const meanX = mean(xValues);
  const meanY = mean(yValues);
  const sdX = standardDeviation(xValues);
  const sdY = standardDeviation(yValues);
  const corr = correlation(xValues, yValues);
  const regression = linearRegression(xValues, yValues);

  const handleComplete = () => {
    const newProgress = completeModule(progress, 'module-g');
    onProgressChange(newProgress);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Resumen del Análisis: Ventas vs Publicidad', 20, 20);
    
    doc.setFontSize(12);
    let y = 40;
    doc.text('Decisiones Tomadas:', 20, y);
    y += 10;
    decisions.forEach((decision, i) => {
      doc.setFontSize(10);
      doc.text(`${i + 1}. ${decision}`, 20, y);
      y += 7;
    });

    doc.setFontSize(12);
    y += 10;
    doc.text('Métricas Calculadas:', 20, y);
    y += 10;
    doc.setFontSize(10);
    doc.text(`Media de Publicidad: ${meanX.toFixed(2)}`, 20, y);
    y += 7;
    doc.text(`Desv. Estándar Publicidad: ${sdX.toFixed(2)}`, 20, y);
    y += 7;
    doc.text(`Media de Ventas: ${meanY.toFixed(2)}`, 20, y);
    y += 7;
    doc.text(`Desv. Estándar Ventas: ${sdY.toFixed(2)}`, 20, y);
    y += 7;
    doc.text(`Correlación: ${corr.toFixed(3)}`, 20, y);
    y += 7;
    doc.text(`R² del modelo: ${regression.rSquared.toFixed(3)}`, 20, y);

    doc.save('analisis-ventas-publicidad.pdf');
  };

  const handleCopyToClipboard = () => {
    const summary = `
RESUMEN DEL ANÁLISIS: VENTAS VS PUBLICIDAD

MÉTRICAS CALCULADAS:
- Media de Publicidad: ${meanX.toFixed(2)}
- Desviación Estándar Publicidad: ${sdX.toFixed(2)}
- Media de Ventas: ${meanY.toFixed(2)}
- Desviación Estándar Ventas: ${sdY.toFixed(2)}
- Correlación: ${corr.toFixed(3)}
- R² del modelo: ${regression.rSquared.toFixed(3)}

DECISIONES TOMADAS:
${decisions.map((d, i) => `${i + 1}. ${d}`).join('\n')}
    `.trim();
    
    navigator.clipboard.writeText(summary);
    alert('Resumen copiado al portapapeles');
  };

  const lineData = [
    { x: Math.min(...xValues), y: predict(regression, Math.min(...xValues)) },
    { x: Math.max(...xValues), y: predict(regression, Math.max(...xValues)) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Módulo G: Caso Integrador
        </h1>
        <p className="text-lg text-gray-600">
          Aplicación práctica completa
        </p>
      </div>

      <Card title="Caso de Estudio: Ventas vs Publicidad">
        <div className="space-y-4">
          <p className="text-gray-700">
            Eres analista de datos en una empresa. Tienes datos sobre el gasto en publicidad
            y las ventas mensuales. Tu tarea es analizar estos datos y tomar decisiones basadas
            en estadística.
          </p>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Dataset:</strong> {salesDataset.name}<br />
              <strong>Descripción:</strong> {salesDataset.description}<br />
              <strong>Variables:</strong> {salesDataset.metadata.variables.join(', ')}
            </p>
          </div>
        </div>
      </Card>

      <Card title="Paso 1: Análisis Descriptivo">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Media y Desviación Estándar</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-primary-50 rounded-lg">
              <h4 className="font-semibold mb-2">Gasto en Publicidad</h4>
              <div className="space-y-1 text-sm">
                <div>Media: <strong>{meanX.toFixed(2)}</strong> miles $</div>
                <div>Desv. Estándar: <strong>{sdX.toFixed(2)}</strong> miles $</div>
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold mb-2">Ventas</h4>
              <div className="space-y-1 text-sm">
                <div>Media: <strong>{meanY.toFixed(2)}</strong> miles $</div>
                <div>Desv. Estándar: <strong>{sdY.toFixed(2)}</strong> miles $</div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-700">
              <strong>Interpretación:</strong> El gasto promedio en publicidad es {meanX.toFixed(0)} miles $,
              con una desviación estándar de {sdX.toFixed(0)} miles $, lo que indica{' '}
              {sdX / meanX > 0.3 ? 'alta' : 'moderada'} variabilidad. Las ventas promedio son {meanY.toFixed(0)} miles $.
            </p>
          </div>

          <textarea
            className="input-field w-full h-24"
            placeholder="Anota tus observaciones sobre la media y dispersión..."
            onChange={(e) => {
              if (e.target.value && !decisions.includes('Análisis de media y dispersión completado')) {
                setDecisions([...decisions, 'Análisis de media y dispersión completado']);
              }
            }}
          />
        </div>
      </Card>

      <Card title="Paso 2: Análisis de Correlación">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Relación entre Variables</h3>

          <div className="p-4 bg-purple-50 rounded-lg mb-4">
            <div className="text-2xl font-bold text-purple-700 mb-1">
              Correlación: {corr.toFixed(3)}
            </div>
            <div className="text-sm text-gray-700">
              {Math.abs(corr) > 0.7 ? 'Correlación fuerte' :
               Math.abs(corr) > 0.3 ? 'Correlación moderada' :
               'Correlación débil'}
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={salesDataset.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" name="Publicidad (miles $)" />
                <YAxis dataKey="y" name="Ventas (miles $)" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-yellow-50 rounded">
            <p className="text-sm text-yellow-800">
              <strong>Observación:</strong> La correlación de {corr.toFixed(3)} indica una{' '}
              {corr > 0 ? 'relación positiva' : 'relación negativa'} {' '}
              {Math.abs(corr) > 0.7 ? 'fuerte' : Math.abs(corr) > 0.3 ? 'moderada' : 'débil'}.
              {corr > 0.7 && ' Esto sugiere que aumentar la publicidad podría aumentar las ventas.'}
            </p>
          </div>

          <div className="p-3 bg-red-50 border-l-4 border-red-400 rounded">
            <p className="text-sm text-red-800">
              <strong>⚠️ Recordatorio:</strong> Correlación no implica causalidad. La correlación
              alta sugiere una relación, pero no prueba que la publicidad cause las ventas directamente.
            </p>
          </div>

          <textarea
            className="input-field w-full h-24"
            placeholder="Anota tus observaciones sobre la correlación..."
            onChange={(e) => {
              if (e.target.value && !decisions.includes('Análisis de correlación completado')) {
                setDecisions([...decisions, 'Análisis de correlación completado']);
              }
            }}
          />
        </div>
      </Card>

      <Card title="Paso 3: Regresión Lineal Simple">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Modelo Predictivo</h3>

          <div className="p-4 bg-green-50 rounded-lg mb-4">
            <div className="space-y-2 text-sm">
              <div>
                <strong>Ecuación:</strong> Ventas = {regression.intercept.toFixed(2)} + {regression.slope.toFixed(2)} × Publicidad
              </div>
              <div>
                <strong>R²:</strong> {regression.rSquared.toFixed(3)} ({regression.rSquared > 0.7 ? 'Buen ajuste' : 'Ajuste moderado'})
              </div>
              <div>
                <strong>Interpretación de la pendiente:</strong> Por cada 1 mil $ adicional en publicidad,
                las ventas aumentan en promedio {regression.slope.toFixed(2)} miles $.
              </div>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart data={salesDataset.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" name="Publicidad (miles $)" />
                <YAxis dataKey="y" name="Ventas (miles $)" />
                <Tooltip />
                <Scatter dataKey="y" fill="#0ea5e9" />
                <Line
                  dataKey="y"
                  data={lineData}
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                  label="Recta de regresión"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-blue-50 rounded">
            <p className="text-sm text-blue-800">
              <strong>Análisis de Residuales:</strong> Los puntos están relativamente cerca de la recta,
              lo que indica que el modelo lineal es apropiado. El R² de {regression.rSquared.toFixed(3)} significa
              que el {regression.rSquared > 0.7 ? 'modelo explica bien' : 'modelo explica moderadamente'} la variabilidad en las ventas.
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded">
            <h4 className="font-semibold mb-2">Predicción de Ejemplo</h4>
            <p className="text-sm text-gray-700">
              Si gastamos 400 miles $ en publicidad, el modelo predice ventas de{' '}
              <strong>{predict(regression, 400).toFixed(0)}</strong> miles $.
            </p>
          </div>

          <textarea
            className="input-field w-full h-24"
            placeholder="Anota tus observaciones sobre el modelo de regresión..."
            onChange={(e) => {
              if (e.target.value && !decisions.includes('Modelo de regresión construido')) {
                setDecisions([...decisions, 'Modelo de regresión construido']);
              }
            }}
          />
        </div>
      </Card>

      <Card title="Paso 4: Aplicación de Probabilidad">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Decisión con Incertidumbre</h3>

          <p className="text-gray-700">
            Basado en el análisis, necesitas decidir si aumentar el presupuesto de publicidad.
            Considera:
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>La correlación fuerte sugiere que más publicidad podría aumentar ventas</li>
            <li>El modelo predice un aumento de {regression.slope.toFixed(2)} miles $ en ventas por cada 1 mil $ en publicidad</li>
            <li>Sin embargo, hay incertidumbre (R² = {regression.rSquared.toFixed(3)})</li>
            <li>El costo de aumentar publicidad debe compararse con el beneficio esperado</li>
          </ul>

          <div className="p-4 bg-yellow-50 rounded-lg">
            <h4 className="font-semibold mb-2">Escenario de Decisión</h4>
            <p className="text-sm text-gray-700">
              Si aumentas la publicidad en 100 miles $, el modelo predice un aumento de{' '}
              <strong>{(regression.slope * 100).toFixed(0)}</strong> miles $ en ventas.
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Pregunta:</strong> ¿El aumento en ventas justifica el costo adicional?
              Considera que hay incertidumbre (el modelo no es perfecto, R² = {regression.rSquared.toFixed(3)}).
            </p>
          </div>

          <textarea
            className="input-field w-full h-32"
            placeholder="Escribe tu decisión y razonamiento..."
            onChange={(e) => {
              if (e.target.value && !decisions.includes('Decisión sobre presupuesto de publicidad')) {
                setDecisions([...decisions, 'Decisión sobre presupuesto de publicidad']);
              }
            }}
          />
        </div>
      </Card>

      <Card title="Resumen: Decisiones y Razonamiento">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Decisiones Tomadas</h3>

          {decisions.length > 0 ? (
            <div className="space-y-2">
              {decisions.map((decision, index) => (
                <div key={index} className="p-3 bg-green-50 rounded flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-sm text-gray-700">{decision}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Completa los pasos anteriores para generar decisiones.</p>
          )}

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold mb-2">Métricas Clave del Análisis</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>Media Publicidad: <strong>{meanX.toFixed(2)}</strong></div>
              <div>SD Publicidad: <strong>{sdX.toFixed(2)}</strong></div>
              <div>Media Ventas: <strong>{meanY.toFixed(2)}</strong></div>
              <div>SD Ventas: <strong>{sdY.toFixed(2)}</strong></div>
              <div>Correlación: <strong>{corr.toFixed(3)}</strong></div>
              <div>R²: <strong>{regression.rSquared.toFixed(3)}</strong></div>
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={handleExportPDF} className="btn-primary flex-1">
              📄 Exportar PDF
            </button>
            <button onClick={handleCopyToClipboard} className="btn-secondary flex-1">
              📋 Copiar Resumen
            </button>
          </div>

          <button
            onClick={handleComplete}
            className="btn-primary w-full mt-4"
            disabled={decisions.length < 3}
          >
            {decisions.length >= 3 ? '✓ Completar Módulo' : `Completa al menos 3 decisiones (${decisions.length}/3)`}
          </button>
        </div>
      </Card>

      <Card title="Reflexión Final">
        <div className="space-y-4">
          <p className="text-gray-700">
            Has aplicado todos los conceptos aprendidos:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
            <li><strong>Media y desviación estándar:</strong> Para entender el centro y dispersión de los datos</li>
            <li><strong>Correlación:</strong> Para identificar la relación entre publicidad y ventas</li>
            <li><strong>Regresión lineal:</strong> Para construir un modelo predictivo</li>
            <li><strong>Probabilidad:</strong> Para tomar decisiones con incertidumbre</li>
          </ul>
          <p className="text-gray-700 mt-4">
            Este es el tipo de análisis que realizas en Machine Learning: usar estadística para
            entender datos, construir modelos y tomar decisiones informadas.
          </p>
        </div>
      </Card>
    </div>
  );
}


