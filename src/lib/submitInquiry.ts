export type DeliveredVia = 'email' | 'pending_activation' | 'recorded';

export interface SubmitResult {
  ok: true;
  referenceId: string;
  deliveredVia: DeliveredVia;
}

export interface SubmitError {
  ok: false;
  error: string;
  fieldErrors?: Record<string, string>;
}

function generateClientReference(prefix: 'INQ' | 'SUP'): string {
  const bytes = new Uint8Array(4);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 4; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${hex}`;
}

function normalizeDeliveredVia(value: unknown): DeliveredVia {
  if (value === 'email') return 'email';
  if (value === 'pending_activation') return 'pending_activation';
  return 'recorded';
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function sendDirectViaFormSubmit(
  recipientEmail: string,
  referenceId: string,
  subject: string,
  replyTo: string,
  fields: Record<string, string>
): Promise<SubmitResult | null> {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`;
  try {
    const response = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Reference: referenceId,
          ...fields,
          _subject: subject,
          _replyto: replyTo,
          _template: 'table',
          _captcha: 'false',
        }),
      },
      12000
    );

    if (!response.ok) return null;
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;

    const data = (await response.json()) as {
      success?: boolean | string;
      message?: string;
    };
    if (data.success === true || data.success === 'true') {
      return { ok: true, referenceId, deliveredVia: 'email' };
    }
    if (typeof data.message === 'string' && data.message.toLowerCase().includes('activat')) {
      return { ok: true, referenceId, deliveredVia: 'pending_activation' };
    }
    return null;
  } catch {
    return null;
  }
}

interface SubmitOptions {
  apiEndpoint: '/api/contact' | '/api/support';
  prefix: 'INQ' | 'SUP';
  recipientEmail: string;
  apiPayload: Record<string, unknown>;
  fallbackSubject: string;
  fallbackReplyTo: string;
  fallbackFields: Record<string, string>;
}

/**
 * Attempts the Express backend first (for rate limiting, server-side SMTP/Resend,
 * and server-side inquiry logging). If the backend route is unavailable (for example
 * on static hosting, cold starts, or non-JSON proxy errors), seamlessly falls back
 * to FormSubmit's CORS-enabled HTTPS endpoint so visitors never hit a dead form.
 */
export async function submitFormInquiry(
  options: SubmitOptions
): Promise<SubmitResult | SubmitError> {
  let shouldFallbackToDirect = false;

  try {
    const response = await fetchWithTimeout(
      options.apiEndpoint,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(options.apiPayload),
      },
      12000
    );

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (isJson) {
      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        deliveredVia?: unknown;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      // Respect real backend validation or rate-limit responses directly
      if (response.status === 400 || response.status === 429) {
        return {
          ok: false,
          error: data.error || 'Please check your details and try again.',
          fieldErrors: data.fieldErrors,
        };
      }

      if (response.ok && data.ok && data.referenceId) {
        return {
          ok: true,
          referenceId: data.referenceId,
          deliveredVia: normalizeDeliveredVia(data.deliveredVia),
        };
      }

      // 5xx JSON error -> allow direct fallback
      shouldFallbackToDirect = response.status >= 500 || response.status === 404 || response.status === 405;
      if (!shouldFallbackToDirect) {
        return {
          ok: false,
          error: data.error || 'Unable to submit your inquiry right now. Please try again.',
          fieldErrors: data.fieldErrors,
        };
      }
    } else {
      // Static server / proxy returned HTML (e.g. 404, 405, 502, 503) -> use direct fallback
      shouldFallbackToDirect = true;
    }
  } catch {
    // Network interruption or timeout reaching /api/* -> use direct fallback
    shouldFallbackToDirect = true;
  }

  if (shouldFallbackToDirect) {
    const clientRef = generateClientReference(options.prefix);
    const directResult = await sendDirectViaFormSubmit(
      options.recipientEmail,
      clientRef,
      `[MNPixels ${options.prefix === 'INQ' ? 'Inquiry' : 'Support'} ${clientRef}] ${options.fallbackSubject}`,
      options.fallbackReplyTo,
      options.fallbackFields
    );
    if (directResult) {
      return directResult;
    }
  }

  return {
    ok: false,
    error: `We could not deliver your inquiry automatically right now. Please email us directly at ${options.recipientEmail}.`,
  };
}
