// Optional Google Apps Script Backend for TOP IN TOWN FONEFIXER
// Paste into Extensions -> Apps Script in your Google Sheet and Deploy as Web App (Anyone).
function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["OrderID", "Timestamp", "Name", "Phone", "Landmark", "Model", "IMEI", "Issue", "Mode", "Stage", "Estimate", "PartCost"]);
  }
  const payload = JSON.parse(e.postData.contents || "{}");
  const o = payload.order || {};
  sheet.appendRow([
    o.orderId || "",
    o.createdAt || new Date().toISOString(),
    o.name || "",
    o.phone || "",
    o.landmark || "",
    o.deviceModel || "",
    o.imei || "",
    o.issueType || "",
    o.serviceMode || "",
    o.stage || "New Enquiries",
    o.estimate || 0,
    o.partCost || 0
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, orderId: o.orderId }))
    .setMimeType(ContentService.MimeType.JSON);
}
