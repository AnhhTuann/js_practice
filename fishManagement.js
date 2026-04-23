/**
 * Bài 4: Quản lý hồ cá (Switch vs Object Dictionary)
 * ------------------------------------------------
 * So sánh cách dùng Switch truyền thống và Object Dictionary để code gọn hơn.
 */

const fishName = "Goby";

// --- Yêu cầu 1: Dùng switch (Cách truyền thống) ---
function getFishTemperatureSwitch(name) {
  switch (name) {
    case "Tiger Barb":
      return "23°C - 27°C";
    case "Goby":
      return "22°C - 26°C";
    case "Shrimp":
      return "18°C - 24°C";
    default:
      return "Loài cá này chưa có dữ liệu nhiệt độ";
  }
}

console.log("--- Dùng Switch ---");
console.log(`${fishName}: ${getFishTemperatureSwitch(fishName)}`);

// --- Yêu cầu 2: Dùng Object Dictionary (Clean Code) ---
const fishData = {
  "Tiger Barb": "23°C - 27°C",
  Goby: "22°C - 26°C",
  Shrimp: "18°C - 24°C",
  Dophin: "20°C - 25°C",
};

function getFishTemperatureDictionary(name) {
  // Truy cập giá trị bằng key, nếu không có thì dùng toán tử nullish (??) hoặc OR (||) để trả về default
  return fishData[name] || "Loài cá này chưa có dữ liệu nhiệt độ";
}

console.log("\n--- Dùng Object Dictionary ---");
console.log(`${fishName}: ${getFishTemperatureDictionary(fishName)}`);
console.log(`Cá Mập: ${getFishTemperatureDictionary("Cá Mập")}`);

/**
 * TẠI SAO NÊN DÙNG DICTIONARY?
 * 1. Ngắn gọn: Không cần lặp lại từ khóa 'case', 'return', 'break'.
 * 2. Dễ bảo trì: Khi thêm loài cá mới, bạn chỉ cần thêm 1 dòng vào object `fishData`.
 * 3. Hiệu năng: Truy cập key trong Object thường nhanh hơn việc duyệt qua từng case của switch nếu có quá nhiều dữ liệu.
 */
