"use client";

import React, { useState, useEffect, Suspense, lazy, useCallback } from "react";
import { OrbitControls, Stars, Sparkles, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { db } from "../lib/firebase";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "../data/projects";
import { profileOrbits } from "../data/profileOrbits";
import { blogData } from "../data/blogs";
import CustomLoader from "./Loader";

import Gezegen from "../components/Gezegen";
import Gunes from "../components/Gunes";
import Uydu from "../components/Uydu";
import BilgiPaneli from "../components/BilgiPaneli";
import YildizKumesi from "../components/YildizKumesi";
import AsteroitKusagi from "../components/AsteroitKusagi";
import Meteor from "../components/Meteor";
import SpaceAudio from "../components/SpaceAudio";
import Minimap from "../components/Minimap";
import GalaxyHUD from "../components/GalaxyHUD";

// 🚀 LAZY LOADING: Ağır 3D modeller sadece ihtiyaç duyulduğunda / arka planda indirilir
const UzayGemisi = lazy(() => import("../components/UzayGemisi"));
const Astronot = lazy(() => import("../components/Astronot"));
const UzayIstasyonu = lazy(() => import("../components/UzayIstasyonu"));
const HaberlesmeUydusu = lazy(() => import("../components/HaberlesmeUydusu"));
const YeteneklerUydusu = lazy(() => import("../components/YeteneklerUydusu"));

interface CameraRigProps {
  isMobile: boolean;
  targetSelected: boolean;
}

function CameraRig({ isMobile, targetSelected }: CameraRigProps) {
  useFrame((state) => {
    const baseFov = isMobile ? 65 : 45;
    const targetFov = targetSelected ? (isMobile ? 60 : 35) : baseFov;
    const camera = state.camera as THREE.PerspectiveCamera;

    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.06);
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

function ProfileOrbitFallback() {
  return (
    <group>
      {profileOrbits.map((uydu) => {
        const angle = uydu.angleOffset || 0;
        const x = uydu.orbitRadius * Math.sin(angle);
        const z = uydu.orbitRadius * Math.cos(angle);
        return (
          <mesh key={uydu.id} position={[x, 0, z]}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial color={uydu.color || "#38bdf8"} transparent opacity={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}

interface Project {
  id: string; name: string; size: number; orbitRadius: number;
  orbitSpeed: number; description: string; githubUrl: string;
  liveUrl?: string;
  textureUrl: string; color: string; completionDate: string;
  imageUrl: string; readme: string; imagePosition?: string;
}

interface ProfileOrbit {
  id: string; name: string; size: number; orbitRadius: number;
  orbitSpeed: number; angleOffset: number; color: string;
  description: string; imageUrl: string; imagePosition?: string;
  links?: { name: string; url: string }[];
  skills?: Record<string, string[]>;
  email?: string;
}

interface BlogPost {
  id: string; title: string; url: string;
  publicationDate: string; excerpt: string; content: string;
}

interface BlogPanelData {
  id: string; name: string; color: string;
  description: string; imageUrl: string; imagePosition?: string;
  posts: BlogPost[];
}

type SeciliProjeData = Project | ProfileOrbit | BlogPanelData;

export default function Home() {
  const [seciliProje, setSeciliProje] = useState<SeciliProjeData | null>(null);
  const [gunesMenuAcik, setGunesMenuAcik] = useState(false);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const { collection, getDocs } = await import("firebase/firestore");
        const querySnapshot = await getDocs(collection(db, "blogPosts"));
        const posts = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as BlogPost[];
        setBlogPosts(posts);
      } catch (error) {
        console.error("Firebase Hatası:", error);
      }
    };
    getPosts();
  }, []);

  const handleGezegenClick = useCallback((projeData: Project) => {
    setSeciliProje(projeData);
    setGunesMenuAcik(false);
  }, []);

  const handleGunesClick = useCallback((event?: React.MouseEvent) => {
    event?.stopPropagation?.();
    setGunesMenuAcik((prev) => !prev);
    setSeciliProje(null);
  }, []);

  const handleUyduClick = useCallback((uyduData: ProfileOrbit) => {
    setSeciliProje(uyduData);
  }, []);

  const handleKapat = useCallback(() => {
    setSeciliProje(null);
    setGunesMenuAcik(false);
  }, []);

  const handleYildizKumesiClick = useCallback(() => {
    const mergedPosts = [...blogData.posts, ...blogPosts];
    const blogPanelData: BlogPanelData = { ...blogData.panelInfo, posts: mergedPosts };
    setSeciliProje(blogPanelData);
    setGunesMenuAcik(false);
  }, [blogPosts]);

  const guvenliMesafe = (projects.length > 0 ? Math.max(...projects.map((p) => p.orbitRadius)) : 0) + 4;
  const yildizKumesiPozisyonu: [number, number, number] = [
    Math.cos(Math.PI / 4) * -guvenliMesafe,
    0,
    Math.sin(Math.PI / 4) * guvenliMesafe,
  ];

  return (
    <main className="galaxy-viewport">
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          gl={{
            powerPreference: "high-performance",
            antialias: false,
            stencil: false,
            depth: true,
          }}
          camera={{ position: [0, 5, isMobile ? 25 : 15], fov: isMobile ? 65 : 45 }}
          onPointerMissed={handleKapat}
        >
          <color attach="background" args={["#03060f"]} />
          <fog attach="fog" args={["#03060f", 24, 95]} />

          <CameraRig isMobile={isMobile} targetSelected={Boolean(seciliProje)} />

          <Suspense fallback={<CustomLoader />}>
            <ambientLight intensity={0.48} color="#c7d2fe" />
            <pointLight
              position={[0, 0, 0]}
              intensity={260}
              color="#ffedd5"
              castShadow={true}
              shadow-mapSize={[512, 512]}
            />

            <OrbitControls enableDamping={true} maxPolarAngle={Math.PI / 1.5} />

            <AdaptiveDpr pixelated />
            <AdaptiveEvents />

            <Stars radius={100} depth={50} count={3200} factor={3.8} saturation={0.4} fade speed={0.8} />

            <Sparkles count={150} scale={60} size={2.6} speed={0.1} opacity={0.16} color="#6366f1" />
            <Sparkles count={150} scale={56} size={2.4} speed={0.1} opacity={0.16} color="#38bdf8" />
            <Sparkles count={100} scale={42} size={1.6} speed={0.18} opacity={0.26} color="#a855f7" />

            <Meteor />
            <Meteor />
            <Meteor />

            <AsteroitKusagi radius={9.5} count={350} speed={0.0004} color="#94a3b8" />
            <AsteroitKusagi radius={23} count={650} speed={0.0002} color="#64748b" />

            <YildizKumesi position={yildizKumesiPozisyonu} onClick={handleYildizKumesiClick} />

            {/* Proje Gezegenleri ve İnce Yörünge Halkaları */}
            <group visible={!gunesMenuAcik}>
              {projects.map((proje) => {
                const isSelected = seciliProje?.id === proje.id;
                const ringColor =
                  proje.color && proje.color !== "#ffffff" ? proje.color : "#38bdf8";

                return (
                  <group key={`yorunge-${proje.id}`} rotation-x={-Math.PI / 2}>
                    <mesh>
                      <ringGeometry args={[proje.orbitRadius - 0.012, proje.orbitRadius + 0.012, 96]} />
                      <meshBasicMaterial
                        color={ringColor}
                        transparent
                        opacity={isSelected ? 0.45 : 0.14}
                        side={THREE.DoubleSide}
                      />
                    </mesh>
                  </group>
                );
              })}

              {projects.map((proje) => (
                <Gezegen key={proje.id} gezegenData={proje} onGezegenClick={handleGezegenClick} />
              ))}
            </group>

            <Gunes onClick={handleGunesClick} isActive={gunesMenuAcik} />

            {/* Güneş Profil Yörüngeleri: Sadece açıldığında indirilir */}
            {gunesMenuAcik && (
              <Suspense fallback={<ProfileOrbitFallback />}>
                {profileOrbits.map((uydu) => {
                  if (uydu.id === "iletisim") {
                    return <UzayIstasyonu key={uydu.id} istasyonData={uydu} onClick={handleUyduClick} />;
                  }
                  if (uydu.id === "profil") {
                    return <Astronot key={uydu.id} astronotData={uydu} onClick={handleUyduClick} />;
                  }
                  if (uydu.id === "sosyal-medya") {
                    return <HaberlesmeUydusu key={uydu.id} uyduData={uydu} onClick={handleUyduClick} />;
                  }
                  if (uydu.id === "yetenekler") {
                    return <YeteneklerUydusu key={uydu.id} uyduData={uydu} onClick={handleUyduClick} />;
                  }
                  return <Uydu key={uydu.id} uyduData={uydu} onUyduClick={handleUyduClick} />;
                })}
              </Suspense>
            )}

            <EffectComposer multisampling={0}>
              <Bloom intensity={0.5} luminanceThreshold={0.45} luminanceSmoothing={0.9} mipmapBlur />
              <Vignette eskil={false} offset={0.15} darkness={1.05} />
            </EffectComposer>
          </Suspense>

          {/* Uzay Gemisi: Ana yükleme ekranını bloklamaz */}
          <Suspense fallback={null}>
            <UzayGemisi scale={0.5} />
          </Suspense>
        </Canvas>
      </div>

      {/* Modern Fütüristik Cam HUD */}
      <GalaxyHUD
        projects={projects}
        gunesMenuAcik={gunesMenuAcik}
        seciliProje={seciliProje}
        isMobile={isMobile}
        onSelectProject={handleGezegenClick}
        onToggleAbout={handleGunesClick}
        onOpenBlog={handleYildizKumesiClick}
        onReset={handleKapat}
      />

      {/* Yandan Açılır Frosted Obsidian Bilgi Paneli */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: seciliProje ? (isMobile ? "100%" : "35%") : "0%",
          minWidth: seciliProje && !isMobile ? "420px" : "0px",
          zIndex: 95,
          transition: "width 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
          overflow: "hidden",
          pointerEvents: seciliProje ? "auto" : "none",
        }}
      >
        {seciliProje && <BilgiPaneli proje={seciliProje} onClose={handleKapat} />}
      </div>

      <SpaceAudio />

      <Minimap
        onSelectProject={handleGezegenClick}
        selectedId={seciliProje?.id}
        isMobile={isMobile}
      />
    </main>
  );
}
