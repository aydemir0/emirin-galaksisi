// src/components/UzayGemisi.jsx
"use client";

import React, { useRef, useState, useMemo, useEffect, memo } from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

const ORBIT_RADIUS_X = 12;
const ORBIT_RADIUS_Z = 12;
const ORBIT_SPEED = 0.08;
const TILT_AMPLITUDE = 1.5;

const Laser = memo(({ pos, rot }) => {
  const meshRef = useRef();
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.translateZ(delta * 45);
    }
  });
  return (
    <mesh ref={meshRef} position={pos} rotation={rot}>
      <cylinderGeometry args={[0.035, 0.035, 2.8, 8]} />
      <meshBasicMaterial color="#38bdf8" />
    </mesh>
  );
});

const UzayGemisi = (props) => {
  const { scene } = useGLTF('/models/uzay-gemisi.glb');
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  const gemiRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [pilotMode, setPilotMode] = useState(false);
  const keys = useRef({ w: false, a: false, s: false, d: false, shift: false });
  const [lasers, setLasers] = useState([]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(keys.current, key)) {
        keys.current[key] = true;
      }
      if (key === 'p') setPilotMode((p) => !p);
      if (key === ' ' && pilotMode && gemiRef.current) {
        e.preventDefault();
        const laserId = `${Date.now()}-${Math.random()}`;
        setLasers((prev) => [
          ...prev,
          {
            id: laserId,
            pos: [
              gemiRef.current.position.x,
              gemiRef.current.position.y,
              gemiRef.current.position.z,
            ],
            rot: [
              gemiRef.current.rotation.x,
              gemiRef.current.rotation.y,
              gemiRef.current.rotation.z,
            ],
          },
        ]);

        setTimeout(() => {
          setLasers((prev) => prev.filter((item) => item.id !== laserId));
        }, 2500);
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(keys.current, key)) {
        keys.current[key] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [pilotMode]);

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    if (gemiRef.current) {
      if (!pilotMode) {
        const angle = elapsedTime * ORBIT_SPEED;
        const x = Math.sin(angle) * ORBIT_RADIUS_X;
        const y = Math.sin(angle) * TILT_AMPLITUDE;
        const z = Math.cos(angle) * ORBIT_RADIUS_Z;
        gemiRef.current.position.set(x, y, z);

        const nextAngle = (elapsedTime + 0.05) * ORBIT_SPEED;
        const nextX = Math.sin(nextAngle) * ORBIT_RADIUS_X;
        const nextY = Math.sin(nextAngle) * TILT_AMPLITUDE;
        const nextZ = Math.cos(nextAngle) * ORBIT_RADIUS_Z;
        gemiRef.current.lookAt(nextX, nextY, nextZ);
      } else {
        const isBoosting = keys.current.shift;
        const speed = isBoosting ? 0.75 : 0.22;

        if (keys.current.w) gemiRef.current.translateZ(speed);
        if (keys.current.s) gemiRef.current.translateZ(-speed);
        if (keys.current.a) gemiRef.current.rotation.y += 0.05;
        if (keys.current.d) gemiRef.current.rotation.y -= 0.05;
      }
    }
  });

  return (
    <>
      <group
        ref={gemiRef}
        {...props}
        onClick={(e) => {
          e.stopPropagation();
          setPilotMode((p) => !p);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <primitive object={clonedScene} rotation-y={Math.PI} frustumCulled={true} />

        {/* İtici Motor Işığı */}
        <mesh position={[0, 0, -1.2]}>
          <sphereGeometry args={[0.28, 8, 8]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
        </mesh>

        {hovered && !pilotMode && (
          <Html position={[0, 2.1, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(6, 10, 22, 0.86)',
              padding: '6px 12px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              color: '#e2e8f0',
              whiteSpace: 'nowrap',
              fontSize: '11px',
              fontFamily: 'var(--font-mono), monospace',
              letterSpacing: '0.08em',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
              ODYSSEY // PİLOT MODU (P) · WASD · SHIFT
            </div>
          </Html>
        )}

        {pilotMode && (
          <Html position={[0, 2.3, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(6, 10, 22, 0.88)',
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(245, 158, 11, 0.45)',
              color: '#fef3c7',
              whiteSpace: 'nowrap',
              fontSize: '11px',
              fontFamily: 'var(--font-mono), monospace',
              letterSpacing: '0.1em',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
            }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#f59e0b',
                boxShadow: '0 0 8px #f59e0b',
              }} />
              PİLOT AKTİF · WASD / SHIFT / SPACE
            </div>
          </Html>
        )}
      </group>
      {lasers.map((l) => (
        <Laser key={l.id} pos={l.pos} rot={l.rot} />
      ))}
    </>
  );
};

export default memo(UzayGemisi);
