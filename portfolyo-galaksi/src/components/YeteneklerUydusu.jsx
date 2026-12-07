// src/components/YeteneklerUydusu.jsx
"use client";

import React, { useRef, useState, useMemo, memo } from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const YeteneklerUydusu = ({ uyduData, onClick }) => {
  const { scene } = useGLTF('/models/yetenekler-kristali.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const kristalRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame(({ clock }) => {
    if (kristalRef.current) {
      const angle = (clock.getElapsedTime() * uyduData.orbitSpeed) + (uyduData.angleOffset || 0);
      const x = uyduData.orbitRadius * Math.sin(angle);
      const z = uyduData.orbitRadius * Math.cos(angle);
      const y = Math.cos(angle * 2) * 0.3;
      kristalRef.current.position.set(x, y, z);
      kristalRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group
      ref={kristalRef}
      onClick={(event) => {
        event.stopPropagation();
        onClick(uyduData);
      }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = 'default'; }}
    >
      <primitive
        object={clonedScene}
        scale={0.05}
        frustumCulled={true}
      />

      {hovered && (
        <Html position={[0, 1.5, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 10, 22, 0.85)',
            padding: '5px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(192, 132, 252, 0.35)',
            color: '#f8fafc',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontFamily: 'var(--font-mono), monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c084fc' }} />
            {uyduData.name}
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(YeteneklerUydusu);
