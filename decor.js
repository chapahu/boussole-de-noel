// Décor de Noël commun à l'ordinateur et aux téléphones.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = document.body.classList.contains('phone');
  const fir = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0h10v14H-5z" fill="#5b3420"/><path d="M0-86l20 32H9l18 28H14L34 2h-68l20-28h-13l18-28h-11z" fill="#14593a"/><path d="M0-86l20 32-9-4-6 6-6-5-7 5-6-4z M-27-26l9-14 8 6 9-5 9 6 9-7 10 14-10-4-8 6-9-5-9 5-9-6z" fill="#fff"/><circle cx="-8" cy="-12" r="4" fill="#ffd76a"/><circle cx="10" cy="-20" r="4" fill="#ff5a52"/><circle cx="4" cy="-46" r="3.5" fill="#7fd4ff"/><path d="M0-100l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd76a"/></g>`;
  const house = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-34-40h68V4h-68z" fill="${c}"/><path d="M14-86h12v28H14z" fill="#5b2a22"/><path d="M12-90h16v7H12z" fill="#fff"/><path d="M-44-38L0-78l44 40z" fill="#fff"/><path d="M-24-30h17v17h-17zM7-30h17v17H7z" fill="#ffd76a" class="glow"/><path d="M-6-14H8V4H-6z" fill="#5b2a22"/><circle cx="1" cy="-20" r="5" fill="none" stroke="#1f8a50" stroke-width="3"/></g>`;
  const snowman = `<g transform="translate(720 146)"><circle r="26" fill="#fff"/><circle cy="-36" r="19" fill="#fff"/><path d="M-15-51h30v-5H9v-20H-9v20h-6z" fill="#26201f"/><path d="M-9-60H9v4H-9z" fill="#e23239"/><circle cx="-6" cy="-40" r="2.4"/><circle cx="7" cy="-40" r="2.4"/><path d="M1-36l17 4-17 3z" fill="#ff8b2e"/><path d="M-17-23q17 9 34 0v7q-17 8-34 0zM6-17l9 24-8 2-7-24z" fill="#1f8a50"/><circle cy="4" r="2.6"/><circle cy="14" r="2.6"/><path d="M-24-8l-22-16M24-8l22-18" stroke="#5b3420" stroke-width="4" stroke-linecap="round"/></g>`;
  const bulbs = ['#ffd76a', '#5fe08f', '#7fd4ff', '#ff9de0', '#fff'];
  const n = phone ? 9 : 22, W = n * 60;
  const wire = Array.from({ length: n }, (_, i) => `Q${i * 60 + 30} 34 ${i * 60 + 60} 6`).join('');
  const lamps = Array.from({ length: n }, (_, i) => `<g transform="translate(${i * 60 + 30} 20)" class="lamp" style="--d:${(i % 5) * .35}s;fill:${bulbs[i % 5]}"><path d="M-4-2h8v6h-8z" fill="#14593a"/><path d="M0 3c9 5 8 16 0 22-8-6-9-17 0-22z"/></g>`).join('');
  const scene = document.createElement('div');
  scene.id = 'scene'; scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = `<i class="moon"></i><canvas id="snow"></canvas>${phone ? '' : `<img class="ride" src="sleigh.svg" alt="">`}
    <svg class="hills" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice"><path d="M0 110Q260 20 560 105T1080 90T1440 80V200H0z" fill="#f3c9c6"/>${fir(90, 108, .7)}${fir(170, 96, .9)}${house(330, 92, '#a8322c')}${fir(430, 104, .75)}${house(1010, 106, '#1c6b48')}${fir(1110, 100, .95)}${fir(1200, 96, .7)}${house(1310, 96, '#b8742c')}<path d="M0 150Q340 90 740 152T1440 130V200H0z" fill="#fff"/>${fir(560, 142, .9)}${snowman}${fir(870, 154, .8)}</svg>
    <svg class="lights" viewBox="0 0 ${W} 48" preserveAspectRatio="xMidYMin ${phone ? 'meet' : 'slice'}"><path d="M0 6${wire}" fill="none" stroke="#14593a" stroke-width="4"/>${lamps}</svg>`;
  document.body.prepend(scene);

  const c = document.getElementById('snow'), g = c.getContext('2d');
  let flakes = [];
  const fill = () => {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: phone ? 45 : 150 }, () => { const z = Math.random(); return { x: Math.random() * c.width, y: Math.random() * c.height, r: 1.5 + z * (phone ? 3 : 5), v: 18 + z * 55, s: Math.random() * 6, star: z > .8 }; });
  };
  function paint(t, dt) {
    g.clearRect(0, 0, c.width, c.height); g.fillStyle = g.strokeStyle = 'rgba(255,255,255,.88)';
    for (const f of flakes) {
      f.y += f.v * dt; if (f.y > c.height + 12) { f.y = -12; f.x = Math.random() * c.width; }
      const x = f.x + Math.sin(t / 1400 + f.s) * 18;
      g.beginPath();
      if (f.star) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + f.s + t / 3000, q = f.r * 1.7; g.moveTo(x - q * Math.cos(a), f.y - q * Math.sin(a)); g.lineTo(x + q * Math.cos(a), f.y + q * Math.sin(a)); } g.lineWidth = 1.8; g.stroke(); }
      else { g.arc(x, f.y, f.r, 0, 7); g.fill(); }
    }
  }
  fill(); addEventListener('resize', fill);
  if (still) { paint(0, 0); return; }
  let last = 0;
  requestAnimationFrame(function loop(t) { if (t - last > 30) { paint(t, Math.min(.1, (t - last) / 1000)); last = t; } requestAnimationFrame(loop); });
})();
