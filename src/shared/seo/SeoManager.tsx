import React, { useEffect } from 'react';
import { useIntroController } from '../intro/IntroController';
import { useWorldModeController } from '../world/WorldModeController';
import { buildAbsoluteUrl, SITE_CONFIG } from './siteConfig';

interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  schemaType: 'WebPage' | 'ProfilePage' | 'CollectionPage' | 'ContactPage';
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string | null
): void {
  if (typeof document === 'undefined') return;
  const selector = `meta[${attribute}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    if (existing) existing.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('content', content);
    return;
  }

  const meta = document.createElement('meta');
  meta.setAttribute(attribute, key);
  meta.setAttribute('content', content);
  document.head.appendChild(meta);
}

function upsertCanonicalLink(href: string | null): void {
  if (typeof document === 'undefined') return;
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!href) {
    if (existing) existing.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('href', href);
    return;
  }

  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

function upsertJsonLd(id: string, payload: Record<string, unknown>): void {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

/**
 * Synchronizes document title, meta description, Open Graph, Twitter Card, conditional
 * canonical link, and Schema.org JSON-LD per active route/realm without duplicating SSR tags.
 */
export const SeoManager: React.FC = () => {
  const { stage } = useIntroController();
  const { mode } = useWorldModeController();

  useEffect(() => {
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    let routeMeta: RouteSeoMeta = {
      path: '/',
      title: "SAKHO115 — Skeleton, Blood & Roses | Ashok's Personal Portfolio",
      description:
        'Enter SAKHO115, a cinematic dual-world portfolio exploring creativity, engineering, artificial intelligence, cybersecurity, research and the work of Ashok R., known as Sakho.',
      schemaType: 'WebPage',
    };

    if (stage === 'story') {
      routeMeta = {
        path: '/story',
        title: 'The Boy Who Built A Second World — Ashok R. | SAKHO115',
        description:
          'An unfinished chronicle of curiosity, ambition, and becoming by Ashok R. (Sakho115) — from early experiments and Discord communities to engineering and AI.',
        schemaType: 'ProfilePage',
      };
    } else if (stage === 'observatory') {
      routeMeta = {
        path: '/skeleton/observatory',
        title: 'The Neural Cosmos — 3D Observatory | SAKHO115',
        description:
          'Explore the interactive Three.js Neural Cosmos observatory featuring the crowned neural skull and twelve orbiting project globes including BLACKWALL, TRACE, MIRROR, and NexaVerse.',
        schemaType: 'CollectionPage',
      };
    } else if (stage === 'world-selection') {
      routeMeta = {
        path: '/choose-world',
        title: 'Choose Your World — Human or Skeleton | SAKHO115',
        description:
          'Select between the warm creative studio of Ashok R. in Human World or the systems, AI security, and research archive in Skeleton World.',
        schemaType: 'WebPage',
      };
    } else if (stage === 'world-active' && (pathname === '/contact' || hash === '#/contact')) {
      routeMeta = {
        path: '/contact',
        title: 'Correspondence & Convergence — Ashok R. | SAKHO115',
        description:
          'Reach out to Ashok R. (Sakho115) for systems engineering collaboration, AI security research, and interactive creative web technology.',
        schemaType: 'ContactPage',
      };
    } else if (stage === 'world-active' && mode === 'skeleton') {
      routeMeta = {
        path: '/skeleton',
        title: 'Skeleton World — AI Security, Systems & Research | SAKHO115',
        description:
          'Technical archive of Ashok R. (Sakho115): AI guardrails (BLACKWALL), crypto risk graph investigation (TRACE), XADEN, NexaVerse, research tracks, and engineering milestones.',
        schemaType: 'CollectionPage',
      };
    } else if (stage === 'world-active' && mode === 'human') {
      routeMeta = {
        path: '/human',
        title: 'Human World — Creative Studio & Reflections | Ashok R. · SAKHO115',
        description:
          'Step into the Human World studio of Ashok R.: music and guitar, reading, graphite sketches, cardistry, Mechanical Equilibrium, and personal reflections.',
        schemaType: 'ProfilePage',
      };
    }

    document.title = routeMeta.title;

    const canonicalUrl = buildAbsoluteUrl(routeMeta.path);
    const ogImageAbsolute = buildAbsoluteUrl(SITE_CONFIG.ogImagePath) ?? SITE_CONFIG.ogImagePath;

    upsertMetaTag('name', 'description', routeMeta.description);
    upsertMetaTag('name', 'author', `${SITE_CONFIG.authorName} (${SITE_CONFIG.authorHandle})`);
    upsertCanonicalLink(canonicalUrl);

    // Open Graph & Twitter/X Cards
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', SITE_CONFIG.siteName);
    upsertMetaTag('property', 'og:title', routeMeta.title);
    upsertMetaTag('property', 'og:description', routeMeta.description);
    upsertMetaTag('property', 'og:image', ogImageAbsolute);
    upsertMetaTag('property', 'og:image:width', String(SITE_CONFIG.ogImageWidth));
    upsertMetaTag('property', 'og:image:height', String(SITE_CONFIG.ogImageHeight));
    upsertMetaTag('property', 'og:image:alt', SITE_CONFIG.ogImageAlt);
    upsertMetaTag('property', 'og:url', canonicalUrl);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', routeMeta.title);
    upsertMetaTag('name', 'twitter:description', routeMeta.description);
    upsertMetaTag('name', 'twitter:image', ogImageAbsolute);

    // Schema.org Structured Data Graph (verified facts only)
    const graphItems: Record<string, unknown>[] = [
      {
        '@type': 'Person',
        '@id': canonicalUrl ? `${SITE_CONFIG.siteUrl}/#person` : '#person',
        name: SITE_CONFIG.authorName,
        alternateName: ['Sakho', 'Sakho115'],
        description:
          'Information Technology undergraduate at P.A. College of Engineering and Technology building AI security concepts, graph investigations, and interactive web architecture.',
        sameAs: [SITE_CONFIG.socialProfiles.github, SITE_CONFIG.socialProfiles.instagram],
        ...(SITE_CONFIG.siteUrl ? { url: SITE_CONFIG.siteUrl } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': canonicalUrl ? `${SITE_CONFIG.siteUrl}/#website` : '#website',
        name: SITE_CONFIG.siteName,
        description: routeMeta.description,
        inLanguage: 'en',
        ...(SITE_CONFIG.siteUrl ? { url: SITE_CONFIG.siteUrl } : {}),
      },
      {
        '@type': routeMeta.schemaType,
        name: routeMeta.title,
        description: routeMeta.description,
        ...(canonicalUrl ? { url: canonicalUrl } : {}),
      },
    ];

    if (stage === 'observatory' || (stage === 'world-active' && mode === 'skeleton')) {
      graphItems.push({
        '@type': 'ItemList',
        name: 'SAKHO115 Project Vault',
        itemListElement: [
          {
            '@type': 'SoftwareApplication',
            position: 1,
            name: 'BLACKWALL — AI Security Firewall',
            applicationCategory: 'SecurityApplication',
            description:
              'An AI security firewall concept designed to protect AI systems and agentic applications from prompt injection, adversarial context and sensitive-data exposure.',
          },
          {
            '@type': 'SoftwareApplication',
            position: 2,
            name: 'TRACE — Targeted Risk Analysis and Crypto Evidence',
            applicationCategory: 'SecurityApplication',
            description:
              'Targeted blockchain investigation architecture combining PostgreSQL/Apache AGE, NetworkX, dynamic graph learning, and explainable risk scoring.',
          },
          {
            '@type': 'SoftwareApplication',
            position: 3,
            name: 'LUVION Portal',
            applicationCategory: 'WebApplication',
            description:
              'Internship and credential verification portal integrating certificate lookups, Google Sheets registry, and Brevo transactional dispatch.',
          },
        ],
      });
    }

    upsertJsonLd('sakho-structured-data', {
      '@context': 'https://schema.org',
      '@graph': graphItems,
    });
  }, [stage, mode]);

  return null;
};

export default SeoManager;
