// ---------- STATE ----------
let noCount = 0;
let celebrationDone = false;

// ---------- NO BUTTON LOGIC ----------
function handleNoClick() {
  const noBtn = document.querySelector(".no-button");
  const yesBtn = document.querySelector(".yes-button");
  const gif = document.getElementById("gifDisplay");

  noCount++;

  // Change GIF based on NO attempts
  if (noCount === 1) {
    gif.src = "gif2.gif";
  } else {
    gif.src = "gif3.gif";
  }

  // Move NO button randomly
  const x = Math.random() * (window.innerWidth - 140);
  const y = Math.random() * (window.innerHeight - 140);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  // Grow YES button
  const size = parseFloat(getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = size * 1.25 + "px";
}

// ---------- YES BUTTON LOGIC ----------
function handleYesClick() {
  if (celebrationDone) return;
  celebrationDone = true;

  const gif = document.getElementById("gifDisplay");
  const music = document.getElementById("bgMusic");
  const message = document.getElementById("yesMessage");
  const yesBtn = document.querySelector(".yes-button");
  const noBtn = document.querySelector(".no-button");

  // Final GIF
  gif.src = "gif4.gif";

  // Play music
  music.play();

  // Show celebration text
  message.style.display = "block";

  // Lock UI
  yesBtn.disabled = true;
  noBtn.style.display = "none";

  // Celebration visuals
  document.body.classList.add("yes-mode");
  startConfetti();
}

// ---------- CONFETTI ----------
function startConfetti() {
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.innerText = "🎉";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.fontSize = Math.random() * 18 + 18 + "px";

      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3500);
    }, i * 60);
  }
}