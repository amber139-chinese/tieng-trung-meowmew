/* Cấu hình bài tập HSK2 */
window.HSK_CONFIG={
 course:"HSK2",
 audioDir:function(n){return "audio/bai"+n+"/"},
 audioExt:".mp3",
 backHref:"index.html",
 /* ===== GỬI KẾT QUẢ CHO GIÁO VIÊN =====
    Ưu tiên: Supabase (bảng hsk_submissions) qua meow-auth / supabaseClient.
    Fallback: submitUrl = URL Google Apps Script (file giao-vien-nhan-ket-qua.gs).
    teacherEmail: dùng cho nút "Gửi email" khi gửi tự động lỗi. */
 submitUrl:"",
 teacherEmail:""
};
