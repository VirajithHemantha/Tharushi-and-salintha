# Tharushi & Salinitha — Wedding Invitation

Friday, 15 January 2027 · Taj Samudra Hotel, Samudra Ballroom · 8.00 AM – 3.30 PM (Poruwa 8.30 AM)

All wedding details live in `src/weddingConfig.ts`.

## Personalised links — `/admin`

Open `/admin`, pick a prefix (Mr., Mrs., Miss, Mr. & Mrs., Family, Dear), type the guest name,
then **Generate Link**. Links look like `https://your-domain/Mr.%20Sanjaya` and the guest's
name appears on the invitation. **Copy Full Message** copies the WhatsApp text.

## Google Sheets (RSVP + Wishes)

Spreadsheet: https://docs.google.com/spreadsheets/d/1-pHC_V2MSUG2-977h1s39sxo0paGT-Vsn6RXiijpPj8/edit

1. In the spreadsheet: **Extensions → Apps Script**, replace everything with `google-apps-script/code.gs`, save.
2. Choose `setup` in the toolbar and click **Run** (authorize when asked). This creates the `RSVP` and `Wishes` tabs with headers.
3. **Deploy → New deployment → Web app** — Execute as: *Me*, Who has access: *Anyone*. Copy the `/exec` URL.
4. Set `VITE_GOOGLE_SCRIPT_URL` to that URL in `.env` (local) and in Vercel → Settings → Environment Variables, then redeploy.

Wishes are saved to the sheet only; they are not shown on the invitation.
