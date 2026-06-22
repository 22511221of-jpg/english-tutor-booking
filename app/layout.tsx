import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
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
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <header className="border-border/80 bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-screen-sm items-center justify-between px-4 sm:px-6">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight"
            >
              英会話 講師予約
            </Link>
            <Button
              render={<Link href="/admin" />}
              variant="outline"
              size="sm"
            >
              運営管理
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-screen-sm flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="border-border/60 mx-auto w-full max-w-screen-sm border-t px-4 py-6 sm:px-6">
          <p className="text-muted-foreground text-xs">
            © 英会話 講師予約 — デモ版
          </p>
        </footer>
      </body>
    </html>
  );
}
