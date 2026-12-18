/**
 * Prefija rutas locales con NEXT_PUBLIC_BASE_PATH cuando la app se exporta
 * para un subdirectorio (por ejemplo GitHub Pages:
 * https://usuario.github.io/invitation-auroritax/).
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
