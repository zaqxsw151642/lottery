const slotItems = ["🍒", "🍋", "🍊", "🍇", "🍉", "⭐", "💎"];
const slots = [
  document.getElementById("slot1"),
  document.getElementById("slot2"),
  document.getElementById("slot3")
];

const spinButton = document.getElementById("spinButton");
const resultText = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const betAmountSelect = document.getElementById("betAmount");
const historyList = document.getElementById("historyList");
const freeSpinsDisplay = document.getElementById("freeSpins");

let score = 1000;
let freeSpins = 0;
let winStreak = 0;

spinButton.addEventListener("click", () => {
  const bet = parseInt(betAmountSelect.value);
  let usingFreeSpin = false;

  // เช็คฟรีสปินก่อน
  if (freeSpins > 0) {
    usingFreeSpin = true;
    freeSpins--;
    freeSpinsDisplay.textContent = freeSpins;
  } else {
    // หักคะแนนเดิมพัน
    if (score < bet) {
      resultText.textContent = "❌ คุณมีคะแนนไม่พอสำหรับเดิมพันนี้!";
      return;
    }
    score -= bet;
    scoreDisplay.textContent = score;
  }

  // เอฟเฟกต์หมุน
  slots.forEach(slot => {
    slot.classList.add("spinning");
    slot.textContent = "🔄";
  });
  resultText.textContent = "กำลังหมุน...";

  setTimeout(() => {
    const results = slots.map(slot => {
      const rand = Math.floor(Math.random() * slotItems.length);
      slot.textContent = slotItems[rand];
      slot.classList.remove("spinning");
      return slotItems[rand];
    });

    let spinResultText = "";
    let win = false;

    if (results[0] === results[1] && results[1] === results[2]) {
      // ชนะ!
      const reward = bet * 5;
      score += reward;
      resultText.textContent = `🎉 ชนะ! คุณได้รับ ${reward} คะแนน`;
      win = true;
      winStreak++;

      // โบนัสฟรีสปินเมื่อชนะ 3 ครั้งติด
      if (winStreak >= 3) {
        freeSpins++;
        freeSpinsDisplay.textContent = freeSpins;
        resultText.textContent += ` 🎁 โบนัสฟรีสปิน +1!`;
        winStreak = 0;
      }

    } else {
      resultText.textContent = `😢 คุณแพ้ - เสีย ${usingFreeSpin ? 0 : bet} คะแนน`;
      winStreak = 0;
    }

    scoreDisplay.textContent = score;

    // เพิ่มประวัติ
    const historyItem = document.createElement("li");
    historyItem.textContent = `🎲 [${results.join(" ")}] | เดิมพัน: ${usingFreeSpin ? "ฟรีสปิน" : bet} | ผลลัพธ์: ${win ? "ชนะ" : "แพ้"}`;
    historyList.prepend(historyItem); // แสดงรายการล่าสุดบนสุด

    // ปิดปุ่มถ้าคะแนนหมด
    if (score <= 0 && freeSpins <= 0) {
      spinButton.disabled = true;
      resultText.textContent = "💀 คะแนนหมดแล้ว! โหลดหน้าใหม่เพื่อเริ่มใหม่";
    }

  }, 1000);
});
const resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", () => {
  // รีเซ็ตค่าทั้งหมด
  score = 1000;
  freeSpins = 0;
  winStreak = 0;

  // อัปเดต UI
  scoreDisplay.textContent = score;
  freeSpinsDisplay.textContent = freeSpins;
  resultText.textContent = "🎮 เริ่มเกมใหม่แล้ว!";
  spinButton.disabled = false;

  // รีเซ็ตช่องสล็อต
  const defaultIcons = ["🍒", "🍋", "🍊"];
  slots.forEach((slot, i) => {
    slot.textContent = defaultIcons[i];
  });

  // ล้างประวัติ
  historyList.innerHTML = "";
});
