import React from "react";
import type { Metadata, Viewport } from "next";
import "../globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "ぼくは五目飯（旧版）",
  description: "馬場雄大の旧ポートフォリオ。新しいポートフォリオは https://portfolio-site-ver2.vercel.app/ です。",
  icons: { icon: "/favicon.svg" },
  robots: { index: false, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <html lang="ja">
      <body suppressHydrationWarning>
        <ThemeProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </ThemeProvider>
        <a
          href="https://portfolio-site-ver2.vercel.app/"
          style={{
            position: "fixed",
            right: 16,
            bottom: 16,
            zIndex: 9999,
            padding: "8px 14px",
            borderRadius: 999,
            background: "rgba(35, 32, 36, 0.85)",
            color: "#fff",
            fontSize: 12,
            textDecoration: "none",
          }}
        >
          旧版です。新しいポートフォリオはこちら →
        </a>
      </body>
    </html>
  );
}
