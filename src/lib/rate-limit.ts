// In-memory rate limiter (works for single-instance deployments)
const cache = new Map<string, { count: number; expiresAt: number }>();

export function rateLimit(ip: string, limit: number = 5, windowMs: number = 60000) {
  const now = Date.now();
  const record = cache.get(ip);

  // If no record or the time window has passed, reset
  if (!record || now > record.expiresAt) {
    cache.set(ip, { count: 1, expiresAt: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  // If they exceeded the limit
  if (record.count >= limit) {
    return { success: false, remaining: 0 };
  }

  // Increment
  record.count += 1;
  return { success: true, remaining: limit - record.count };
}

// Cleanup expired keys every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of cache.entries()) {
    if (now > value.expiresAt) cache.delete(key);
  }
}, 300000);