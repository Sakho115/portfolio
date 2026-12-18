/**
 * Central Production Release & SEO Configuration for SAKHO115.
 * Production canonical origin must be provided via VITE_SITE_URL at build/release time.
 * Never fabricates or hardcodes an unverified placeholder domain in live HTML or JSON-LD.
 */

export function normalizeSiteUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed.includes('YOUR_DOMAIN') || trimmed.includes('example.com')) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return `${parsed.origin}${parsed.pathname === '/' ? '' : parsed.pathname}`.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export const SITE_CONFIG = {
  siteName: 'SAKHO115 — Skeleton, Blood & Roses',
  authorName: 'Ashok R.',
  authorHandle: 'Sakho115',
  siteUrl: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  ogImagePath: '/assets/generated/transformation-split.jpg',
  ogImageWidth: 1376,
  ogImageHeight: 768,
  ogImageAlt: 'SAKHO115 dual-world portrait contrasting Human Sakho and Hooded Skeleton Sakho',
  socialProfiles: {
    github: 'https://github.com/Sakho115',
    instagram: 'https://instagram.com/stxr.light.11',
  },
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
} as const;

export function buildAbsoluteUrl(path: string): string | null {
  if (!SITE_CONFIG.siteUrl) return null;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
}
