const LEAD_HEADERS = [
  'Received (IST)', 'Name', 'Phone / WhatsApp', 'City / State', 'Service',
  'GST registered', 'Source', 'Sales status', 'Assigned to', 'Follow-up date',
  'Sales notes', 'Enquiry details', 'Website page', 'Lead ID',
];
const SALES_STATUSES = ['New', 'Contacted', 'Follow-up', 'Qualified', 'Won', 'Lost'];
const HEADER_ROW = 5;
const FIRST_COLUMN = 2;
const STATUS_COLUMN = 9;
const ID_COLUMN = 15;

function leadSheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('LEADS_SPREADSHEET_ID');
  if (!id) throw new Error('Set LEADS_SPREADSHEET_ID in script properties.');
  const spreadsheet = SpreadsheetApp.openById(id);
  const sheet = spreadsheet.getSheetByName('Leads');
  if (!sheet || sheet.getRange(HEADER_ROW, FIRST_COLUMN, 1, LEAD_HEADERS.length)
    .getValues()[0].join('|') !== LEAD_HEADERS.join('|')) {
    throw new Error('The Leads sheet has unexpected headers.');
  }
  return sheet;
}

function salesStatusRule_() {
  return SpreadsheetApp.newDataValidation().requireValueInList(SALES_STATUSES, true).setAllowInvalid(false).build();
}

function setupLeadTracker() {
  const sheet = leadSheet_();
  sheet.getParent().setSpreadsheetTimeZone('Asia/Kolkata');
  sheet.setFrozenRows(HEADER_ROW);
  sheet.setFrozenColumns(4);
  const dataRows = sheet.getMaxRows() - HEADER_ROW;
  sheet.getRange(HEADER_ROW + 1, STATUS_COLUMN, dataRows, 1).setDataValidation(salesStatusRule_());
  sheet.getRange('B6:B').setNumberFormat('dd mmm yyyy hh:mm');
  sheet.getRangeList(['C6:J', 'L6:O']).setNumberFormat('@');
  sheet.getRange('K6:K').setNumberFormat('dd mmm yyyy');
  if (!sheet.getFilter()) {
    sheet.getRange(HEADER_ROW, FIRST_COLUMN, dataRows + 1, LEAD_HEADERS.length).createFilter();
  }
}

function reply_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

function signaturesMatch_(left, right) {
  if (typeof left !== 'string' || left.length !== right.length) return false;
  let difference = 0;
  for (let i = 0; i < right.length; i++) difference |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return difference === 0;
}

function literal_(value) {
  const string = value || '';
  return /^[=+\-@']/.test(string) ? "'" + string : string;
}

function doPost(event) {
  const secret = PropertiesService.getScriptProperties().getProperty('LEADS_SHEET_WEBHOOK_SECRET');
  const contents = event && event.postData && event.postData.contents;
  if (!secret || secret.length < 32 || !contents || contents.length > 10000) return reply_(false);

  try {
    const envelope = JSON.parse(contents);
    if (typeof envelope.data !== 'string') return reply_(false);
    const expected = Utilities.base64Encode(Utilities.computeHmacSha256Signature(envelope.data, secret));
    if (!signaturesMatch_(envelope.signature, expected)) return reply_(false);
    const lead = JSON.parse(envelope.data);
    const received = new Date(lead.receivedAt);
    if (isNaN(received.getTime()) || Math.abs(Date.now() - received.getTime()) > 5 * 60 * 1000) return reply_(false);

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(6000)) return reply_(false);
    try {
      const sheet = leadSheet_();
      const lastRow = sheet.getLastRow();
      if (lastRow > HEADER_ROW && sheet.getRange(HEADER_ROW + 1, ID_COLUMN, lastRow - HEADER_ROW, 1)
        .createTextFinder(lead.id).matchEntireCell(true).findNext()) {
        return reply_(true);
      }

      const row = lastRow + 1;
      if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);
      const entry = sheet.getRange(row, FIRST_COLUMN, 1, LEAD_HEADERS.length);
      entry.setNumberFormats([[
        'dd mmm yyyy hh:mm', '@', '@', '@', '@', '@', '@', '@', '@', 'dd mmm yyyy', '@', '@', '@', '@',
      ]]);
      sheet.getRange(row, STATUS_COLUMN).setDataValidation(salesStatusRule_());
      entry.setValues([[
        received, literal_(lead.name), literal_(lead.phone), literal_(lead.city), literal_(lead.service),
        lead.gstStatus, lead.source, 'New', '', '', '', literal_(lead.details), literal_(lead.page), lead.id,
      ]]);
      SpreadsheetApp.flush();
      return reply_(true);
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error('Lead sheet write failed:', error.name);
    return reply_(false);
  }
}
