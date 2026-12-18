import type { NextConfig } from "next";

// Si se publica en un subdirectorio (p. ej. GitHub Pages):
//   NEXT_PUBLIC_BASE_PATH=/invitation-auroritax npm run build
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
