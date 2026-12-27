import {Capacitor} from '@capacitor/core';

const CUSTOM_API_BASE_KEY = 'is_draft_studio_custom_api_base_v1';

export class ApiConnectionError extends Error {
  readonly isConnectionError = true;
  readonly targetUrl: string;

  constructor(message: string, targetUrl: string) {
    super(message);
    this.name = 'ApiConnectionError';
    this.targetUrl = targetUrl;
  }
}

export function isNativeAndroidApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function getCustomApiBaseUrl(): string {
  try {
    return (localStorage.getItem(CUSTOM_API_BASE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function setCustomApiBaseUrl(rawUrl: string): string {
  const cleaned = rawUrl.trim().replace(/\/+$/, '');
  if (!cleaned) {
    clearCustomApiBaseUrl();
    return '';
  }
  const normalized = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  try {
    localStorage.setItem(CUSTOM_API_BASE_KEY, normalized);
  } catch {
    // Ignore storage error
  }
  return normalized;
}

export function clearCustomApiBaseUrl(): void {
  try {
    localStorage.removeItem(CUSTOM_API_BASE_KEY);
  } catch {
    // Ignore storage error
  }
}

export function getApiBaseUrl(): string {
  const override = getCustomApiBaseUrl();
  if (override) return override.replace(/\/+$/, '');
  const envBase = (import.meta.env.VITE_API_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  return envBase;
}

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  return base ? `${base}${normalizedPath}` : normalizedPath;
}

function isPreviewAuthUrl(url: string): boolean {
  return /ais-(?:pre|dev)-[^/]+\.run\.app/i.test(url);
}

/**
 * In the packaged Android APK, default to the pre-installed Offline IS-Code Library
 * unless the user has explicitly configured a public (non-preview) server URL.
 */
export function shouldDefaultToOfflineEngine(): boolean {
  if (!isNativeAndroidApp()) return false;
  const custom = getCustomApiBaseUrl();
  if (custom && !isPreviewAuthUrl(custom)) return false;
  return true;
}

export async function testBackendHealth(baseUrl: string): Promise<{
  ok: boolean;
  message: string;
}> {
  const cleaned = baseUrl.trim().replace(/\/+$/, '');
  if (!cleaned) {
    return {ok: false, message: 'Enter your published Cloud Run web app URL.'};
  }
  const normalized = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  const target = `${normalized}/api/health`;

  try {
    const res = await fetch(target, {
      method: 'GET',
      headers: {Accept: 'application/json'},
    });
    const contentType = res.headers.get('content-type') || '';
    if (
      res.url.includes('accounts.google.com') ||
      !contentType.includes('application/json')
    ) {
      return {
        ok: false,
        message:
          'This URL redirected to Google sign-in instead of the public API. Use your Published Cloud Run URL (public access enabled).',
      };
    }
    const data = (await res.json()) as {ok?: boolean};
    if (res.ok && data?.ok) {
      return {ok: true, message: 'Connected to IS-Draft Studio server.'};
    }
    return {
      ok: false,
      message: `Server responded with status ${res.status}.`,
    };
  } catch {
    return {
      ok: false,
      message:
        'Could not reach that server URL. Confirm the app is published with public access and your phone has internet connectivity.',
    };
  }
}

export async function postJsonApi<T>(path: string, body: unknown): Promise<T> {
  const target = apiUrl(path);

  let response: Response;
  try {
    response = await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    const hint = isPreviewAuthUrl(target)
      ? 'The AI Studio preview URL requires Google login and cannot be called from an installed Android APK. Publish the app in AI Studio to get a public Cloud Run URL, then enter it below.'
      : `Could not reach the backend server (${target}). Check your internet connection or update the Published Server URL below.`;
    throw new ApiConnectionError(hint, target);
  }

  const contentType = response.headers.get('content-type') || '';
  if (
    response.url.includes('accounts.google.com') ||
    !contentType.includes('application/json')
  ) {
    const hint = isPreviewAuthUrl(target)
      ? 'This APK is pointing to the private AI Studio preview URL, which redirects to Google sign-in. Publish your app in AI Studio to get a public URL, then paste that URL below.'
      : `The server at ${target} returned a web page instead of JSON data. Verify that you entered your Published Cloud Run App URL.`;
    throw new ApiConnectionError(hint, target);
  }

  const payload = (await response.json()) as T & {error?: string};
  if (!response.ok) {
    throw new Error(
      payload?.error || `Request failed with status ${response.status}`
    );
  }
  return payload;
}
