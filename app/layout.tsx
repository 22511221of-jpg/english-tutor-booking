import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "英会話 講師予約",
  description: "オンライン英会話の講師予約アプリ",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-screen-sm items-center justify-between px-4 py-3">
            <Link href="/" className="text-base font-bold text-slate-900">
              英会話 講師予約
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              運営管理
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-screen-sm flex-1 px-4 py-5">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-screen-sm px-4 py-6 text-center text-xs text-slate-400">
          © 英会話 講師予約 — デモ版
        </footer>
      </body>
    </html>
  );
}
