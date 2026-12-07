// src/components/Gezegen.jsx
"use client";

import React, { useRef, useState, memo, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import Ay from './Ay';

const Gezegen = ({ gezegenData, onGezegenClick }) => {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const renkHaritasi = useLoader(THREE.TextureLoader, gezegenData.textureUrl || '/textures/earth.jpg');

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const angle = (clock.getElapsedTime() * gezegenData.orbitSpeed) + (gezegenData.startingAngle || 0);
      const x = gezegenData.orbitRadius * Math.sin(angle);
      const z = gezegenData.orbitRadius * Math.cos(angle);
      const y = Math.sin(angle * (gezegenData.orbitRadius / 2)) * 0.45;
      meshRef.current.position.set(x, y, z);
      meshRef.current.rotation.y += 0.004;

      const targetScale = hovered ? 1.08 : 1.0;
      const currentScale = meshRef.current.scale.x;
      if (Math.abs(currentScale - targetScale) > 0.001) {
        const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.12);
        meshRef.current.scale.set(nextScale, nextScale, nextScale);
      }
    }
  });

  const accentColor = gezegenData.color && gezegenData.color !== '#ffffff' ? gezegenData.color : '#38bdf8';

  return (
    <mesh
      ref={meshRef}
      castShadow={true}
      receiveShadow={true}
      onClick={(event) => {
        event.stopPropagation();
        onGezegenClick(gezegenData);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = 'default';
      }}
    >
      <sphereGeometry args={[gezegenData.size, 36, 36]} />
      <meshStandardMaterial
        map={renkHaritasi}
        color={gezegenData.color || '#ffffff'}
        emissive={hovered ? accentColor : '#000000'}
        emissiveIntensity={hovered ? 0.35 : 0}
        roughness={0.65}
        metalness={0.12}
      />

      {/* Büyük Gezegenler İçin Uydu (Ay) */}
      {gezegenData.size >= 0.8 && gezegenData.id !== 'kampus-sosyal' && (
        <mesh position={[gezegenData.size + 0.5, 0, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.8} />
        </mesh>
      )}

      {/* Gezegen Halkası */}
      {gezegenData.hasRing && (
        <mesh rotation-x={Math.PI / 2}>
          <ringGeometry args={[gezegenData.size * 1.3, gezegenData.size * 1.8, 48]} />
          <meshStandardMaterial
            color={gezegenData.ringColor || gezegenData.color || '#ffffff'}
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Özel Efekt: Veri Aurası ve Atmosfer */}
      {gezegenData.specialEffect === 'earth-atmosphere' && (
        <DataAura size={gezegenData.size} color="#38bdf8" />
      )}

      {gezegenData.id === 'kampus-sosyal' && <Ay />}

      {/* Minimalist Yüzen Telemetri Etiketi */}
      {hovered && (
        <Html position={[0, gezegenData.size + 0.45, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              background: 'rgba(6, 10, 22, 0.86)',
              padding: '6px 12px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: `0 10px 30px rgba(0, 0, 0, 0.55), 0 0 18px ${accentColor}28`,
              backdropFilter: 'blur(14px)',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <span style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: accentColor,
                boxShadow: `0 0 8px ${accentColor}`,
              }} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                {gezegenData.completionDate && (
                  <span style={{
                    fontSize: '9px',
                    fontFamily: 'var(--font-mono), monospace',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#94a3b8',
                  }}>
                    {gezegenData.completionDate}
                  </span>
                )}
                <span style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#f8fafc',
                  fontFamily: 'var(--font-display), sans-serif',
                }}>
                  {gezegenData.name}
                </span>
              </div>
            </div>
            <div style={{
              width: '1px',
              height: '12px',
              background: `linear-gradient(to bottom, ${accentColor}, transparent)`,
            }} />
          </div>
        </Html>
      )}
    </mesh>
  );
};

const DataAura = memo(({ size, color }) => {
  const pointsRef = useRef();

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
      pointsRef.current.rotation.z += 0.001;
    }
  });

  const pts = useMemo(() => {
    const particleCount = 240;
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = size * 1.48 + (Math.random() - 0.5) * 0.35;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * (size * 0.75);
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, [size]);

  return (
    <group>
      <mesh scale={[1.14, 1.14, 1.14]}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={240} array={pts} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color={color}
          size={0.028}
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
});

export default memo(Gezegen);
