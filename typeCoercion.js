/**
 * Bài 3: Ép kiểu dữ liệu (Type Coercion)
 * ------------------------------------
 * Hiện tượng JS tự động chuyển đổi kiểu dữ liệu khi thực hiện phép toán.
 */

// 1. Phép trừ (-): Ép kiểu về Number
console.log("--- Phép trừ ---");
console.log("5" - 1); // Kết quả: 4
// Giải thích: Toán tử trừ ép "5" (string) thành 5 (number).

// 2. Phép cộng (+): Ưu tiên nối chuỗi nếu có string
console.log("\n--- Phép cộng ---");
console.log("5" + 1); // Kết quả: "51" (string)
// Giải thích: Toán tử cộng thấy "5" là chuỗi nên biến 1 thành "1" và nối lại.

// 3. Boolean + String: Boolean thành String
console.log(true + "test"); // Kết quả: "truetest"

// 4. Array rỗng + Number: [] thành ""
console.log([] + 1); // Kết quả: "1"
// Giải thích: [] -> "" (chuỗi rỗng), sau đó "" + 1 = "1".

// 5. So sánh bằng (==): null chỉ bằng undefined
console.log(null == 0); // Kết quả: false

// --- THỬ THÁCH ---
console.log("\n--- Thử thách ---");
console.log(+"5" + 1); // Kết quả: 6
// Giải thích:
// + "5" (Unary Plus) -> ép kiểu "5" thành số 5 ngay lập tức.
// Sau đó: 5 + 1 = 6.

// Mẹo: Bạn có thể chạy file này bằng lệnh: node typeCoercion.js
