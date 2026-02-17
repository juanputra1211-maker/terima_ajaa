const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const rain = document.getElementById("rain");
const music = document.getElementById("bgMusic");

// Tombol No kabur
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// Klik Yes
yesBtn.addEventListener("click", () => {
  music.play();

  question.style.display = "none";
  buttons.style.display = "none";
  message.classList.remove("hidden");

  startTyping();
});

function startTyping() {
  const lines = [
    "Wehehe:3",
    "",
    "Terpaksa ya?😂",
    "",
    "Jujur... Gua udah lama suka sama lu...",
    "",
    "Kalau lu gamau gapapa, Tapi kasih tau alesan nya, Karena udah mau puasa atau karena emang gamau 😊✌️",
    "",
    "Kalau karena puasa, gua bisa nunggu sampe selesai kok, Toh cuma sebulan doang",
  ];

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) {
      showFinalSlide();
      return;
    }

    let text = lines[lineIndex];
    let charIndex = 0;

    function typeChar() {
      if (charIndex < text.length) {
        message.innerHTML += text.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 55); // lebih pelan
      } else {
        message.innerHTML += "\n";
        lineIndex++;
        setTimeout(typeLine, 900); // jeda antar kalimat
      }
    }

    typeChar();
  }

  typeLine();
}

function showFinalSlide() {
  setTimeout(() => {
    message.style.opacity = "0";

    setTimeout(() => {
      message.innerHTML =
        "Jadi... Gimana? Di terima ga? Oh iya, jangan kasih tau even ama wahyu yaa 😂";
      message.style.fontSize = "2.8rem";
      message.style.textAlign = "center";
      message.style.opacity = "1";

      startRain();
    }, 800);
  }, 1500);
}

function startRain() {
  rain.classList.remove("hidden");

  for (let i = 0; i < 60; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 3 + "s";
    rain.appendChild(heart);
  }
}
