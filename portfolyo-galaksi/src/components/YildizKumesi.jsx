// src/components/YildizKumesi.jsx
"use client";

import React, { useState, useRef, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Html } from '@react-three/drei';
import { inSphere } from 'maath/random';

const YildizKumesi = (props) => {
  const ref = useRef();
  const [hovered, setHover] = useState(false);
  const pointMaterialRef = useRef();

  const starPositions = useMemo(() => inSphere(new Float32Array(2500 * 3), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
    if (pointMaterialRef.current && pointMaterialRef.current.uniforms) {
      pointMaterialRef.current.uniforms.time.value = state.clock.getElapsedTime();
    }
  });

  const onBeforeCompile = (shader) => {
    shader.uniforms.time = { value: 0.0 };
    shader.vertexShader = `
      uniform float time;
      ` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
        #include <begin_vertex>
        transformed.x += sin(time + position.y * 2.0) * 0.1;
        transformed.y += cos(time + position.x * 2.0) * 0.1;
      `
    );
    pointMaterialRef.current = shader;
  };

  return (
    <group rotation={[0, 0, Math.PI / 4]} {...props}>
      <Points
        ref={ref}
        positions={starPositions}
        stride={3}
        frustumCulled={false}
        onClick={(event) => {
          event.stopPropagation();
          props.onClick();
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
        <PointMaterial
          transparent
          color={hovered ? '#bae6fd' : '#87CEEB'}
          size={0.0055}
          sizeAttenuation={true}
          depthWrite={false}
          onBeforeCompile={onBeforeCompile}
        />
      </Points>

      {hovered && (
        <Html position={[0, 2.0, 0]} center style={{ pointerEvents: 'none', zIndex: 50 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 10, 22, 0.86)',
            padding: '5px 12px',
            borderRadius: '999px',
            border: '1px solid rgba(135, 206, 235, 0.4)',
            color: '#e0f2fe',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontFamily: 'var(--font-mono), monospace',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8' }} />
            SEYİR DEFTERİ // BLOG
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(YildizKumesi);
