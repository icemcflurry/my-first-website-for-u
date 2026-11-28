const envelope = document.getElementById("envelope");
const heroCard = document.querySelector(".hero-card");
const readLetter = document.getElementById("read-letter");
const letter = document.getElementById("letter");
const finalButton = document.getElementById("final-button");
const finalMessage = document.getElementById("final-message");

function openEnvelope() {
  if (envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  heroCard.classList.add("opened");
  envelope.setAttribute("aria-expanded", "true");
  heartBurst(18);
}

envelope.addEventListener("click", (event) => {
  if (event.target.closest("#read-letter")) return;
  openEnvelope();
});

envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openEnvelope();
  }
});

readLetter.addEventListener("click", (event) => {
  event.stopPropagation();
  letter.classList.remove("hidden");
  setTimeout(() => {
    letter.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
  heartBurst(24);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

if (finalButton) {
  finalButton.addEventListener("click", () => {
    finalMessage.classList.add("show");
    finalButton.textContent = "i'll be here ♡";
    finalButton.disabled = true;
    heartBurst(24);
  });
}

function heartBurst(count = 18) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.textContent = ["♡", "♥", "✨"][Math.floor(Math.random() * 3)];
    Object.assign(h.style, {
      position: "fixed",
      left: "50%",
      top: "50%",
      zIndex: 100,
      pointerEvents: "none",
      color: ["#dd7f9d", "#efb4c5", "#7e2945"][Math.floor(Math.random() * 3)],
      fontSize: `${15 + Math.random() * 12}px`,
      opacity: "1",
      transition: "transform 1s ease-out, opacity 1s ease-out"
    });

    document.body.appendChild(h);

    requestAnimationFrame(() => {
      h.style.transform =
        `translate(${(Math.random() - 0.5) * 500}px, ${(Math.random() - 0.5) * 380}px) scale(1.4)`;
      h.style.opacity = "0";
    });

    setTimeout(() => h.remove(), 1100);
  }
}

setInterval(() => {
  const h = document.createElement("div");
  h.className = "floating-heart";
  h.textContent = ["♡", "♥", "୨୧"][Math.floor(Math.random() * 3)];
  h.style.left = `${Math.random() * 100}vw`;
  h.style.animationDuration = `${8 + Math.random() * 6}s`;
  h.style.color = ["#dd7f9d", "#efb4c5", "#8d3c59"][Math.floor(Math.random() * 3)];
  h.style.fontSize = `${13 + Math.random() * 13}px`;
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 15000);
}, 1200);
