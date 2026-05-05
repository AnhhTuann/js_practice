# Task 1: Deposit Account Profit

## Yêu cầu

- Nhập 3 giá trị bằng `prompt()`:
  - Số tiền ban đầu (`initial amount`)
  - Số năm gửi (`number of years`)
  - Lãi suất hàng năm (`percentage`)
- Kiểm tra dữ liệu:
  - Cả 3 phải là số.
  - Số tiền ban đầu phải lớn hơn hoặc bằng `1000`.
  - Số năm phải lớn hơn hoặc bằng `1` và là số nguyên.
  - Lãi suất không được lớn hơn `100`.
- Nếu dữ liệu không hợp lệ: hiển thị `alert("Invalid input data")`.
- Nếu dữ liệu hợp lệ: tính lãi kép theo từng năm và in ra kết quả bằng `alert()` với định dạng làm tròn 2 chữ số thập phân.

## Cách tính

- Mỗi năm, tiền lãi được cộng vào vốn ban đầu.
- Năm sau sẽ tính lãi trên tổng tiền (vốn + lãi) của năm trước.
- Công thức lặp:
  - `totalAmount *= 1 + percentage / 100` mỗi năm.

## Tệp liên quan

- `task1.html`
- `js/task1.js`
