type RateLimitRecord = {
  count: number;
  windowStartMs: number;
};

const STORAGE_NAMESPACE = 'rate_limit:';

function readRateLimitRecord(bucketKey: string): RateLimitRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_NAMESPACE + bucketKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RateLimitRecord;
    if (typeof parsed.count !== 'number' || typeof parsed.windowStartMs !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeRateLimitRecord(bucketKey: string, record: RateLimitRecord): void {
  try {
    localStorage.setItem(STORAGE_NAMESPACE + bucketKey, JSON.stringify(record));
  } catch {
    // Ignore storage errors
  }
}

export function checkAndIncrementRateLimit(
  bucketKey: string,
  maxAttempts: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAtMs: number } {
  const now = Date.now();
  const existing = readRateLimitRecord(bucketKey);

  if (!existing) {
    const record: RateLimitRecord = { count: 1, windowStartMs: now };
    writeRateLimitRecord(bucketKey, record);
    return { allowed: true, remaining: Math.max(0, maxAttempts - 1), resetAtMs: now + windowMs };
  }

  const windowEnd = existing.windowStartMs + windowMs;
  if (now > windowEnd) {
    const record: RateLimitRecord = { count: 1, windowStartMs: now };
    writeRateLimitRecord(bucketKey, record);
    return { allowed: true, remaining: Math.max(0, maxAttempts - 1), resetAtMs: now + windowMs };
  }

  if (existing.count >= maxAttempts) {
    return { allowed: false, remaining: 0, resetAtMs: windowEnd };
  }

  const next: RateLimitRecord = { count: existing.count + 1, windowStartMs: existing.windowStartMs };
  writeRateLimitRecord(bucketKey, next);
  return { allowed: true, remaining: Math.max(0, maxAttempts - next.count), resetAtMs: windowEnd };
}

export function isSubmissionTooFast(formStartTimestampMs: number, minimumFillDurationMs: number): boolean {
  const elapsed = Date.now() - formStartTimestampMs;
  return elapsed < minimumFillDurationMs;
}

export function isHoneypotTriggered(formData: FormData, honeypotFieldName: string = 'botcheck'): boolean {
  const value = (formData.get(honeypotFieldName) as string) || '';
  return value.trim().length > 0;
}


