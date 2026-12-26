
const startBtn = document.getElementById("startBtn");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");
const music = document.getElementById("bgMusic");

async function playMusic() {
  if (!music) return;

  try {
    await music.play();

    musicBtn.textContent = "Ⅱ";
    musicBtn.setAttribute("aria-label", "Pause music");
    musicLabel.textContent = "Now playing our song";
  } catch (error) {
    musicLabel.textContent = "Music couldn't load. Check the audio link.";
    console.error("Audio error:", error);
  }
}

startBtn.addEventListener("click", () => {
  document.getElementById("memories").scrollIntoView({
    behavior: "smooth"
  });

  playMusic();
});

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();

    musicBtn.textContent = "♫";
    musicBtn.setAttribute("aria-label", "Play music");
    musicLabel.textContent = "A song for our memories";
  }
});

music.addEventListener("error", () => {
  musicLabel.textContent = "Audio file unavailable";
  console.error("Audio file failed to load");
});
