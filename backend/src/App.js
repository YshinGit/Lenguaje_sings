import React from 'react';
import CameraTrainer from './components/CameraTrainer';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Lenguaje SINGS - Entrenamiento</h1>
        <p>Entrena las vocales A, E, I, O, U en lenguaje de señas</p>
      </header>
      <main>
        <CameraTrainer />
      </main>
    </div>
  );
}

export default App;