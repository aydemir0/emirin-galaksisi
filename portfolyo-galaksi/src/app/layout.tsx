// src/app/layout.tsx
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammed Emir Aydın | İnteraktif 3D Portfolyo",
  description: "Muhammed Emir Aydın'ın Next.js ve React Three Fiber ile oluşturulmuş interaktif 3D portfolyosu. Gezegenleri keşfedin, projeleri inceleyin ve uzayda bir yolculuğa çıkın.",
  keywords: ["Muhammed Emir Aydın", "Emir Aydın", "Portfolyo", "3D Portfolio", "React Three Fiber", "Next.js", "Kütahya Dumlupınar Üniversitesi", "Bilgisayar Mühendisliği", "Yazılımcı Portfolyosu", "Geliştirici Blogu", "Teknoloji Yazıları", "Okul Projeleri", "Yapay Zeka Projeleri", "Web Geliştirme", "Frontend Geliştirici", "Backend Geliştirici", "Fullstack Geliştirici", "JavaScript", "TypeScript", "React", "Node.js", "Firebase", "MongoDB", "Express.js", "HTML5", "CSS3", "Sass", "Tailwind CSS", "Bootstrap", "GitHub", "GitLab", "Projelerim", "Yeteneklerim", "Deneyimlerim", "Üniversite Öğrencisi", "Stajyer", "Yazılım Mühendisliği", "Teknoloji Meraklısı", "Kodlama", "Programlama", "Yazılım Geliştirme", "Web Tasarımı", "Kariyer", "CV", "Özgeçmiş", "İş Başvurusu", "Freelance Geliştirici", "Danışmanlık", "Eğitim", "Teknoloji Haberleri", "Yapay Zeka Haberleri", "Makine Öğrenimi", "Derin Öğrenme", "Veri Bilimi", "Algoritmalar", "Veri Yapıları", "Yazılım Testi", "Sürüm Kontrolü", "İletişim"],

  openGraph: {
    title: "Muhammed Emir Aydın | İnteraktif 3D Portfolyo",
    description: "Gezegenleri keşfedin, projeleri inceleyin ve uzayda bir yolculuğa çıkın.",
    url: 'https://emirin-galaksisi.vercel.app',
    siteName: "Emir'in Galaksisi",
    images: [
      {
        url: 'https://emirin-galaksisi.vercel.app/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'tr_TR',
    type: 'website',
  },

  verification: {
    google: 'tnDxhFduUeVAFNQnjWrGZg4rAsS2RTWCsOtRskudI1o',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-[#03060f] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
