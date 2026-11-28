const letter = document.getElementById('letter');
const finalButton = document.getElementById('final-button');
const finalMessage = document.getElementById('final-message');

const openEnvelope = document.getElementById('open-envelope');
const readLetter = document.getElementById('read-letter');
const envelopeShell = document.getElementById('envelope-shell');
const heroCard = document.querySelector('.envelope-hero');

openEnvelope.addEventListener('click', () => {
  envelopeShell.classList.add('open');
  heroCard.classList.add('cover-opened');
  heartBurst(18);
});

readLetter.addEventListener('click', () => {
  letter.classList.remove('hidden');
  setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  heartBurst(24);
});

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: .1 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

finalButton.addEventListener('click', () => {
  finalMessage.classList.add('show');
  finalButton.textContent = "i'll be here ♡";
  finalButton.disabled = true;
  heartBurst(26);
});

function heartBurst(count = 20) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.className = 'heart-pop';
    h.textContent = ['♡','♥','✨'][Math.floor(Math.random()*3)];
    h.style.position = 'fixed';
    h.style.left = '50%';
    h.style.top = '50%';
    h.style.zIndex = '100';
    h.style.pointerEvents = 'none';
    h.style.color = ['#cf718e','#e7a4b8','#8c3d58'][Math.floor(Math.random()*3)];
    h.style.fontSize = (16 + Math.random()*12) + 'px';
    h.style.transition = 'all 1.1s ease-out';
    document.body.appendChild(h);

    requestAnimationFrame(() => {
      h.style.transform = `translate(${(Math.random()-.5)*520}px, ${(Math.random()-.5)*420}px) scale(1.5)`;
      h.style.opacity = '0';
    });

    setTimeout(() => h.remove(), 1200);
  }
}

setInterval(() => {
  const h = document.createElement('div');
  h.className = 'floating-heart';
  h.textContent = ['♡','♥','୨୧'][Math.floor(Math.random()*3)];
  h.style.left = Math.random()*100 + 'vw';
  h.style.animationDuration = (8 + Math.random()*6) + 's';
  h.style.color = ['#cf718e','#e7a4b8','#8c3d58'][Math.floor(Math.random()*3)];
  h.style.fontSize = (13 + Math.random()*14) + 'px';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 15000);
}, 1100);
