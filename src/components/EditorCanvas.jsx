import React, { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import * as THREE from 'three';

const EditorCanvas = ({ onTextureReady }) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const textureRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const initCanvas = () => {
      // Create Fabric Canvas
      const fCanvas = new fabric.Canvas(canvasRef.current, {
        width: 585,
        height: 559,
        backgroundColor: '#ffffff'
      });
      fabricCanvasRef.current = fCanvas;

      // Add a simple colored rectangle to prove editing works
      const rect = new fabric.Rect({
        left: 230,
        top: 70, // Roughly Torso front area
        fill: '#ff0055',
        width: 128,
        height: 128,
      });
      
      fCanvas.add(rect);
      // Optional: Add some text
      const text = new fabric.IText('Frente', {
        left: 245,
        top: 120,
        fontFamily: 'sans-serif',
        fontSize: 24,
        fill: '#ffffff'
      });
      fCanvas.add(text);
      fCanvas.renderAll();

      // Get the HTML canvas element and create a Three.js CanvasTexture
      const htmlCanvas = fCanvas.getElement();
      const texture = new THREE.CanvasTexture(htmlCanvas);
      // Ensure the texture looks sharp and doesn't get mipmapped incorrectly for pixel art
      texture.colorSpace = THREE.SRGBColorSpace;
      
      textureRef.current = texture;
      
      onTextureReady(texture);

      // Listen to all rendering events to update the 3D texture in real-time
      fCanvas.on('after:render', () => {
        if (textureRef.current) {
          textureRef.current.needsUpdate = true;
        }
      });
    };
    
    initCanvas();

    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
      }
      if (textureRef.current) {
        textureRef.current.dispose();
      }
    };
  }, [onTextureReady]);

  return (
    <div className="canvas-wrapper">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default EditorCanvas;
