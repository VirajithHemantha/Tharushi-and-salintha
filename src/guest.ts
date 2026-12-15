import { useParams, useSearchParams } from 'react-router-dom';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

const MAX_NAME_LENGTH = 80;

function cleanName(name: string): string {
  return name.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);
}

/**
 * Combine prefix + guest name into the name shown on the invitation.
 * "Dear" is a message style, not a title, so it is never part of the display name
 * (the greeting adds "Dear" itself — this avoids "Dear Dear Sanjaya").
 */
export function buildDisplayName(prefix: Prefix, name: string): string {
  const guest = cleanName(name);
  if (!guest) return '';
  switch (prefix) {
    case 'Family':
      return `${guest} and Family`;
    case 'Dear':
      return guest;
    default:
      return `${prefix} ${guest}`;
  }
}

/** Greeting line for the WhatsApp message: always exactly one "Dear". */
export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

/** {baseURL}/{displayName}, safely URL-encoded (spaces, &, /, ?, # …). */
export function buildInviteLink(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

function safeDecode(value: string): string {
  if (!/%[0-9a-f]{2}/i.test(value)) return value;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * Guest name for the current page, from the /{guestName} path.
 * Older ?prefix=&name= links keep working too.
 */
export function useGuestName(): string | null {
  const { guest } = useParams();
  const [searchParams] = useSearchParams();

  if (guest) {
    const name = cleanName(safeDecode(guest));
    return name || null;
  }

  const legacyName = searchParams.get('name');
  if (legacyName) {
    const legacyPrefix = searchParams.get('prefix');
    const prefix = (PREFIXES as readonly string[]).includes(legacyPrefix ?? '')
      ? (legacyPrefix as Prefix)
      : 'Dear';
    return buildDisplayName(prefix, legacyName) || null;
  }

  return null;
}
