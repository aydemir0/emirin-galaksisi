"use client";

import React, { useState, useEffect, useRef } from "react";

export default function SpaceAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscillatorsRef = useRef([]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!isPlaying) {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, ctx.currentTime);
      filter.connect(ctx.destination);

      const freqs = [55, 110, 164.81, 220, 329.63];

      freqs.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(Math.random() * 8 - 4, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(filter);
        osc.start();

        oscillatorsRef.current.push({ osc, gain });
      });
      setIsPlaying(true);
    } else {
      const ctx = audioCtxRef.current;
      oscillatorsRef.current.forEach(({ osc, gain }) => {
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
        setTimeout(() => {
          try {
            osc.stop();
          } catch {
            // already stopped
          }
        }, 850);
      });
      oscillatorsRef.current = [];
      setIsPlaying(false);
    }
  };

  const bars = [0, 0.2, 0.4, 0.15];

  return (
    <button
      type="button"
      onClick={toggleAudio}
      style={{
        position: "fixed",
        bottom: "22px",
        left: "24px",
        zIndex: 88,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "9px 14px",
        borderRadius: "999px",
        background: "rgba(6, 10, 22, 0.78)",
        border: isPlaying
          ? "1px solid rgba(56, 189, 248, 0.35)"
          : "1px solid rgba(255, 255, 255, 0.1)",
        color: isPlaying ? "#bae6fd" : "#94a3b8",
        backdropFilter: "blur(20px)",
        boxShadow: isPlaying
          ? "0 10px 30px rgba(0, 0, 0, 0.45), 0 0 18px rgba(56, 189, 248, 0.15)"
          : "0 10px 30px rgba(0, 0, 0, 0.45)",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "flex-end",
          gap: "2.5px",
          height: "12px",
        }}
      >
        {bars.map((delay, idx) => (
          <span
            key={idx}
            style={{
              width: "2.5px",
              height: isPlaying ? "12px" : "4px",
              borderRadius: "2px",
              background: isPlaying ? "#38bdf8" : "#64748b",
              transformOrigin: "bottom",
              animation: isPlaying
                ? `eqBar 0.9s ${delay}s ease-in-out infinite`
                : "none",
              transition: "height 0.2s ease, background 0.2s ease",
            }}
          />
        ))}
      </span>

      <span
        className="font-mono"
        style={{
          fontSize: "10px",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        {isPlaying ? "AUDIO · ON" : "AUDIO · OFF"}
      </span>
    </button>
  );
}
