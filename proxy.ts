import { NextRequest, NextResponse } from 'next/server';
import { getClientIp } from '@/lib/rate-limit';

// Shared rate limit across all server instances (20 API requests/min per IP).
// Active only when the Upstash variables are set; the per-route in-memory
// limits still apply either way.
const LIMIT = 20;

export async function proxy(request: NextRequest) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return NextResponse.next();
  const key = `rl:${getClientIp(request.headers)}:${Math.floor(Date.now() / 60_000)}`;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([['INCR', key], ['EXPIRE', key, 120]]),
      signal: AbortSignal.timeout(2_000),
    });
    const data = await res.json();
    if (Number(data?.[0]?.result) > LIMIT) {
      return NextResponse.json(
        { success: false, error: 'Rate limit exceeded. Please try again later.', code: 'rate_limited' },
        { status: 429 },
      );
    }
  } catch {
    // Fail open: an Upstash outage should not take the site down.
  }
  return NextResponse.next();
}

export const config = { matcher: '/api/:path*' };
