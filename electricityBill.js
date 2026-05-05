'use strict';

/**
 * Bài 5: Bảo mật mã nguồn với IIFE và Strict Mode
 * ----------------------------------------------
 * Mục tiêu: Đóng gói dữ liệu nhạy cảm bên trong phạm vi của hàm (Privacy).
 */

(function() {
  // Những biến này chỉ tồn tại bên trong IIFE
  const DON_GIA = 2500; // VNĐ mỗi kWh
  const SO_DIEN = 120;  // kWh tiêu thụ

  const tongTien = DON_GIA * SO_DIEN;

  console.log("--- Tính tiền điện hồ cá (Trong IIFE) ---");
  console.log(`Đã dùng: ${SO_DIEN} kWh`);
  console.log(`Đơn giá: ${DON_GIA} VNĐ/kWh`);
  console.log(`=> Tổng hóa đơn: ${tongTien.toLocaleString('vi-VN')} VNĐ`);
})();

// --- THỬ THÁCH ---
console.log("\n--- Kiểm tra bảo mật (Ngoài IIFE) ---");
try {
  console.log("Đang thử truy cập DON_GIA...");
  console.log(DON_GIA); 
} catch (error) {
  console.error("LỖI: " + error.message);
  console.log("Giải thích: DON_GIA được bảo vệ trong IIFE, bên ngoài không thể 'nhòm ngó'.");
}

/**
 * TẠI SAO PHẢI DÙNG IIFE & STRICT MODE?
 * 1. 'use strict': Giúp bắt các lỗi ngớ ngẩn (như gán biến chưa khai báo) và giúp code an toàn hơn.
 * 2. IIFE (Immediately Invoked Function Expression): Giúp tạo ra một "hộp kín". 
 *    Các biến bên trong không bị trùng tên với các thư viện khác và không làm ô nhiễm bộ nhớ toàn cục (Global Scope).
 */
