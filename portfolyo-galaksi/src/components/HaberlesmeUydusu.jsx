// src/components/HaberlesmeUydusu.jsx
"use client";

import React, { useRef, useState, useMemo, memo } from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const HaberlesmeUydusu = ({ uyduData, onClick }) => {
  const { scene } = useGLTF('/models/haberlesme-uydusu.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const uyduRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame(({ clock }) => {
    if (uyduRef.current) {
      const angle = (clock.getElapsedTime() * uyduData.orbitSpeed) + (uyduData.angleOffset || 0);
      const x = uyduData.orbitRadius * Math.sin(angle);
      const z = uyduData.orbitRadius * Math.cos(angle);
      const y = Math.cos(angle * 2) * 0.3;
      uyduRef.current.position.set(x, y, z);
      uyduRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group
      ref={uyduRef}
      onClick={(event) => {
        event.stopPropagation();
        onClick(uyduData);
      }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = 'default'; }}
    >
      <primitive
        object={clonedScene}
        scale={0.20}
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
            border: '1px solid rgba(56, 189, 248, 0.35)',
            color: '#f8fafc',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontFamily: 'var(--font-mono), monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8' }} />
            {uyduData.name}
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(HaberlesmeUydusu);
