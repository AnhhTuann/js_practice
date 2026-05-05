# Task 2: Trình giả lập Casino Roulette (Casino Roulette Simulator)

## Phân tích yêu cầu:

- **Khởi động game:** Dùng `confirm('Do you want to play a game?')`. Nếu Cancel, hiện `alert('You did not become a billionaire, but can.')`.

- **Luật chơi cơ bản:** Random một số từ [0; 8]. Người chơi có tối đa 3 lần đoán.

- **Giải thưởng theo lần đoán:** Lần 1 = $100, Lần 2 = $50, Lần 3 = $25.

- **Nếu đoán sai cả 3 lần:** Hiện thông báo tổng giải thưởng hiện tại và hỏi có muốn chơi lại từ đầu không (confirm).

- **Nếu đoán trúng:** Hiện thông báo chúc mừng, cộng dồn giải thưởng, và hỏi có muốn chơi tiếp không (confirm).

- **Tăng độ khó (Nếu chọn chơi tiếp):** Khoảng số tăng thêm 4 (vd: [0; 12]), giải thưởng tối đa nhân đôi (Lần 1 = $200, Lần 2 = $100, Lần 3 = $50). Số lần đoán reset lại là 3.

- **Cửa sổ nhập:** Mỗi lần prompt phải hiển thị đủ: khoảng số, số lần đoán còn lại, tổng tiền hiện tại, và tiền có thể thắng ở lần đoán này.
