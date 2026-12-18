interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Vercel Serverless Function for SAKHO115 Correspondence Dispatch (/api/contact).
 * Supports Brevo or Resend transactional REST delivery via environment secrets.
 * Returns 503 with explicit configuration instructions when unconfigured — never fabricates success.
 */
export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
    return;
  }

  let body: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      res.status(400).json({ ok: false, error: 'Invalid JSON request payload.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body as Record<string, unknown>;
  }

  // Honeypot bot guard: silently accept spam traps without triggering outbound mail
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot.length > 0) {
    res.status(200).json({ ok: true, filtered: true });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const realm = typeof body.realm === 'string' ? body.realm.trim() : 'portfolio';

  if (!name || !email || !message) {
    res.status(400).json({
      ok: false,
      error: 'Please fill in your name, email address, and message.',
    });
    return;
  }

  if (name.length > 120 || email.length > 180 || message.length > 4000) {
    res.status(400).json({ ok: false, error: 'Message exceeds maximum field length.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
    return;
  }

  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || toEmail || '';

  if ((!brevoKey && !resendKey) || !toEmail) {
    res.status(503).json({
      ok: false,
      configured: false,
      error:
        'Email delivery provider is not configured on this deployment. Add BREVO_API_KEY (or RESEND_API_KEY) and CONTACT_TO_EMAIL in environment variables.',
    });
    return;
  }

  const subject = `[SAKHO115 · ${realm}] Letter from ${name}`;
  const textBody = `From: ${name} <${email}>\nRealm: ${realm}\n\n${message}`;

  try {
    if (brevoKey) {
      const brevoResp = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': brevoKey,
        },
        body: JSON.stringify({
          sender: { name: 'SAKHO115 Correspondence', email: fromEmail },
          to: [{ email: toEmail, name: 'Ashok R.' }],
          replyTo: { name, email },
          subject,
          textContent: textBody,
        }),
      });

      if (!brevoResp.ok) {
        const detail = await brevoResp.text();
        res.status(502).json({
          ok: false,
          error: `Email delivery gateway error (${brevoResp.status}): ${detail.slice(0, 160)}`,
        });
        return;
      }

      res.status(200).json({ ok: true, provider: 'brevo' });
      return;
    }

    const resendResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!resendResp.ok) {
      const detail = await resendResp.text();
      res.status(502).json({
        ok: false,
        error: `Email delivery gateway error (${resendResp.status}): ${detail.slice(0, 160)}`,
      });
      return;
    }

    res.status(200).json({ ok: true, provider: 'resend' });
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Unexpected delivery failure.',
    });
  }
}
