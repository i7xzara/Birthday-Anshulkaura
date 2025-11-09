function validateLogin() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if (username === "anshulra24" && password === "anshulkweb24") {
    window.location.href = "main.html";
  } else {
    document.getElementById("error-message").innerText =
      "You're a stranger prohibited to access this web, because this web is only created with love by Zara for Anshul Kaura";
  }
}

const poemLines = [
  "Between the ticking of time ⏳ and the echo of dreams 🌌, you were born...",
  "Today 17 November 2025 📅, the sky seems to hum a new melody 🎶...",
  "Because you are not just a musician 🎤, you are a composer of life 🎼...",
  "In your hands, guitar strings 🎸 are not mere tools, but bridges 🌉...",
  "In your voice, there’s a truth that can’t be faked — like the first rain 🌧️...",
  "Today, I’m not just saying “happy birthday” 🎂 — I’m celebrating your existence...",
  "May every note you create become a light 💡 for those lost in silence...",
  "May every stage you step on become a sanctuary of beauty and courage 💖...",
  "And may your heart — the place where all melodies begin — always be filled...",
  "Thank you for being harmony in a world that’s often too loud 🔊...",
  "🎈 Happy birthday, My Moon 🌙 Anshul Kaura. Today, the universe applauds you 👏.",
  "HOPE YOU LIKE THE SURPRISES"
];

let currentLine = 0;
const poemText = document.getElementById("poem-line");
const nextBtn = document.getElementById("next-btn");

if (poemText && nextBtn) {
  poemText.innerText = poemLines[currentLine];
  nextBtn.onclick = () => {
    playClickSound();
    currentLine++;
    if (currentLine < poemLines.length - 1) {
      poemText.innerText = poemLines[currentLine];
      nextBtn.innerText = "Lanjutkan 🎶";
    } else {
      poemText.innerHTML = `<span class="final-message">${poemLines[currentLine]}</span><br><br><img src="your-photo.jpg" alt="Surprise Image" width="300"/>`;
      nextBtn.style.display = "none";
    }
  };
}

function playClickSound() {
  const audio = new Audio("click.mp3");
  audio.volume = 0.5;
  audio.play();
}