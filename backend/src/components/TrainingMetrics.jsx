import React from 'react';
import './TrainingMetrics.css';

const TrainingMetrics = ({ results, onClose }) => {
  if (!results) return null;

  return (
    <div className="training-metrics-overlay">
      <div className="training-metrics">
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <h2>Métricas de Entrenamiento - Vocal {results.vowel}</h2>
        <p className="metrics-timestamp">{results.timestamp}</p>
        
        <div className="metrics-grid">
          <div className="metric-card">
            <h3>Muestras Obtenidas</h3>
            <div className="metric-value large">{results.totalSamples}/100</div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${results.totalSamples}%` }}
              />
            </div>
          </div>
          
          <div className="metric-card">
            <h3>Calidad de Datos</h3>
            <div className="metric-value">{results.quality}%</div>
            <div className="quality-indicator">
              <div 
                className="quality-bar" 
                style={{ width: `${results.quality}%` }}
              />
            </div>
            <p>Precisión en la detección de landmarks</p>
          </div>
          
          <div className="metric-card">
            <h3>Variabilidad</h3>
            <div className="metric-value">{results.variability}%</div>
            <div className="variability-indicator">
              <div 
                className="variability-bar" 
                style={{ width: `${results.variability}%` }}
              />
            </div>
            <p>Diversidad de muestras para mejor entrenamiento</p>
          </div>
          
          <div className="metric-card">
            <h3>Consistencia</h3>
            <div className="metric-value">{results.consistency}%</div>
            <div className="consistency-indicator">
              <div 
                className="consistency-bar" 
                style={{ width: `${results.consistency}%` }}
              />
            </div>
            <p>Uniformidad en las muestras recolectadas</p>
          </div>
        </div>
        
        <div className="metrics-summary">
          <h3>Resumen del Entrenamiento</h3>
          <p>
            El entrenamiento para la vocal <strong>{results.vowel}</strong> ha sido completado 
            con <strong>{results.totalSamples} muestras</strong>. La calidad de los datos es 
            <strong> {results.quality >= 80 ? 'excelente' : results.quality >= 60 ? 'buena' : 'regular'}</strong>.
          </p>
          {results.totalSamples < 80 && (
            <p className="recommendation">
              💡 Recomendación: Para mejores resultados, intenta recolectar al menos 80 muestras.
            </p>
          )}
        </div>
        
        <button className="continue-btn" onClick={onClose}>
          Continuar Entrenando
        </button>
      </div>
    </div>
  );
};

export default TrainingMetrics;