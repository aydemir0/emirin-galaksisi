// src/components/Astronot.jsx
"use client";

import React, { useRef, useState, useMemo, memo } from 'react';
import { useGLTF, Ring, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Astronot = (props) => {
  const { astronotData, onClick } = props;
  const { scene } = useGLTF('/models/astronot.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const astronotRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame(({ clock }) => {
    if (astronotRef.current) {
      const angle = (clock.getElapsedTime() * astronotData.orbitSpeed) + (astronotData.angleOffset || 0);
      const x = astronotData.orbitRadius * Math.sin(angle);
      const z = astronotData.orbitRadius * Math.cos(angle);
      const y = Math.cos(angle * 2) * 0.3;
      astronotRef.current.position.set(x, y, z);
      astronotRef.current.rotation.y += 0.004;
    }
  });

  return (
    <group
      ref={astronotRef}
      onClick={(event) => {
        event.stopPropagation();
        onClick(astronotData);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHover(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = 'default';
      }}
    >
      <primitive
        object={clonedScene}
        scale={0.00099}
        rotation-y={Math.PI / 2}
        frustumCulled={true}
      />

      {hovered && (
        <Ring
          position={[0.5, 0.8, 0]}
          rotation={[Math.PI / 2.5, 0, 0]}
          args={[0.6, 0.68, 48]}
        >
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </Ring>
      )}

      {hovered && (
        <Html position={[0, 1.5, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 10, 22, 0.85)',
            padding: '5px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(94, 234, 212, 0.35)',
            color: '#f8fafc',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontFamily: 'var(--font-mono), monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5eead4' }} />
            {astronotData.name}
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(Astronot);
