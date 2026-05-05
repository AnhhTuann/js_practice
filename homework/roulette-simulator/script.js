let playGame = confirm("Do you want to play a game?");

if (!playGame) {
  alert("You did not become a billionaire, but can.");
} else {
  let keepPlaying = true; // Biến kiểm soát vòng lặp game lớn

  while (keepPlaying) {
    // Khởi tạo các thông số game ban đầu mỗi khi reset
    let maxRange = 8;
    let maxPrize = 100;
    let totalPrize = 0;
    let continueCurrentGame = true; // Biến kiểm soát việc chơi tiếp (tăng độ khó)

    while (continueCurrentGame) {
      // Random số kết quả từ 0 đến maxRange
      let winningNumber = Math.floor(Math.random() * (maxRange + 1));
      let attemptsLeft = 3;
      let currentPrize = maxPrize;
      let guessedCorrectly = false;

      // Vòng lặp cho 3 lần đoán
      for (let i = 0; i < 3; i++) {
        let promptMessage =
          `Choose a roulette pocket number from 0 to ${maxRange}\n` +
          `Attempts left: ${attemptsLeft}\n` +
          `Total prize: ${totalPrize}$\n` +
          `Possible prize on current attempt: ${currentPrize}$`;

        let userGuess = prompt(promptMessage);

        // Nếu người dùng bấm Cancel ở prompt
        if (userGuess === null) {
          break;
        }

        userGuess = parseInt(userGuess);

        if (userGuess === winningNumber) {
          guessedCorrectly = true;
          totalPrize += currentPrize;
          break; // Thoát vòng lặp đoán vì đã trúng
        } else {
          // Cập nhật lại số lần đoán và tiền thưởng cho lần sau
          attemptsLeft--;
          currentPrize = currentPrize / 2; // Tiền thưởng chia đôi sau mỗi lần đoán sai
        }
      }

      // Xử lý sau khi kết thúc 3 lần đoán
      if (guessedCorrectly) {
        let wantToContinue = confirm(
          `Congratulation, you won! Your prize is: ${totalPrize} $. Do you want to continue?`,
        );
        if (wantToContinue) {
          // Tăng độ khó
          maxRange += 4;
          maxPrize *= 2;
        } else {
          alert(
            `Thank you for your participation. Your prize is: ${totalPrize} $`,
          );
          continueCurrentGame = false;
          keepPlaying = confirm("Do you want to play again?"); // Hỏi xem có muốn reset game từ đầu không
        }
      } else {
        // Thua cuộc (hết 3 lần không trúng hoặc bấm cancel)
        alert(
          `Thank you for your participation. Your prize is: ${totalPrize} $`,
        );
        continueCurrentGame = false;
        keepPlaying = confirm("Do you want to play again?"); // Hỏi chơi lại từ đầu
      }
    }
  }
}
