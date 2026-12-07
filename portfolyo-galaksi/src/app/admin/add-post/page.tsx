// src/app/admin/add-post/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";

type AuthStatus = "checking" | "authorized" | "unauthorized";

interface StatusMessage {
  type: "success" | "error";
  text: string;
}

const AddPostPage = () => {
  const [authStatus, setAuthStatus] = useState<AuthStatus>("checking");
  const [userEmail, setUserEmail] = useState("");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [publicationDate, setPublicationDate] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const router = useRouter();

  useEffect(() => {
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAuthStatus("unauthorized");
        router.replace("/login");
        return;
      }

      if (adminEmail && user.email?.toLowerCase() !== adminEmail) {
        await signOut(auth);
        setAuthStatus("unauthorized");
        router.replace("/login");
        return;
      }

      setUserEmail(user.email ?? "");
      setAuthStatus("authorized");
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const newPost = {
      id: `post-${Date.now()}`,
      title,
      url,
      publicationDate,
      excerpt,
      content,
    };

    try {
      await addDoc(collection(db, "blogPosts"), newPost);
      setTitle("");
      setUrl("");
      setPublicationDate("");
      setExcerpt("");
      setContent("");
      setStatus({
        type: "success",
        text: "Yeni seyir defteri kaydı veritabanına başarıyla eklendi.",
      });
    } catch (e) {
      console.error("Veritabanına yazılırken hata oluştu: ", e);
      setStatus({
        type: "error",
        text: "Kayıt sırasında bir hata oluştu. Yetkilerinizi ve bağlantınızı kontrol edin.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (authStatus !== "authorized") {
    return (
      <div className="min-h-screen bg-[#03060f] text-slate-200 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-950/70 backdrop-blur-2xl p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="mx-auto mb-5 h-10 w-10 rounded-full border border-cyan-400/30 border-t-cyan-400 animate-spin" />
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            YETKİ DOĞRULANIYOR...
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Admin oturumu kontrol ediliyor.
          </p>
        </div>
      </div>
    );
  }

  const inputClassName =
    "w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15";
  const labelClassName =
    "mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400";

  return (
    <div className="min-h-screen bg-[#03060f] text-slate-100 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        {/* Üst Navigasyon ve Oturum Barı */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/75 px-5 py-3.5 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            ← Galaksiye Dön
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {userEmail && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {userEmail}
              </span>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-rose-300 transition hover:border-rose-400/50 hover:bg-rose-500/20"
            >
              Çıkış Yap
            </button>
          </div>
        </header>

        {/* Form Kartı */}
        <section className="rounded-3xl border border-white/10 bg-slate-950/75 p-6 sm:p-10 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="mb-8 border-b border-white/10 pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-400">
              ADMIN TERMINAL // SEYİR DEFTERİ
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Yeni Blog Yazısı Ekle
            </h1>
          </div>

          {status && (
            <div
              className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-400/30 bg-rose-500/10 text-rose-200"
              }`}
            >
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={labelClassName} htmlFor="title">
                Başlık
              </label>
              <input
                className={inputClassName}
                id="title"
                type="text"
                placeholder="Yazı başlığı..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClassName} htmlFor="url">
                  Yazının URL&apos;si
                </label>
                <input
                  className={inputClassName}
                  id="url"
                  type="url"
                  placeholder="https://..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClassName} htmlFor="date">
                  Yayın Tarihi
                </label>
                <input
                  className={inputClassName}
                  id="date"
                  type="text"
                  value={publicationDate}
                  onChange={(e) => setPublicationDate(e.target.value)}
                  placeholder="Örn: Aralık 2026"
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClassName} htmlFor="excerpt">
                Kısa Açıklama (Önizleme)
              </label>
              <textarea
                className={`${inputClassName} min-h-[110px] resize-y`}
                id="excerpt"
                placeholder="Kart görünümünde yer alacak kısa özet..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelClassName} htmlFor="content">
                Yazının Tam İçeriği (Markdown Destekli)
              </label>
              <textarea
                className={`${inputClassName} min-h-[260px] resize-y font-mono text-xs leading-relaxed`}
                id="content"
                placeholder="## Başlık&#10;&#10;Markdown içeriğinizi buraya yazın..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/90 to-indigo-500/90 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "KAYDEDİLİYOR..." : "YAZIYI YAYINLA"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default AddPostPage;
