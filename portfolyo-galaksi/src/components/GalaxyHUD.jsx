"use client";

import React, { useState } from "react";

const GalaxyHUD = ({
  projects,
  gunesMenuAcik,
  seciliProje,
  isMobile,
  onSelectProject,
  onToggleAbout,
  onOpenBlog,
  onReset,
}) => {
  const [projectsOpen, setProjectsOpen] = useState(false);

  const activeLabel = seciliProje
    ? seciliProje.name
    : gunesMenuAcik
    ? "PROFILE ORBITS"
    : "ORBITAL VIEW";

  const hasActiveFocus = Boolean(seciliProje || gunesMenuAcik);

  const handleProjectPick = (project) => {
    setProjectsOpen(false);
    onSelectProject(project);
  };

  const handleAboutClick = () => {
    setProjectsOpen(false);
    onToggleAbout();
  };

  const handleBlogClick = () => {
    setProjectsOpen(false);
    onOpenBlog();
  };

  return (
    <>
      {/* Sol Üst: Kimlik ve Canlı Durum */}
      <div
        style={{
          position: "fixed",
          top: isMobile ? "14px" : "22px",
          left: isMobile ? "14px" : "24px",
          zIndex: 85,
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            alignSelf: "flex-start",
            padding: "4px 10px",
            borderRadius: "999px",
            background: "rgba(6, 10, 22, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(16px)",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#34d399",
              boxShadow: "0 0 8px #34d399",
            }}
          />
          <span
            className="font-mono"
            style={{
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "#94a3b8",
            }}
          >
            ONLINE
          </span>
        </div>

        <div style={{ paddingLeft: "2px" }}>
          <h1
            className="font-display"
            style={{
              margin: 0,
              fontSize: isMobile ? "15px" : "18px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#f8fafc",
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.75)",
            }}
          >
            MUHAMMED EMİR AYDIN
          </h1>
          <p
            className="font-mono"
            style={{
              margin: "2px 0 0 0",
              fontSize: isMobile ? "9px" : "10px",
              letterSpacing: "0.22em",
              color: "#64748b",
            }}
          >
            INTERACTIVE 3D PORTFOLIO
          </p>
        </div>
      </div>

      {/* Sağ Üst: Telemetri Durum Çipi + Sıfırla */}
      <div
        style={{
          position: "fixed",
          top: isMobile ? "14px" : "22px",
          right: isMobile ? "14px" : "24px",
          zIndex: 85,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "7px 13px",
            borderRadius: "999px",
            background: "rgba(6, 10, 22, 0.75)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: seciliProje
                ? seciliProje.color || "#38bdf8"
                : gunesMenuAcik
                ? "#fbbf24"
                : "#38bdf8",
            }}
          />
          <span
            className="font-mono"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#e2e8f0",
              maxWidth: isMobile ? "120px" : "220px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {activeLabel}
          </span>
        </div>

        {hasActiveFocus && (
          <button
            type="button"
            onClick={() => {
              setProjectsOpen(false);
              onReset();
            }}
            className="font-mono"
            style={{
              padding: "7px 12px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              color: "#cbd5e1",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              backdropFilter: "blur(16px)",
              transition: "all 0.2s ease",
            }}
          >
            Sıfırla
          </button>
        )}
      </div>

      {/* Alt Orta: Yüzen Cam Kontrol Dock'u */}
      <div
        style={{
          position: "fixed",
          bottom: isMobile ? "14px" : "22px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 88,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          width: isMobile ? "calc(100% - 28px)" : "auto",
        }}
      >
        {/* Projeler Açılır Popover */}
        {projectsOpen && (
          <div
            style={{
              width: isMobile ? "100%" : "340px",
              maxHeight: "280px",
              overflowY: "auto",
              padding: "10px",
              borderRadius: "16px",
              background: "rgba(6, 10, 22, 0.88)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
              animation: "fadeInUp 0.22s ease-out",
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: "10px",
                letterSpacing: "0.18em",
                color: "#64748b",
                textTransform: "uppercase",
                padding: "4px 8px 8px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                marginBottom: "6px",
              }}
            >
              YÖRÜNGE PROJELERİ ({projects.length})
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              {projects.map((project) => {
                const isSelected = seciliProje?.id === project.id;
                const dotColor =
                  project.color && project.color !== "#ffffff"
                    ? project.color
                    : "#38bdf8";

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => handleProjectPick(project)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: "10px",
                      background: isSelected
                        ? "rgba(56, 189, 248, 0.14)"
                        : "transparent",
                      border: isSelected
                        ? "1px solid rgba(56, 189, 248, 0.35)"
                        : "1px solid transparent",
                      color: "#e2e8f0",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "background 0.18s ease",
                    }}
                    onMouseOver={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.background = "transparent";
                      }
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 0 }}>
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background: dotColor,
                          flexShrink: 0,
                          boxShadow: `0 0 8px ${dotColor}`,
                        }}
                      />
                      <span
                        className="font-sans"
                        style={{
                          fontSize: "13px",
                          fontWeight: 500,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {project.name}
                      </span>
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "10px",
                        color: "#64748b",
                        flexShrink: 0,
                      }}
                    >
                      {project.completionDate}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Ana Cam Dock */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            padding: "6px",
            borderRadius: "999px",
            background: "rgba(6, 10, 22, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.11)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
          }}
        >
          <button
            type="button"
            onClick={() => setProjectsOpen((prev) => !prev)}
            className="font-mono"
            style={{
              padding: isMobile ? "8px 14px" : "9px 18px",
              borderRadius: "999px",
              background: projectsOpen
                ? "rgba(56, 189, 248, 0.16)"
                : "transparent",
              border: projectsOpen
                ? "1px solid rgba(56, 189, 248, 0.35)"
                : "1px solid transparent",
              color: projectsOpen ? "#bae6fd" : "#cbd5e1",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Projeler
          </button>

          <button
            type="button"
            onClick={handleAboutClick}
            className="font-mono"
            style={{
              padding: isMobile ? "8px 14px" : "9px 18px",
              borderRadius: "999px",
              background: gunesMenuAcik
                ? "rgba(251, 191, 36, 0.15)"
                : "transparent",
              border: gunesMenuAcik
                ? "1px solid rgba(251, 191, 36, 0.35)"
                : "1px solid transparent",
              color: gunesMenuAcik ? "#fef3c7" : "#cbd5e1",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Hakkımda
          </button>

          <button
            type="button"
            onClick={handleBlogClick}
            className="font-mono"
            style={{
              padding: isMobile ? "8px 14px" : "9px 18px",
              borderRadius: "999px",
              background:
                seciliProje?.id === "blog-kumesi"
                  ? "rgba(129, 140, 248, 0.18)"
                  : "transparent",
              border:
                seciliProje?.id === "blog-kumesi"
                  ? "1px solid rgba(129, 140, 248, 0.38)"
                  : "1px solid transparent",
              color:
                seciliProje?.id === "blog-kumesi" ? "#e0e7ff" : "#cbd5e1",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Blog
          </button>
        </div>

        {/* Masaüstü Kontrol İpucu */}
        {!isMobile && (
          <p
            className="font-mono"
            style={{
              margin: 0,
              fontSize: "10px",
              letterSpacing: "0.12em",
              color: "rgba(148, 163, 184, 0.65)",
              pointerEvents: "none",
            }}
          >
            Sürükle: Döndür · Kaydır: Yakınlaş · P: Gemi Pilotu
          </p>
        )}
      </div>
    </>
  );
};

export default GalaxyHUD;
