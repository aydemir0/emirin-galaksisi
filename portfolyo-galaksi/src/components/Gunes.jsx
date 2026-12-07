// src/components/Gunes.jsx
"use client";

import { useRef, useState, memo } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { TextureLoader } from "three";
import * as THREE from "three";

const Gunes = ({ onClick, isActive }) => {
  const sunTexture = useLoader(TextureLoader, "/textures/gunes.jpg");
  const sunRef = useRef();
  const coronaRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.08;
    }
    if (coronaRef.current) {
      const pulse = 1.03 + Math.sin(state.clock.elapsedTime * 1.8) * 0.014;
      coronaRef.current.scale.set(pulse, pulse, pulse);
      coronaRef.current.rotation.y -= delta * 0.04;
    }
  });

  return (
    <group
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "default";
      }}
    >
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          map={sunTexture}
          emissive="#ffaa33"
          emissiveMap={sunTexture}
          emissiveIntensity={1.35}
        />
      </mesh>
      <mesh ref={coronaRef}>
        <sphereGeometry args={[1.65, 24, 24]} />
        <meshStandardMaterial
          map={sunTexture}
          transparent={true}
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          emissive="#ff6b00"
          emissiveIntensity={2.0}
        />
      </mesh>

      {hovered && (
        <Html position={[0, 2.2, 0]} center style={{ pointerEvents: "none", zIndex: 50 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(6, 10, 22, 0.86)",
            padding: "6px 12px",
            borderRadius: "999px",
            border: "1px solid rgba(251, 191, 36, 0.4)",
            color: "#fef3c7",
            whiteSpace: "nowrap",
            fontSize: "11px",
            fontFamily: "var(--font-mono), monospace",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
          }}>
            <span style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#fbbf24",
              boxShadow: "0 0 8px #fbbf24",
            }} />
            {isActive ? "MERKEZ // KAPAT" : "MERKEZ // PROFİL MENÜSÜ"}
          </div>
        </Html>
      )}
    </group>
  );
};

export default memo(Gunes);
