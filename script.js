const openButton = document.getElementById("open-letter");
const letterSection = document.getElementById("letter-section");
const yesBtn = document.getElementById("yes-btn");
const maybeBtn = document.getElementById("maybe-btn");
const response = document.getElementById("response-message");
const heartsContainer = document.querySelector(".floating-hearts");

openButton.addEventListener("click", () => {
  letterSection.classList.remove("hidden");
  setTimeout(() => {
    letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 60);
});

function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = ["♡", "♥", "୨୧"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";
  heart.style.fontSize = (13 + Math.random() * 16) + "px";
  heart.style.color = ["#e88ea7", "#d57d98", "#e6a3b7"][Math.floor(Math.random() * 3)];

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}

setInterval(createFloatingHeart, 900);

function heartBurst() {
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("div");
    heart.className = "pop-heart";
    heart.textContent = ["♡", "♥", "✨"][Math.floor(Math.random() * 3)];
    heart.style.setProperty("--x", `${(Math.random() - .5) * 520}px`);
    heart.style.setProperty("--y", `${(Math.random() - .5) * 420}px`);
    heart.style.color = ["#d16f8f", "#e88ea7", "#c86f86"][Math.floor(Math.random() * 3)];
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1400);
  }
}

yesBtn.addEventListener("click", () => {
  response.textContent = "Okay now I’m emotional 😭♡ thank you for giving me another chance.";
  heartBurst();
});

maybeBtn.addEventListener("click", () => {
  response.textContent = "That’s okay. Take all the time you need — I mean that. 🤍";
});
