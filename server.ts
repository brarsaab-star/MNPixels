import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import nodemailer from 'nodemailer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map<string, RateEntry>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  // Clean up expired entries opportunistically
  if (rateBuckets.size > 2000) {
    for (const [key, entry] of rateBuckets.entries()) {
      if (entry.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function passesTimingCheck(startedAtRaw: unknown): boolean {
  if (typeof startedAtRaw !== 'number' || !Number.isFinite(startedAtRaw)) {
    return false;
  }
  const elapsed = Date.now() - startedAtRaw;
  // Lightweight bot check allowing fast autofill while blocking instant scripted posts
  return elapsed >= 600 && elapsed <= 24 * 60 * 60 * 1000;
}

function generateReferenceId(prefix: string): string {
  const token = crypto.randomBytes(4).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${token}`;
}

function recordInquiry(record: Record<string, string | null>): void {
  try {
    if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
      return;
    }
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
    fs.appendFileSync(INQUIRIES_FILE, `${JSON.stringify(record)}\n`, {
      encoding: 'utf8',
      mode: 0o600,
    });
  } catch {
    // Non-fatal if filesystem is ephemeral or read-only
  }
}

type DeliveryStatus = 'email' | 'pending_activation' | 'recorded';

interface OutboundEmail {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  fields?: Record<string, string>;
}

async function sendViaSmtp(email: OutboundEmail): Promise<'email' | 'unavailable'> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass || !email.to) {
    return 'unavailable';
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureEnv ? secureEnv === 'true' : port === 465;
  const fromAddress = process.env.EMAIL_FROM?.trim() || user;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    await transporter.sendMail({
      from: fromAddress,
      to: email.to,
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
      html: email.html,
    });
    return 'email';
  } catch {
    console.error('SMTP email delivery failed for inquiry.');
    return 'unavailable';
  }
}

async function sendViaResend(email: OutboundEmail): Promise<'email' | 'unavailable'> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress = process.env.EMAIL_FROM?.trim();
  if (!apiKey || !fromAddress || !email.to) {
    return 'unavailable';
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [email.to],
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error(`Resend email delivery failed with status ${response.status}.`);
      return 'unavailable';
    }
    return 'email';
  } catch {
    console.error('Resend email delivery request failed.');
    return 'unavailable';
  } finally {
    clearTimeout(timeout);
  }
}

async function sendViaFormSubmit(email: OutboundEmail): Promise<DeliveryStatus> {
  if (process.env.DISABLE_FORMSUBMIT?.trim().toLowerCase() === 'true') {
    return 'recorded';
  }

  const target = (process.env.FORMSUBMIT_EMAIL?.trim() || email.to).trim();
  if (!target || !EMAIL_RE.test(target)) {
    return 'recorded';
  }

  // Strictly hardcode the FormSubmit host and derive Referer/Origin from server config only
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(target)}`;
  const rawAppUrl = process.env.APP_URL?.trim() || 'https://mnpixels.com';
  let siteOrigin = 'https://mnpixels.com';
  try {
    const parsed = new URL(rawAppUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      siteOrigin = parsed.origin;
    }
  } catch {
    siteOrigin = 'https://mnpixels.com';
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: siteOrigin,
        Referer: `${siteOrigin}/contact`,
      },
      body: JSON.stringify({
        ...(email.fields ?? {}),
        _subject: email.subject,
        _replyto: email.replyTo,
        _template: 'table',
        _captcha: 'false',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`FormSubmit relay returned status ${response.status}.`);
      return 'recorded';
    }

    const data = (await response.json()) as { success?: boolean | string; message?: string };
    const successFlag = data.success === true || data.success === 'true';
    if (successFlag) {
      return 'email';
    }
    if (
      typeof data.message === 'string' &&
      data.message.toLowerCase().includes('activat')
    ) {
      return 'pending_activation';
    }
    console.error('FormSubmit relay did not confirm delivery.');
    return 'recorded';
  } catch {
    console.error('FormSubmit relay request failed.');
    return 'recorded';
  } finally {
    clearTimeout(timeout);
  }
}

async function deliverInquiryEmail(email: OutboundEmail): Promise<DeliveryStatus> {
  const smtpResult = await sendViaSmtp(email);
  if (smtpResult === 'email') return 'email';
  const resendResult = await sendViaResend(email);
  if (resendResult === 'email') return 'email';
  return sendViaFormSubmit(email);
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(`contact:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check (return benign 200 without processing)
    const honeypot = sanitizeText(body.website, 200);
    if (honeypot.length > 0) {
      res.json({ ok: true, referenceId: generateReferenceId('MN'), deliveredVia: 'recorded' });
      return;
    }

    if (!passesTimingCheck(body.formStartedAt)) {
      res.status(400).json({
        ok: false,
        error: 'Please review your details briefly before submitting the form.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const company = sanitizeText(body.company, 140);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 4000);
    const consent = body.consent === true;

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (subject.length < 3) fieldErrors.subject = 'Please enter a brief subject.';
    if (message.length < 15) fieldErrors.message = 'Please share a few details about your inquiry (at least 15 characters).';
    if (!consent) fieldErrors.consent = 'Please confirm you have read the Privacy Policy.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please correct the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = generateReferenceId('INQ');
    const recipient = process.env.CONTACT_TO_EMAIL?.trim() || 'info@mnpixels.com';
    const submittedAt = new Date().toISOString();

    const textBody = [
      `New website inquiry (${referenceId})`,
      `Submitted: ${submittedAt}`,
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      `Subject: ${subject}`,
      '',
      'Message:',
      message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0F172A; line-height: 1.6;">
        <h2 style="margin: 0 0 12px;">New Website Inquiry — ${escapeHtml(referenceId)}</h2>
        <p style="margin: 4px 0;"><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
        <p style="margin: 4px 0;"><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${company ? `<p style="margin: 4px 0;"><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
        <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      </div>
    `;

    const deliveredVia = await deliverInquiryEmail({
      to: recipient,
      replyTo: email,
      subject: `[MNPixels Inquiry ${referenceId}] ${subject}`,
      text: textBody,
      html: htmlBody,
      fields: {
        Reference: referenceId,
        Submitted: submittedAt,
        'Full Name': fullName,
        Email: email,
        ...(company ? { Company: company } : {}),
        Subject: subject,
        Message: message,
      },
    });

    recordInquiry({
      type: 'contact',
      referenceId,
      submittedAt,
      recipient,
      deliveredVia,
      fullName,
      email,
      company: company || null,
      subject,
      message,
    });

    res.status(200).json({
      ok: true,
      referenceId,
      deliveredVia,
    });
  });

  const ALLOWED_PLATFORMS = new Set([
    'iOS (iPhone / iPad)',
    'Android',
    'Web Application',
    'Cross-Platform / Multiple',
    'Other',
  ]);

  const ALLOWED_CATEGORIES = new Set([
    'General Support Inquiry',
    'Application-Related Issue',
    'Bug Report',
    'Feedback and Feature Request',
    'Privacy-Related Inquiry',
  ]);

  app.post('/api/support', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(`support:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Too many support requests submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const honeypot = sanitizeText(body.website, 200);
    if (honeypot.length > 0) {
      res.json({ ok: true, referenceId: generateReferenceId('SUP'), deliveredVia: 'recorded' });
      return;
    }

    if (!passesTimingCheck(body.formStartedAt)) {
      res.status(400).json({
        ok: false,
        error: 'Please review your support details briefly before submitting.',
      });
      return;
    }

    const productName = sanitizeText(body.productName, 140);
    const platform = sanitizeText(body.platform, 80);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const category = sanitizeText(body.category, 80);
    const message = sanitizeText(body.message, 4000);
    const consent = body.consent === true;

    const fieldErrors: Record<string, string> = {};
    if (productName.length < 2) fieldErrors.productName = 'Please enter the product or application name.';
    if (!ALLOWED_PLATFORMS.has(platform)) fieldErrors.platform = 'Please select a valid platform.';
    if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!ALLOWED_CATEGORIES.has(category)) fieldErrors.category = 'Please select an issue category.';
    if (message.length < 15) fieldErrors.message = 'Please describe your request (at least 15 characters).';
    if (!consent) fieldErrors.consent = 'Please confirm you have read the Privacy Policy.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please correct the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = generateReferenceId('SUP');
    const recipient =
      process.env.SUPPORT_TO_EMAIL?.trim() ||
      process.env.CONTACT_TO_EMAIL?.trim() ||
      'info@mnpixels.com';
    const submittedAt = new Date().toISOString();

    const textBody = [
      `New software support request (${referenceId})`,
      `Submitted: ${submittedAt}`,
      `Product: ${productName}`,
      `Platform: ${platform}`,
      `Category: ${category}`,
      `Email: ${email}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0F172A; line-height: 1.6;">
        <h2 style="margin: 0 0 12px;">Software Support Request — ${escapeHtml(referenceId)}</h2>
        <p style="margin: 4px 0;"><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
        <p style="margin: 4px 0;"><strong>Product:</strong> ${escapeHtml(productName)}</p>
        <p style="margin: 4px 0;"><strong>Platform:</strong> ${escapeHtml(platform)}</p>
        <p style="margin: 4px 0;"><strong>Category:</strong> ${escapeHtml(category)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
        <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      </div>
    `;

    const deliveredVia = await deliverInquiryEmail({
      to: recipient,
      replyTo: email,
      subject: `[MNPixels Support ${referenceId}] ${category} — ${productName}`,
      text: textBody,
      html: htmlBody,
      fields: {
        Reference: referenceId,
        Submitted: submittedAt,
        Product: productName,
        Platform: platform,
        Category: category,
        Email: email,
        Message: message,
      },
    });

    recordInquiry({
      type: 'support',
      referenceId,
      submittedAt,
      recipient,
      deliveredVia,
      productName,
      platform,
      category,
      email,
      message,
    });

    res.status(200).json({
      ok: true,
      referenceId,
      deliveredVia,
    });
  });

  // Catch invalid JSON payloads cleanly
  app.use((err: Error & { status?: number }, _req: Request, res: Response, next: NextFunction) => {
    if (err && err.status === 400) {
      res.status(400).json({ ok: false, error: 'Malformed request body.' });
      return;
    }
    next(err);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1d',
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MNPixels LLP server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
