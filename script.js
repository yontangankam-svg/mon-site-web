let chapter = 0;

const texts = [
  "Bienvenue dans Quest ❤️",
  "Parfois, une simple conversation change tout...",
  "Et si aujourd’hui était ce moment ? 🌸"
];

function start() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("chapters").classList.remove("hidden");
  typeText();
}

function typeText() {
  const el = document.getElementById("chapterText");
  el.innerText = texts[chapter];
}

function nextChapter() {
  chapter++;

  if (chapter < texts.length) {
    typeText();
  } else {
    document.getElementById("chapters").classList.add("hidden");
    document.getElementById("final").classList.remove("hidden");
  }
}

/* MUSIC */
document.getElementById("musicBtn").onclick = () => {
  const music = document.getElementById("music");
  if (music.paused) music.play();
  else music.pause();
};

/* BUTTON THAT RUNS AWAY */
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});