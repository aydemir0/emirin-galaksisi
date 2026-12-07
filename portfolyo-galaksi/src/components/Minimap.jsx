"use client";
import React, { useState } from "react";
import { projects } from "../data/projects";

const Minimap = ({ onSelectProject, selectedId, isMobile }) => {
  const [hoveredName, setHoveredName] = useState(null);

  if (isMobile) {
    return null;
  }

  const maxRadius3D = Math.max(...projects.map((p) => p.orbitRadius));

  return (
    <div
      style={{
        position: "fixed",
        bottom: "22px",
        right: "24px",
        width: "168px",
        height: "168px",
        borderRadius: "50%",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        background:
          "radial-gradient(circle, rgba(12, 18, 36, 0.88) 0%, rgba(3, 6, 15, 0.92) 100%)",
        boxShadow:
          "0 16px 40px rgba(0, 0, 0, 0.55), inset 0 0 24px rgba(56, 189, 248, 0.06)",
        backdropFilter: "blur(20px)",
        zIndex: 85,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Eksen Kesişim Çizgileri */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "1px",
          background: "rgba(255, 255, 255, 0.05)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "1px",
          height: "100%",
          background: "rgba(255, 255, 255, 0.05)",
          pointerEvents: "none",
        }}
      />

      {/* İnce Radar Taraması */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background:
            "conic-gradient(from 0deg, rgba(56, 189, 248, 0.18) 0deg, transparent 58deg)",
          animation: "hudScan 6s linear infinite",
          pointerEvents: "none",
        }}
      />

      {/* Merkez Yıldız */}
      <div
        style={{
          position: "absolute",
          width: "9px",
          height: "9px",
          background: "#fbbf24",
          borderRadius: "50%",
          boxShadow: "0 0 12px rgba(251, 191, 36, 0.85)",
          pointerEvents: "none",
        }}
      />

      {/* Tıklanabilir Gezegen Yörüngeleri */}
      {projects.map((proje) => {
        const cssRadius = (proje.orbitRadius / maxRadius3D) * 70;
        const cssDuration = (Math.PI * 2) / proje.orbitSpeed;
        const isSelected = selectedId === proje.id;
        const dotColor =
          proje.color && proje.color !== "#ffffff" ? proje.color : "#38bdf8";

        return (
          <div
            key={proje.id}
            style={{
              position: "absolute",
              width: `${cssRadius * 2}px`,
              height: `${cssRadius * 2}px`,
              borderRadius: "50%",
              border: isSelected
                ? `1px solid ${dotColor}66`
                : "1px solid rgba(255, 255, 255, 0.06)",
              animation: `orbitSpin ${cssDuration}s linear infinite`,
              animationDelay: `-${proje.startingAngle || 0}s`,
              pointerEvents: "none",
            }}
          >
            <button
              type="button"
              aria-label={proje.name}
              onClick={() => onSelectProject && onSelectProject(proje)}
              onMouseEnter={() => setHoveredName(proje.name)}
              onMouseLeave={() => setHoveredName(null)}
              style={{
                position: "absolute",
                top: "-5px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "11px",
                height: "11px",
                padding: 0,
                borderRadius: "50%",
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                pointerEvents: "auto",
              }}
            >
              <span
                style={{
                  width: isSelected ? "7px" : "5px",
                  height: isSelected ? "7px" : "5px",
                  borderRadius: "50%",
                  background: dotColor,
                  boxShadow: isSelected
                    ? `0 0 0 3px ${dotColor}44, 0 0 10px ${dotColor}`
                    : `0 0 6px ${dotColor}`,
                  transition: "all 0.2s ease",
                }}
              />
            </button>
          </div>
        );
      })}

      {/* Alt Kenar Telemetri Okuması */}
      <div
        className="font-mono"
        style={{
          position: "absolute",
          bottom: "8px",
          left: "50%",
          transform: "translateX(-50%)",
          padding: "2px 8px",
          borderRadius: "999px",
          background: "rgba(3, 6, 15, 0.85)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          fontSize: "9px",
          letterSpacing: "0.1em",
          color: hoveredName ? "#bae6fd" : "#64748b",
          whiteSpace: "nowrap",
          maxWidth: "136px",
          overflow: "hidden",
          textOverflow: "ellipsis",
          pointerEvents: "none",
        }}
      >
        {hoveredName || "RADAR // LIVE"}
      </div>
    </div>
  );
};

export default Minimap;
