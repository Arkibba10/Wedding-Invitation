export const PLACEHOLDER = 'TO BE ANNOUNCED';

/**
 * Parses the configured wedding date. Date-only strings ("2027-02-12") are
 * treated as local noon so the weekday is stable in every timezone.
 */
export function parseWeddingDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]), 12, 0, 0)
    : new Date(trimmed);

  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatWeddingDate(date: Date | null): string | null {
  if (!date) return null;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatWeddingDay(date: Date | null): string | null {
  if (!date) return null;
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(date);
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Returns null when there is no valid target or the moment has already arrived. */
export function getCountdown(target: Date | null, now: number): CountdownParts | null {
  if (!target) return null;
  const diff = target.getTime() - now;
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function isSafeHttpUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function resolveRsvpContact(
  contact: string | null | undefined,
): { href: string; label: string } | null {
  if (!contact) return null;
  const trimmed = contact.trim();
  if (!trimmed) return null;

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { href: `mailto:${trimmed}`, label: trimmed };
  }

  const dialable = trimmed.replace(/[^\d+]/g, '');
  if (dialable.replace(/\D/g, '').length >= 7) {
    return { href: `tel:${dialable}`, label: trimmed };
  }

  return null;
}

/** Splits copy into sentences for staggered typographic reveals. */
export function splitSentences(text: string): string[] {
  const matches = text.match(/[^.!?]+[.!?]+["'”’)]*|[^.!?]+$/g);
  if (!matches) return [text];
  return matches.map((sentence) => sentence.trim()).filter(Boolean);
}
