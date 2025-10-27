import React from 'react';
import { SceneProvider, useScene } from './store/SceneContext';
import TextInput from './components/TextInput';
import SceneBuilder2D from './components/SceneBuilder2D';
import SceneView3D from './components/SceneView3D';
import Toolbar from './components/Toolbar';
import './App.css';

function AppContent() {
  const { viewMode, setViewMode } = useScene();

  return (
    <div className="app">
      <div className="app-header">
        <h1>Comic Scene Builder</h1>
        <div className="view-toggle">
          <button
            className={viewMode === '2d' ? 'active' : ''}
            onClick={() => setViewMode('2d')}
          >
            2D Plan
          </button>
          <button
            className={viewMode === '3d' ? 'active' : ''}
            onClick={() => setViewMode('3d')}
          >
            3D View
          </button>
        </div>
      </div>

      <div className="app-content">
        <div className="left-panel">
          <TextInput />
          <div className="scene-container">
            {viewMode === '2d' ? <SceneBuilder2D /> : <SceneView3D />}
          </div>
        </div>

        <div className="right-panel">
          <Toolbar />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <SceneProvider>
      <AppContent />
    </SceneProvider>
  );
}

export default App;
