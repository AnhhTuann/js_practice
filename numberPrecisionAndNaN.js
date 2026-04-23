//Bài 2: Số học và NaN
let sum = 0.1 + 0.2;
console.log(sum); // Kết quả sẽ là 0.30000000000000004, không phải 0.3
// Cách 1: Dùng Number.EPSILON (sai số cho phép nhỏ nhất)
console.log("Dùng Number.EPSILON", Math.abs(sum - 0.3) < Number.EPSILON); // Kết quả sẽ là true, vì sai số giữa sum và 0.3 nhỏ hơn Number.EPSILON

// Cách 2: Làm tròn số trước khi so sánh
console.log("Dùng toFixed", sum.toFixed(1) === "0.3"); // true (Lưu ý toFixed trả về chuỗi)

function verifyNaN(value) {
  console.log(`Kiểm tra giá trị: ${value}`);
  return Number.isNaN(value);
}

console.log(verifyNaN(NaN)); // true
console.log(verifyNaN("Hello")); // false
console.log(verifyNaN(undefined)); // false
console.log(verifyNaN(0 / 0)); // true
