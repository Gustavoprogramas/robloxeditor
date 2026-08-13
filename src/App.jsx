import React, { useState } from 'react';
import EditorCanvas from './components/EditorCanvas';
import Preview3D from './components/Preview3D';
import './index.css';

function App() {
  const [canvasTexture, setCanvasTexture] = useState(null);
  const [modelType, setModelType] = useState('homem');

  const modelUrl = modelType === 'homem' ? '/roblox_r6_rigged.glb' : '/roblox-woman.glb';

  return (
    <div className="app-container">
      <div className="editor-panel" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
          <button 
            style={{ 
              padding: '8px 16px', 
              marginRight: 10, 
              cursor: 'pointer', 
              background: modelType === 'homem' ? '#4CAF50' : '#ddd',
              color: modelType === 'homem' ? '#fff' : '#000',
              border: 'none',
              borderRadius: '4px'
            }}
            onClick={() => setModelType('homem')}
          >
            Homem (R6)
          </button>
          <button 
            style={{ 
              padding: '8px 16px', 
              cursor: 'pointer', 
              background: modelType === 'mulher' ? '#4CAF50' : '#ddd',
              color: modelType === 'mulher' ? '#fff' : '#000',
              border: 'none',
              borderRadius: '4px'
            }}
            onClick={() => setModelType('mulher')}
          >
            Mulher
          </button>
        </div>
        <EditorCanvas onTextureReady={setCanvasTexture} />
      </div>
      <div className="preview-panel">
        <Preview3D texture={canvasTexture} modelUrl={modelUrl} />
      </div>
    </div>
  );
}

export default App;
