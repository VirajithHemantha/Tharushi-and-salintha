/**
 * Tharushi & Salinitha — RSVP + Wishes → Google Sheets
 *
 * Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1-pHC_V2MSUG2-977h1s39sxo0paGT-Vsn6RXiijpPj8/edit
 *
 * Creates (if missing) two separate tabs with formatted headers:
 *   RSVP   — Timestamp | Name | Attendance | Invited As | Submitted At (ISO)
 *   Wishes — Timestamp | Name | Wish       | Invited As | Submitted At (ISO)
 */

const SPREADSHEET_ID = '1-pHC_V2MSUG2-977h1s39sxo0paGT-Vsn6RXiijpPj8';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attendance', 'Invited As', 'Submitted At (ISO)'],
    row: function (p) {
      return [new Date(), clean(p.name), clean(p.status), clean(p.invitedAs), clean(p.submittedAt)];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Invited As', 'Submitted At (ISO)'],
    row: function (p) {
      return [new Date(), clean(p.name), clean(p.wish), clean(p.invitedAs), clean(p.submittedAt)];
    },
  },
};

/** Run once from the editor (▶ Run → setup) to authorize and create both sheets. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) {
    getSheet(ss, SHEETS[key]);
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const params = (e && e.parameter) || {};
    const key = String(params.sheet || '').toLowerCase();
    const config = SHEETS[key];
    if (!config) {
      return json({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wishes".' });
    }

    const payload = JSON.parse(params.payload || '{}');
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getSheet(ss, config);
    sheet.appendRow(config.row(payload));

    return json({ ok: true, sheet: config.name });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: 'wedding-forms', sheets: Object.keys(SHEETS) });
}

/** Get the tab, creating it and its header row when missing. */
function getSheet(ss, config) {
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  const width = config.headers.length;
  const firstRow = sheet.getRange(1, 1, 1, width).getValues()[0];
  const hasHeaders = firstRow.join('') !== '';

  if (!hasHeaders) {
    if (sheet.getLastRow() > 0) sheet.insertRowBefore(1);
    const header = sheet.getRange(1, 1, 1, width);
    header
      .setValues([config.headers])
      .setFontWeight('bold')
      .setBackground('#A68846')
      .setFontColor('#FFFFFF')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.autoResizeColumns(1, width);
    if (config.name === 'Wishes') {
      sheet.setColumnWidth(3, 420);
      sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setWrap(true);
    }
  }
  return sheet;
}

/** Trim, cap length, and stop guest input from being treated as a formula. */
function clean(value) {
  if (value === null || value === undefined) return '';
  let s = String(value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
