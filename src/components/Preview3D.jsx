import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

function AvatarModel({ texture, url }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    if (texture && scene) {
      // Three.js CanvasTexture tem flipY = true por padrão. Se ficar invertido, mudamos depois.
      // texture.flipY = false;
      texture.needsUpdate = true;
      
      scene.traverse((child) => {
        if (child.isMesh && child.material) {
          const materialName = (child.material.name || '').toLowerCase();
          
          // O corpo do homem usa 'BlockyTorso1Mtl' e o da mulher usa 'WomanTemplate1Mtl'
          const isBodyMaterial = materialName.includes('torso') || materialName.includes('template');
          
          if (isBodyMaterial) {
            // Clona o material apenas uma vez para não ter conflitos de referência
            if (!child.userData.materialCloned) {
              child.material = child.material.clone();
              child.userData.materialCloned = true;
            }
            // Garante que a cor base é branca para não escurecer a textura
            child.material.color.set('#ffffff');
            child.material.map = texture;
            child.material.needsUpdate = true;
          }
        }
      });
    }
  }, [scene, texture]);

  return <primitive object={scene} />;
}

const Preview3D = ({ texture, modelUrl }) => {
  return (
    <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      
      <AvatarModel texture={texture} url={modelUrl} />
      
      <OrbitControls target={[0, 1, 0]} />
    </Canvas>
  );
};

// Preload to avoid loading delay when toggling
useGLTF.preload('/roblox_r6_rigged.glb');
useGLTF.preload('/roblox-woman.glb');

export default Preview3D;
