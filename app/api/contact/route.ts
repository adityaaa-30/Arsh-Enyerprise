import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// ---------------------------------------------------------------------------
// Rate Limiter (in-memory, per-instance)
// ---------------------------------------------------------------------------
// Acceptable for this project: no Redis/distributed store available.
// Limits abuse from a single serverless instance. Not perfect across multiple
// Vercel instances, but still effective against basic flooding.
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // max 5 submissions per minute per IP

const ipRequestMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequestMap.get(ip);

  if (!entry || now > entry.resetAt) {
    ipRequestMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

// Periodic cleanup to prevent memory leaks (every 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of ipRequestMap.entries()) {
    if (now > entry.resetAt) {
      ipRequestMap.delete(ip);
    }
  }
}, 5 * 60 * 1000);

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------
const MAX_BODY_SIZE = 10 * 1024; // 10 KB
const MAX_NAME_LENGTH = 200;
const MAX_PHONE_LENGTH = 20;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 2000;

// Basic email regex (RFC 5322 simplified)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone: digits, spaces, dashes, parens, plus sign
const PHONE_REGEX = /^[+]?[\d\s\-().]{6,20}$/;

// Reject strings that contain control characters (except common whitespace)
function hasControlChars(str: string): boolean {
  // eslint-disable-next-line no-control-regex
  return /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(str);
}

interface ValidationError {
  field: string;
  message: string;
}

function validateFields(body: Record<string, unknown>): ValidationError[] {
  const errors: ValidationError[] = [];

  // full_name — required
  const fullName = typeof body.full_name === 'string' ? body.full_name.trim() : '';
  if (!fullName) {
    errors.push({ field: 'full_name', message: 'Full name is required.' });
  } else if (fullName.length > MAX_NAME_LENGTH) {
    errors.push({ field: 'full_name', message: 'Full name is too long.' });
  } else if (hasControlChars(fullName)) {
    errors.push({ field: 'full_name', message: 'Full name contains invalid characters.' });
  }

  // phone — required
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  if (!phone) {
    errors.push({ field: 'phone', message: 'Phone number is required.' });
  } else if (phone.length > MAX_PHONE_LENGTH) {
    errors.push({ field: 'phone', message: 'Phone number is too long.' });
  } else if (!PHONE_REGEX.test(phone)) {
    errors.push({ field: 'phone', message: 'Phone number format is invalid.' });
  }

  // email — required
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email) {
    errors.push({ field: 'email', message: 'Email address is required.' });
  } else if (email.length > MAX_EMAIL_LENGTH) {
    errors.push({ field: 'email', message: 'Email address is too long.' });
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push({ field: 'email', message: 'Email address format is invalid.' });
  }

  // message — optional
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (message.length > MAX_MESSAGE_LENGTH) {
    errors.push({ field: 'message', message: 'Message is too long.' });
  } else if (message && hasControlChars(message)) {
    errors.push({ field: 'message', message: 'Message contains invalid characters.' });
  }

  return errors;
}

// ---------------------------------------------------------------------------
// POST /api/contact
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  // 1. Extract client IP for rate limiting
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || 'unknown';

  // 2. Rate limit check
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  // 3. Reject oversized requests
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength, 10) > MAX_BODY_SIZE) {
    return NextResponse.json(
      { error: 'Request too large.' },
      { status: 413 }
    );
  }

  // 4. Parse body safely
  let body: Record<string, unknown>;
  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: 'Request too large.' },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  // 5. Honeypot check — if the hidden field has any value, silently reject
  //    (return 200 to not tip off bots that the honeypot was detected)
  if (body.website && typeof body.website === 'string' && body.website.trim().length > 0) {
    // Log for server-side monitoring, return fake success
    console.warn(`[SECURITY] Honeypot triggered from IP: ${ip}`);
    return NextResponse.json({ success: true });
  }

  // 6. Validate fields
  const errors = validateFields(body);
  if (errors.length > 0) {
    return NextResponse.json(
      { error: 'Validation failed.', details: errors },
      { status: 400 }
    );
  }

  // 7. Prepare sanitized data
  const sanitizedData = {
    full_name: (body.full_name as string).trim(),
    phone: (body.phone as string).trim(),
    email: (body.email as string).trim().toLowerCase(),
    message: typeof body.message === 'string' ? body.message.trim() : '',
  };

  // 8. Insert into Supabase
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('[CONTACT API] Supabase environment variables are not configured.');
    return NextResponse.json(
      { error: 'Service temporarily unavailable.' },
      { status: 503 }
    );
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { error } = await supabase
      .from('enquiries')
      .insert([sanitizedData]);

    if (error) {
      // Log full error server-side, return generic message to client
      console.error('[CONTACT API] Supabase insert error:', error);
      return NextResponse.json(
        { error: 'Failed to submit enquiry. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[CONTACT API] Unexpected error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
