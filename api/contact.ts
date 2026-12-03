import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TMP_DIR = path.resolve('/tmp', 'portfolio-inquiries');
const INQUIRIES_FILE = path.resolve(TMP_DIR, 'inquiries.json');

function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

function validateContactBody(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: ContactPayload;
} {
  const errors: Record<string, string> = {};
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid request payload.' } };
  }

  const record = body as Record<string, unknown>;
  const name = sanitizeText(record.name);
  const email = sanitizeText(record.email);
  const subject = sanitizeText(record.subject);
  const message = sanitizeText(record.message);

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your name (2 to 120 characters).';
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 2 || subject.length > 180) {
    errors.subject = 'Please enter a concise subject (2 to 180 characters).';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Please enter a message (10 to 3000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { name, email, subject, message },
  };
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request: Request): Promise<Response> {
  try {
    const rawBody = (await request.json().catch(() => null)) as unknown;
    const validation = validateContactBody(rawBody);

    if (!validation.valid || !validation.data) {
      return jsonResponse(
        {
          ok: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors: validation.errors,
        },
        400
      );
    }

    const inquiry: StoredInquiry = {
      id: crypto.randomUUID(),
      name: validation.data.name,
      email: validation.data.email,
      subject: validation.data.subject,
      message: validation.data.message,
      receivedAt: new Date().toISOString(),
    };

    if (INQUIRIES_FILE.startsWith(TMP_DIR + path.sep)) {
      await fs.mkdir(TMP_DIR, { recursive: true });
      let existing: StoredInquiry[] = [];
      try {
        const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch (err: unknown) {
        const code = (err as NodeJS.ErrnoException)?.code;
        if (code !== 'ENOENT') {
          throw err;
        }
      }
      existing.push(inquiry);
      await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
    }

    return jsonResponse(
      {
        ok: true,
        id: inquiry.id,
        receivedAt: inquiry.receivedAt,
        message: 'Your inquiry has been recorded. Thank you for reaching out.',
      },
      201
    );
  } catch (error) {
    console.error('Vercel contact submission error:', error);
    return jsonResponse(
      {
        ok: false,
        error:
          'Unable to record your message right now. Please email hybelabeljungkook@gmail.com directly.',
      },
      500
    );
  }
}
