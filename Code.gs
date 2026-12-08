/**
 * Machine inspection receiver — Google Apps Script bound to a Google Sheet.
 * Setup: open the Sheet > Extensions > Apps Script > paste this file > set TOKEN
 * > Deploy > New deployment > Web app (Execute as: Me, Access: Anyone) > copy /exec URL.
 *
 * Sheets (auto-created):
 *   Inspections : 1 row per inspection (summary, easy to read)
 *   Readings    : 1 row per measured value (long format, best for dashboards / trends)
 */
const TOKEN = '2026'; // must match CONFIG.TOKEN in config.js

const INSPECTION_HEADERS = ['SubmissionId', 'ReceivedAt', 'Date', 'SystemId', 'System', 'Zone', 'Machine', 'MachineId',
  'Inspector', 'Status', 'Level', 'IssueCount', 'Issues', 'Remark', 'ValuesJSON', 'Photos'];
const PHOTO_FOLDER_NAME = 'Machine Inspection Photos'; // Drive folder (auto-created in My Drive)
const MAX_PHOTOS = 5;
const READING_HEADERS = ['SubmissionId', 'Date', 'SystemId', 'Zone', 'Machine', 'MachineId', 'Inspector',
  'Key', 'Label', 'Value', 'Unit', 'Level'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const p = JSON.parse(e.postData.contents);
    if (p.token !== TOKEN) return json_({ ok: false, error: 'unauthorized' });
    if (!p.id || !p.machineId || !p.date || !p.inspector || !p.status) return json_({ ok: false, error: 'missing fields' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const insp = sheet_(ss, 'Inspections', INSPECTION_HEADERS);
    const reads = sheet_(ss, 'Readings', READING_HEADERS);

    // Idempotency: the client may retry after a lost response
    const last = insp.getLastRow();
    if (last > 1) {
      const from = Math.max(2, last - 999);
      const ids = insp.getRange(from, 1, last - from + 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) if (ids[i][0] === p.id) return json_({ ok: true, duplicate: true });
    }

    const photoUrls = savePhotos_(p);

    const issues = (p.issues || []).map(i => i.label + ' ' + i.value + ' (' + i.reason + ')').join('; ');
    insp.appendRow([p.id, new Date(), p.date, p.systemId, p.system, p.zone, p.machine, p.machineId,
      p.inspector, p.status, p.level, (p.issues || []).length, issues, p.remark || '', JSON.stringify(p.values || {}),
      photoUrls.join('\n')]);

    const rows = (p.readings || []).map(r => [p.id, p.date, p.systemId, p.zone, p.machine, p.machineId, p.inspector,
      r.key, r.label, r.value, r.unit || '', r.level]);
    if (rows.length) reads.getRange(reads.getLastRow() + 1, 1, rows.length, READING_HEADERS.length).setValues(rows);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// GET ?action=data&token=...&days=180  -> inspections for the dashboard
// GET (no params)                      -> health check, expect {"ok":true,...}
function doGet(e) {
  const p = (e && e.parameter) || {};
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const s = ss.getSheetByName('Inspections');

  if (p.action === 'data') {
    if (p.token !== TOKEN) return json_({ ok: false, error: 'unauthorized' });
    if (!s || s.getLastRow() < 2) return json_({ ok: true, inspections: [] });
    const days = Math.min(Math.max(Number(p.days) || 180, 1), 730);
    const tz = Session.getScriptTimeZone();
    const cutoff = Utilities.formatDate(new Date(Date.now() - days * 86400000), tz, 'yyyy-MM-dd');
    const rows = s.getRange(2, 1, s.getLastRow() - 1, INSPECTION_HEADERS.length).getValues();
    const out = [];
    rows.forEach(r => {
      const date = r[2] instanceof Date ? Utilities.formatDate(r[2], tz, 'yyyy-MM-dd') : String(r[2]).slice(0, 10);
      if (date < cutoff) return;
      let values = {};
      try { values = JSON.parse(r[14] || '{}'); } catch (err) { }
      out.push({
        id: r[0], receivedAt: r[1] instanceof Date ? r[1].getTime() : 0, date: date,
        systemId: r[3], zone: r[5], machine: r[6], machineId: r[7], inspector: r[8],
        status: r[9], level: r[10], issues: r[12], remark: r[13], values: values,
        photos: String(r[15] || '').split('\n').filter(Boolean)
      });
    });
    return json_({ ok: true, inspections: out });
  }

  return json_({ ok: true, service: 'machine-inspection', inspections: s ? Math.max(0, s.getLastRow() - 1) : 0 });
}

function sheet_(ss, name, headers) {
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(headers);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (s.getLastColumn() < headers.length) {
    // sheet created by an older version: add the new header columns
    s.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
  }
  return s;
}

// Saves base64 JPEG photos to a Drive folder; returns their view URLs
function savePhotos_(p) {
  const photos = (p.photos || []).slice(0, MAX_PHOTOS);
  if (!photos.length) return [];
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER_NAME);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER_NAME);
  return photos.map((ph, i) => {
    if (!/^image\/(jpeg|png|webp)$/.test(ph.mime)) throw new Error('bad image type');
    const name = (p.machineId + '_' + p.date + '_' + (i + 1) + '.jpg').replace(/[^\w.\-\u0E00-\u0E7F]/g, '_');
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(ph.data), ph.mime, name));
    // anyone with the link can view (needed so the dashboard can show thumbnails)
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) { }
    return file.getUrl();
  });
}

// Run this ONCE from the Apps Script editor (select "authorize" > Run) to grant full Google Drive access.
function authorize() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER_NAME);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER_NAME);
  Logger.log('Drive write access OK — folder: ' + folder.getUrl());
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
