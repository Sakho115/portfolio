import { SITE_CONFIG } from '../seo/siteConfig';

export interface CorrespondencePayload {
  name: string;
  email: string;
  message: string;
  /** Hidden honeypot trap field — expected empty for legitimate submissions. */
  website: string;
  realm: 'human' | 'skeleton';
}

export type CorrespondenceResult =
  | {
      status: 'sent';
      provider: string;
    }
  | {
      status: 'unconfigured';
      detail: string;
    }
  | {
      status: 'error';
      detail: string;
    };

let lastDispatchAt = 0;

/**
 * Validates and submits portfolio correspondence to a configured destination
 * (`VITE_CONTACT_ENDPOINT` or Vercel `/api/contact`).
 * Never fabricates successful delivery when email environment configuration is absent.
 */
export async function dispatchCorrespondence(
  payload: CorrespondencePayload
): Promise<CorrespondenceResult> {
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim();
  const cleanMessage = payload.message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return {
      status: 'error',
      detail: 'Please fill in your name, email address, and message.',
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return {
      status: 'error',
      detail: 'Please provide a valid email address so a reply can reach you.',
    };
  }

  // Client-side rate limit guard to prevent accidental burst submissions
  const now = Date.now();
  if (now - lastDispatchAt < 8000) {
    return {
      status: 'error',
      detail: 'Please wait a few seconds before sending another transmission.',
    };
  }

  // Honeypot spam filter
  if (payload.website.trim().length > 0) {
    lastDispatchAt = now;
    return { status: 'sent', provider: 'filtered' };
  }

  const endpoint = SITE_CONFIG.contactEndpoint || '/api/contact';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        website: payload.website,
        realm: payload.realm,
      }),
    });

    if (response.ok) {
      lastDispatchAt = now;
      const json = (await response.json().catch(() => ({}))) as { provider?: string };
      return { status: 'sent', provider: json.provider || 'configured-endpoint' };
    }

    const bodyText = await response.text();
    let parsed: { configured?: boolean; error?: string } = {};
    try {
      parsed = JSON.parse(bodyText) as { configured?: boolean; error?: string };
    } catch {
      // Static Vite preview / non-serverless host returns HTML 404 or 405
    }

    if (response.status === 503 || response.status === 404 || response.status === 405 || parsed.configured === false) {
      return {
        status: 'unconfigured',
        detail:
          parsed.error ||
          'No live email delivery endpoint is configured in this runtime yet. Set VITE_CONTACT_ENDPOINT or Vercel BREVO_API_KEY / RESEND_API_KEY + CONTACT_TO_EMAIL in environment variables.',
      };
    }

    return {
      status: 'error',
      detail:
        parsed.error ||
        `Delivery endpoint responded with HTTP ${response.status}. Please try again or reach out via GitHub.`,
    };
  } catch {
    return {
      status: 'unconfigured',
      detail:
        'Correspondence delivery requires an active /api/contact serverless function on Vercel (BREVO_API_KEY / RESEND_API_KEY + CONTACT_TO_EMAIL) or VITE_CONTACT_ENDPOINT.',
    };
  }
}
