/**
 * KHO VANG NHẬP KHẨU (KVNK) — GOOGLE SHEETS WEBHOOK RECEIVER
 * Hướng dẫn cài đặt 3 phút (nhận đơn realtime vào Google Sheets song song với Cloudflare D1):
 *
 * BƯỚC 1: Mở Google Sheets mới tại https://sheets.new và đặt tên ví dụ: "KVNK - Danh sách báo giá 2027".
 * BƯỚC 2: Trên thanh menu, chọn: Tiện ích mở rộng (Extensions) -> Apps Script.
 * BƯỚC 3: Xóa toàn bộ code mặc định, dán toàn bộ nội dung file này vào và bấm Lưu (Ctrl+S).
 * BƯỚC 4: Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment):
 *   - Loại (Select type): Ứng dụng web (Web app)
 *   - Thực thi dưới dạng (Execute as): Tôi (Me)
 *   - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *   -> Bấm Triển khai -> Cấp quyền -> Copy URL Web App (dạng https://script.google.com/macros/s/.../exec).
 * BƯỚC 5: Mở PowerShell tại máy Owner (trong thư mục kvnk_live_site), chạy lệnh sau và dán URL vừa copy:
 *   npx wrangler pages secret put GOOGLE_SHEETS_WEBHOOK_URL --project-name khovangnhapkhau
 *   (Mỗi đơn từ Form, Zalo hay Messenger từ nay sẽ tự ghi vào cả Cloudflare D1 lẫn Google Sheets này.)
 */

var SHEET_TAB_NAME = "BaoGia_KVNK";
var HEADERS = [
  "Thời gian (UTC)",
  "Mã báo giá",
  "Kênh gửi",
  "Khách hàng",
  "Số điện thoại",
  "Đơn vị / Công ty",
  "SL dự kiến",
  "Mẫu quan tâm & SL",
  "Ghi chú"
];

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);
    var sheet = getOrCreateSheet_();
    sheet.appendRow([
      data.created_at || new Date().toISOString(),
      data.quote_code || "",
      data.channel || "",
      data.customer_name || "",
      data.phone ? "'" + String(data.phone) : "",
      data.company || "",
      data.estimated_qty || "",
      data.items_summary || "",
      data.note || ""
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "KVNK Google Sheets Webhook" }))
    .setMimeType(ContentService.MimeType.JSON);
}
