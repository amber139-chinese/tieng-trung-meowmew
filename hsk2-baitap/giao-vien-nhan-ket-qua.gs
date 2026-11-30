/* Google Apps Script nhận kết quả bài tập -> ghi vào Google Sheet (+ gửi email báo cho giáo viên nếu muốn)
   Cách dùng:
   1) Tạo Google Sheet mới -> Tiện ích mở rộng -> Apps Script -> dán toàn bộ file này.
   2) (Tuỳ chọn) sửa TEACHER_EMAIL.
   3) Triển khai -> Triển khai mới -> loại "Ứng dụng web" -> Thực thi với tư cách: Tôi; Ai có quyền truy cập: Bất kỳ ai -> Triển khai.
   4) Copy URL Web App dán vào submitUrl trong assets/hsk-config.js. */
var TEACHER_EMAIL = "";
function doPost(e){
  var r = JSON.parse(e.postData.contents);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("KetQua") || SpreadsheetApp.getActiveSpreadsheet().insertSheet("KetQua");
  if (sh.getLastRow()===0) sh.appendRow(["Thời gian nộp","Họ tên","Lớp","Khoá","Bài","Điểm","Tổng","%","Câu sai","Chi tiết (JSON)"]);
  var wrong = r.answers.filter(function(x){return !x.ok}).map(function(x){return x.q+"("+(x.given||"–")+"→"+x.correct+")"}).join(", ");
  sh.appendRow([new Date(r.submittedAt),r.name,r.className,r.course,r.lesson,r.score,r.total,r.percent,wrong,JSON.stringify(r.answers)]);
  if (TEACHER_EMAIL) MailApp.sendEmail(TEACHER_EMAIL,"["+r.course+"] Bài "+r.lesson+" - "+r.name+" - "+r.score+"/"+r.total,
    "Học viên: "+r.name+" "+r.className+"\nĐiểm: "+r.score+"/"+r.total+" ("+r.percent+"%)\nCâu sai: "+(wrong||"không có"));
  return ContentService.createTextOutput("ok");
}
