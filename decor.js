// Neige discrète, sur l'ordinateur et les téléphones.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = document.body.classList.contains('phone');
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.id = 'snow'; c.setAttribute('aria-hidden', 'true'); document.body.prepend(c);
  let flakes = [];
  const fill = () => {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: phone ? 32 : 100 }, () => { const z = Math.random(); return { x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + z * (phone ? 2 : 3), v: 14 + z * 34, s: Math.random() * 6, a: .35 + z * .5 }; });
  };
  function paint(t, dt) {
    g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.v * dt; if (f.y > c.height + 8) { f.y = -8; f.x = Math.random() * c.width; }
      g.globalAlpha = f.a; g.beginPath(); g.arc(f.x + Math.sin(t / 1800 + f.s) * 14, f.y, f.r, 0, 7); g.fill();
    }
  }
  fill(); addEventListener('resize', fill);
  if (still) { paint(0, 0); return; }
  let last = 0;
  requestAnimationFrame(function loop(t) { if (t - last > 30) { paint(t, Math.min(.1, (t - last) / 1000)); last = t; } requestAnimationFrame(loop); });
})();
