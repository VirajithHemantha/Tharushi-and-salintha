export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

/**
 * Google Apps Script Web App URL (ends with /exec).
 * Deploy google-apps-script/code.gs, then either paste the URL below
 * or set VITE_GOOGLE_SCRIPT_URL in .env / Vercel environment variables.
 */
const FALLBACK_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxtgORRbzp0ArKmGHKgXABfzl9Z-654lCjiCGH523yGU1fKn-FzfuLW1-xoLqxgydkBMw/exec';

const GOOGLE_SCRIPT_URL: string =
  (import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined)?.trim() || FALLBACK_SCRIPT_URL;

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Google Sheets is not connected yet (missing Apps Script URL).');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // Apps Script web apps don't send CORS headers; no-cors still delivers the
  // request, but the response is opaque to the browser.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: body.toString(),
  });
}
