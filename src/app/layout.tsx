import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const baloo = localFont({
  src: "./fonts/Baloo2-latin.woff2",
  variable: "--font-baloo",
  weight: "400 800",
  display: "swap",
  fallback: ["Comic Sans MS", "system-ui", "sans-serif"],
});

const fredoka = localFont({
  src: "./fonts/Fredoka-latin.woff2",
  variable: "--font-fredoka",
  weight: "300 700",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Invitación de Aurorita 🐝🌸",
  description:
    "¡Acompáñanos a celebrar con Aurorita! Presiona la flor para ver la invitación.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#8ed2ff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${baloo.variable} ${fredoka.variable}`}>
      <body>{children}</body>
    </html>
  );
}
