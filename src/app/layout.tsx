import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nades Hub — Utilitárias de CS2",
  description: "Encontre, aprenda e compartilhe utilitárias de Counter-Strike 2.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
