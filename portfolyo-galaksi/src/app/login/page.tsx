// src/app/login/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/admin/add-post");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/admin/add-post");
    } catch (e) {
      console.error("Giriş hatası:", e);
      setError("E-posta veya şifre yanlış. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15";
  const labelClassName =
    "mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400";

  return (
    <div className="min-h-screen bg-[#03060f] text-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/75 p-8 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400">
            KAPTAN KÖŞKÜ // AUTH
          </span>
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 transition hover:text-cyan-300"
          >
            ← Galaksiye Dön
          </Link>
        </div>

        <h1 className="mb-2 font-display text-3xl font-bold tracking-tight text-white">
          Admin Girişi
        </h1>
        <p className="mb-7 text-sm text-slate-400">
          Seyir defterine yeni yazı eklemek için yönetici hesabınızla doğrulama yapın.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className={labelClassName} htmlFor="email">
              E-posta
            </label>
            <input
              className={inputClassName}
              id="email"
              type="email"
              placeholder="admin@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className={labelClassName} htmlFor="password">
              Şifre
            </label>
            <input
              className={inputClassName}
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/90 to-indigo-500/90 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "DOĞRULANIYOR..." : "GİRİŞ YAP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
