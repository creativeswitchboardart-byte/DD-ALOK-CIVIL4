/**
 * Resolves backend API URLs so the web app uses same-origin relative paths
 * while packaged Android APK builds route API requests to the live server URL
 * configured via VITE_API_BASE_URL at build time.
 */
export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
  return base ? `${base}${normalizedPath}` : normalizedPath;
}
