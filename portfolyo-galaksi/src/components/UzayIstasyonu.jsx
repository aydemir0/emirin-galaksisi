// src/components/UzayIstasyonu.jsx
"use client";

import React, { useRef, useState, useMemo, memo } from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const UzayIstasyonu = ({ istasyonData, onClick }) => {
  const { scene } = useGLTF('/models/uzay-istasyonu.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const istasyonRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame(({ clock }) => {
    if (istasyonRef.current) {
      const angle = (clock.getElapsedTime() * istasyonData.orbitSpeed) + (istasyonData.angleOffset || 0);
      const x = istasyonData.orbitRadius * Math.sin(angle);
      const z = istasyonData.orbitRadius * Math.cos(angle);
      const y = Math.cos(angle * 2) * 0.3;
      istasyonRef.current.position.set(x, y, z);
      istasyonRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group
      ref={istasyonRef}
      onClick={(event) => {
        event.stopPropagation();
        onClick(istasyonData);
      }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = 'default'; }}
    >
      <primitive object={clonedScene} scale={0.1} frustumCulled={true} />

      {hovered && (
        <Html position={[0, 1.5, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 10, 22, 0.85)',
            padding: '5px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(250, 204, 21, 0.35)',
            color: '#f8fafc',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontFamily: 'var(--font-mono), monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#facc15' }} />
            {istasyonData.name}
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(UzayIstasyonu);
