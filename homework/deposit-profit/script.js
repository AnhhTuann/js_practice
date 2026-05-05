// Bước 1: Lấy dữ liệu và chuyển đổi kiểu dữ liệu
let initialAmount = parseFloat(prompt("Enter initial amount of money:"));
let years = parseFloat(prompt("Enter number of years:"));
let percentage = parseFloat(prompt("Enter percentage of a year:"));

// Bước 2: Kiểm tra dữ liệu hợp lệ (Validation)
if (
  isNaN(initialAmount) ||
  isNaN(years) ||
  isNaN(percentage) ||
  initialAmount < 1000 ||
  years < 1 ||
  !Number.isInteger(years) || // years phải là số nguyên
  percentage > 100
) {
  alert("Invalid input data");
} else {
  // Bước 3: Tính toán lãi kép
  let totalAmount = initialAmount;

  // Vòng lặp tính tiền cho từng năm
  for (let i = 0; i < years; i++) {
    let profitThisYear = totalAmount * (percentage / 100);
    totalAmount += profitThisYear;
  }

  let totalProfit = totalAmount - initialAmount;

  // Bước 4: Hiển thị kết quả (làm tròn 2 chữ số sau dấu phẩy bằng toFixed(2))
  alert(
    `Initial amount: ${initialAmount}\n` +
      `Number of years: ${years}\n` +
      `Percentage of year: ${percentage}\n\n` +
      `Total profit: ${totalProfit.toFixed(2)}\n` +
      `Total amount: ${totalAmount.toFixed(2)}`,
  );
}
