import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
  ipHash: string;
}

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const DATA_DIR = path.resolve(process.cwd(), '.runtime-data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

// Simple in-memory rate limit store: ipHash -> timestamps
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function hashClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket.remoteAddress || 'unknown';
  return crypto.createHash('sha256').update(rawIp).digest('hex').slice(0, 16);
}

function isRateLimited(ipHash: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ipHash) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ipHash, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ipHash, recent);
  return false;
}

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

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  // Enforce path confinement inside DATA_DIR
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }

  await fs.mkdir(DATA_DIR, { recursive: true });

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

  existing.push(entry);
  const tempFile = path.resolve(DATA_DIR, `inquiries.${entry.id}.tmp`);
  if (!tempFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temporary storage path.');
  }
  await fs.writeFile(tempFile, JSON.stringify(existing, null, 2), 'utf8');
  await fs.rename(tempFile, INQUIRIES_FILE);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const ipHash = hashClientIp(req);
      if (isRateLimited(ipHash)) {
        res.status(429).json({
          ok: false,
          error: 'Too many messages sent recently. Please try again in a few minutes or reach out directly via email.',
        });
        return;
      }

      const validation = validateContactBody(req.body);
      if (!validation.valid || !validation.data) {
        res.status(400).json({
          ok: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors: validation.errors,
        });
        return;
      }

      const inquiry: StoredInquiry = {
        id: crypto.randomUUID(),
        name: validation.data.name,
        email: validation.data.email,
        subject: validation.data.subject,
        message: validation.data.message,
        receivedAt: new Date().toISOString(),
        ipHash,
      };

      await persistInquiry(inquiry);

      res.status(201).json({
        ok: true,
        id: inquiry.id,
        receivedAt: inquiry.receivedAt,
        message: 'Your inquiry has been recorded. Thank you for reaching out.',
      });
    } catch (error) {
      console.error('Contact submission error:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to record your message right now. Please email hybelabeljungkook@gmail.com directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
