// src/components/BilgiPaneli.jsx
/* eslint-disable react/prop-types */
"use client";

import Image from "next/image";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaReact,
  FaPython,
  FaFigma,
  FaGitAlt,
  FaDatabase,
  FaExternalLinkAlt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiFlutter,
  SiFirebase,
  SiDart,
  SiJavascript,
  SiCss3,
  SiHtml5,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const iconMap = {
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Instagram: <FaInstagram />,
  "X (Twitter)": <FaTwitter />,
  Flutter: <SiFlutter />,
  Dart: <SiDart />,
  React: <FaReact />,
  "Next.js": <SiNextdotjs />,
  JavaScript: <SiJavascript />,
  HTML5: <SiHtml5 />,
  CSS3: <SiCss3 />,
  Firebase: <SiFirebase />,
  Python: <FaPython />,
  "Microsoft SQL Server": <FaDatabase />,
  Firestore: <SiFirebase />,
  "Git & GitHub": <FaGitAlt />,
  "VS Code": <VscCode />,
  Figma: <FaFigma />,
};

const BilgiPaneli = ({ proje, onClose }) => {
  const [expandedPostId, setExpandedPostId] = useState(null);

  const handleToggleExpand = (postId) => {
    setExpandedPostId(expandedPostId === postId ? null : postId);
  };

  if (!proje) {
    return null;
  }

  const accentColor =
    proje.color && proje.color !== "#ffffff" ? proje.color : "#38bdf8";

  if (proje.loading) {
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(6, 10, 22, 0.88)",
          backdropFilter: "blur(28px) saturate(150%)",
          color: "#94a3b8",
        }}
        className="font-mono text-xs uppercase tracking-widest"
      >
        Veriler yükleniyor...
      </div>
    );
  }

  const animasyonStili = (delay) => ({
    animation: `fadeInUp 0.45s ${delay}s both ease-out`,
  });

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "rgba(6, 10, 22, 0.86)",
        backdropFilter: "blur(28px) saturate(150%)",
        borderLeft: "1px solid rgba(255, 255, 255, 0.09)",
        boxShadow: `-20px 0 60px rgba(0, 0, 0, 0.65), inset 1px 0 0 rgba(255, 255, 255, 0.06)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "2rem 2.25rem",
          height: "100%",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          color: "#e2e8f0",
          position: "relative",
        }}
      >
        {/* Üst ince tarama çizgisi */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "1px",
            background: `linear-gradient(to right, transparent, ${accentColor}, transparent)`,
            animation: "scanline 1.1s ease-out",
          }}
        />

        {/* Kapat Butonu */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Paneli kapat"
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#94a3b8",
            cursor: "pointer",
            fontSize: "1.25rem",
            zIndex: 10,
            transition: "all 0.2s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
            e.currentTarget.style.color = "#94a3b8";
          }}
        >
          &times;
        </button>

        {/* Görsel */}
        {proje.imageUrl && (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: proje.id === "profil" ? "18rem" : "12.5rem",
              marginTop: "1.75rem",
              marginBottom: "1.75rem",
              borderRadius: "1rem",
              overflow: "hidden",
              backgroundColor: "rgba(3, 6, 15, 0.7)",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
              animation: "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
              flexShrink: 0,
            }}
          >
            <Image
              src={proje.imageUrl}
              alt={`${proje.name} görseli`}
              fill
              style={{
                objectFit: "cover",
                objectPosition: proje.imagePosition || "center 25%",
              }}
            />
          </div>
        )}

        {/* Başlık ve Tarih */}
        <div
          style={{
            ...animasyonStili(0.1),
            paddingBottom: "1rem",
            paddingTop: proje.imageUrl ? 0 : "1.5rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {proje.completionDate && (
            <p
              className="font-mono"
              style={{
                fontSize: "11px",
                color: accentColor,
                fontWeight: 500,
                marginBottom: "0.45rem",
                textTransform: "uppercase",
                letterSpacing: "0.18em",
              }}
            >
              {proje.completionDate}
            </p>
          )}
          <h2
            className="font-display"
            style={{
              fontSize: "2.1rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "#f8fafc",
              margin: 0,
            }}
          >
            {proje.name}
          </h2>
        </div>

        {/* Açıklama */}
        <p
          style={{
            color: "#cbd5e1",
            fontSize: "0.98rem",
            lineHeight: 1.75,
            marginTop: "1.25rem",
            fontWeight: 400,
            ...animasyonStili(0.15),
          }}
        >
          {proje.description}
        </p>

        <hr
          style={{
            borderColor: "rgba(255, 255, 255, 0.07)",
            margin: "1.75rem 0",
            ...animasyonStili(0.2),
          }}
        />

        <div style={{ ...animasyonStili(0.25) }}>
          {/* Blog Yazıları */}
          {proje.posts && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {proje.posts.map((post) => (
                <article
                  key={post.id}
                  style={{
                    padding: "1.25rem",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    borderRadius: "1rem",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <p
                    className="font-mono"
                    style={{
                      fontSize: "11px",
                      color: accentColor,
                      margin: "0 0 0.4rem 0",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {post.publicationDate}
                  </p>
                  <h4
                    className="font-display"
                    style={{
                      margin: 0,
                      fontWeight: 700,
                      fontSize: "1.15rem",
                      color: "#f8fafc",
                    }}
                  >
                    {post.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "#cbd5e1",
                      margin: "0.6rem 0 0 0",
                      lineHeight: 1.65,
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "0.9rem" }}>
                    <button
                      type="button"
                      onClick={() => handleToggleExpand(post.id)}
                      className="font-mono"
                      style={{
                        background: "rgba(56, 189, 248, 0.1)",
                        border: "1px solid rgba(56, 189, 248, 0.25)",
                        borderRadius: "999px",
                        color: "#bae6fd",
                        cursor: "pointer",
                        padding: "0.35rem 0.85rem",
                        fontSize: "11px",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {expandedPostId === post.id ? "Kapat" : "Devamını Oku"}
                    </button>

                    {post.url && (
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono"
                        style={{
                          fontSize: "11px",
                          color: "#94a3b8",
                          textDecoration: "none",
                        }}
                      >
                        Kaynağa Git ↗
                      </a>
                    )}
                  </div>

                  {expandedPostId === post.id && (
                    <div
                      className="prose prose-invert max-w-none"
                      style={{
                        marginTop: "1.25rem",
                        paddingTop: "1rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        fontSize: "0.92rem",
                        lineHeight: 1.7,
                      }}
                    >
                      <ReactMarkdown>{post.content}</ReactMarkdown>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {/* Proje Notları */}
          {proje.readme && (
            <div style={{ marginBottom: "1.75rem" }}>
              <h3
                className="font-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                Proje Notları
              </h3>
              <code
                className="font-mono"
                style={{
                  display: "block",
                  backgroundColor: "rgba(2, 6, 16, 0.7)",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  color: "#cbd5e1",
                  padding: "1.1rem 1.25rem",
                  borderRadius: "0.85rem",
                  whiteSpace: "pre-wrap",
                  fontSize: "0.85rem",
                  lineHeight: 1.65,
                }}
              >
                {proje.readme}
              </code>
            </div>
          )}

          {/* Sosyal Bağlantılar */}
          {proje.links && (
            <div style={{ marginBottom: "1.75rem" }}>
              <h3
                className="font-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: "0.85rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                Bağlantılar
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                {proje.links.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      color: "#e2e8f0",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      padding: "0.6rem 1rem",
                      borderRadius: "0.75rem",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      transition: "all 0.2s ease",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                      e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.04)";
                      e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                    }}
                  >
                    <span style={{ fontSize: "1.1rem" }}>{iconMap[link.name]}</span>
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Yetenekler */}
          {proje.skills && (
            <div style={{ marginBottom: "2.5rem" }}>
              <h3
                className="font-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: "1rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                Kullanılan Teknolojiler
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {Object.entries(proje.skills).map(([category, skills]) => (
                  <div key={category}>
                    <h4
                      className="font-mono"
                      style={{
                        fontWeight: 500,
                        color: "#64748b",
                        marginBottom: "0.6rem",
                        fontSize: "10px",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {category}
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                      {skills.map((skill) => (
                        <div
                          key={skill}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.45rem",
                            fontSize: "0.95rem",
                            color: "#f1f5f9",
                            backgroundColor: "rgba(255, 255, 255, 0.04)",
                            padding: "0.45rem 0.85rem",
                            borderRadius: "10px",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          {iconMap[skill]}
                          <span style={{ fontSize: "0.82rem", fontWeight: 500 }}>
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* E-Posta */}
          {proje.email && (
            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                className="font-mono"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#94a3b8",
                  marginBottom: "0.6rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                E-Posta
              </h3>
              <a
                href={`mailto:${proje.email}`}
                style={{
                  color: accentColor,
                  textDecoration: "none",
                  fontWeight: 600,
                  borderBottom: `1px solid ${accentColor}`,
                  paddingBottom: "2px",
                }}
              >
                {proje.email}
              </a>
            </div>
          )}
        </div>

        <div style={{ flexGrow: 1 }} />

        {/* Alt CTA Butonları */}
        {(proje.liveUrl || proje.githubUrl) && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              marginTop: "1.5rem",
              paddingBottom: "1rem",
            }}
          >
            {proje.liveUrl && (
              <a
                href={proje.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  background: "linear-gradient(135deg, #38bdf8, #6366f1)",
                  color: "#03060f",
                  fontWeight: 700,
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  padding: "0.95rem 1.2rem",
                  borderRadius: "0.85rem",
                  textDecoration: "none",
                  boxShadow: "0 10px 30px rgba(56, 189, 248, 0.22)",
                  transition: "transform 0.2s ease, filter 0.2s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.filter = "brightness(1.08)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.filter = "brightness(1)";
                }}
              >
                <FaExternalLinkAlt style={{ fontSize: "0.85rem" }} />
                Canlı Siteyi Aç
              </a>
            )}

            {proje.githubUrl && (
              <a
                href={proje.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.05)",
                  color: "#f1f5f9",
                  fontWeight: 600,
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  padding: "0.95rem 1.2rem",
                  borderRadius: "0.85rem",
                  textDecoration: "none",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  transition: "all 0.2s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
                }}
              >
                <FaGithub style={{ fontSize: "1.05rem" }} />
                Kaynak Kodunu İncele
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BilgiPaneli;
