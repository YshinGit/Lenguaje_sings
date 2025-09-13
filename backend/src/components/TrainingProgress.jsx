import React from 'react';

const TrainingProgress = ({ progress }) => {
  return (
    <div className="training-progress">
      <h3>Progreso de Entrenamiento</h3>
      <div className="progress-grid">
        {Object.entries(progress).map(([vowel, count]) => (
          <div key={vowel} className="progress-item">
            <div className="vowel-header">
              <span className="vowel-label">Vocal {vowel}</span>
              <span className="progress-text">{count}/100</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingProgress;