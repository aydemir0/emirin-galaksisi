"use client";
import { Html } from "@react-three/drei";

const Loader = () => {
  return (
    <Html center>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100vw",
          height: "100vh",
          backgroundColor: "#03060f",
          color: "#e2e8f0",
          zIndex: 1000,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "76px",
            height: "76px",
            marginBottom: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Dış halka */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "1px solid rgba(56, 189, 248, 0.2)",
              borderTopColor: "#38bdf8",
              animation: "orbitSpin 1.4s linear infinite",
              boxShadow: "0 0 24px rgba(56, 189, 248, 0.18)",
            }}
          />
          {/* İç halka */}
          <div
            style={{
              position: "absolute",
              inset: "12px",
              borderRadius: "50%",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderBottomColor: "#818cf8",
              animation: "orbitSpin 2.1s linear infinite reverse",
            }}
          />
          {/* Merkez çekirdek */}
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#38bdf8",
              boxShadow: "0 0 16px #38bdf8",
            }}
          />
        </div>

        <p
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "12px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#bae6fd",
            margin: 0,
          }}
        >
          INITIALIZING ORBITAL SYSTEM
        </p>

        <p
          style={{
            marginTop: "10px",
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: "13px",
            color: "#64748b",
          }}
        >
          Sahne ve gök cisimleri hazırlanıyor...
        </p>
      </div>
    </Html>
  );
};

export default Loader;
