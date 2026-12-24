// La Boussole de Noël : direction et distance entre deux villes.
const EARTH = 6371, RAD = Math.PI / 180, START_KM = 800;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function distance(a, b) {
  const h = Math.sin((b.lat - a.lat) * RAD / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin((b.lon - a.lon) * RAD / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.sqrt(h));
}
// Trajet et angle tels qu'on les voit sur la carte plate, par le côté le plus court.
const mercY = lat => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2));
const flat = (a, b) => ({ x: ((b.lon - a.lon + 540) % 360 - 180) * RAD, y: mercY(b.lat) - mercY(a.lat) });
function bearing(a, b) { const o = flat(a, b); return (Math.atan2(o.x, o.y) / RAD + 360) % 360; }
// 500 points pour la direction, 500 points pour la distance.
function compassScore(a, r) {
  if (!a) return 0;
  const off = Math.abs((a.deg - r.deg + 540) % 360 - 180);
  const dir = 500 * Math.max(0, 1 - off / 90);
  const far = a.km == null ? 0 : 500 * Math.max(0, 1 - Math.abs(a.km - r.km) / Math.max(r.km, 2000));
  return Math.round(dir + far);
}
function compassRounds(n) {
  const pool = CITIES.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const out = [];
  while (out.length < n) {
    const from = pool.shift();
    const i = pool.findIndex(c => { const d = distance(from, c); return d > 600 && d < 17000 && Math.abs(flat(from, c).x) < 2.8; });
    const to = pool.splice(i, 1)[0];
    out.push({ from, to, km: distance(from, to), deg: bearing(from, to), answers: {} });
  }
  return out;
}

// Réduit un nom de ville trop long plutôt que de le couper en deux.
function fitNames() {
  for (const e of document.querySelectorAll('#question .place b')) {
    e.style.fontSize = ''; e.style.overflowWrap = 'normal';
    let size = parseFloat(getComputedStyle(e).fontSize);
    while (e.scrollWidth > e.clientWidth + 1 && size > 12) e.style.fontSize = (size -= 1) + 'px';
  }
}
addEventListener('resize', () => { if (G.game === 'boussole') fitNames(); });

GAMES.boussole = {
  title: 'La Boussole de Noël', tagline: 'Dans quelle direction, à quelle distance ?', seconds: 45,
  rules: ['L’écran montre une ville de départ et une ville à trouver.', 'Sur le téléphone, tournez la flèche vers cette ville.', 'Écrivez la distance en kilomètres, puis validez. Vous avez 45 secondes.'],
  hint: 'Repères : Paris – New York, 5\u00a0800\u00a0km. Le bout du monde, 20\u00a0000\u00a0km.',
  makeRounds: compassRounds, score: compassScore,
  phone: ({ from: a, to: b }) => ({ from: [a.name, a.country, a.flag], to: [b.name, b.country, b.flag] }),
  clean(a) {
    const deg = Number(a.deg), km = a.km == null ? null : Number(a.km);
    return Number.isFinite(deg) && (km === null || (Number.isFinite(km) && km >= 0)) ? { deg: ((deg % 360) + 360) % 360, km: km === null ? null : Math.min(km, 20000) } : null;
  },
  guess: a => `${dirName(a.deg)} ${Math.round(a.deg)}°, ${a.km == null ? 'sans distance' : fmt(a.km) + '\u00a0km'}`,
  show(r, asking, animate) {
    $('question').replaceChildren(place('from', r.from.name, r.from.country, r.from.flag, ''), place('to', r.to.name, r.to.country, r.to.flag, ''));
    $('question').classList.toggle('compact', !asking);
    fitNames();
    $('truth').textContent = `${dirName(r.deg)}, ${Math.round(r.deg)}°, à ${fmt(r.km)}\u00a0km`;
    showMap(animate);
  },
};

// ---------- Carte plate (Mercator), recentrée sur la longitude de la ville de départ ----------
// La direction demandée est l'angle vu sur la carte. Les réponses y sont tracées
// à l'échelle du vrai trajet : une réponse parfaite tombe pile sur la ville.
const cv = $('map'), cx = cv.getContext('2d');
let fine, coarse, home, frame;
async function loadMaps() {
  const get = async f => { const t = await (await fetch('lib/' + f)).json(); return { land: topojson.feature(t, t.objects.countries), lines: topojson.mesh(t, t.objects.countries, (a, b) => a !== b) }; };
  [fine, coarse] = await Promise.all([get('countries-50m.json'), get('countries-110m.json')]);
}
const box = () => ({ w: cv.clientWidth, h: cv.clientHeight });
// Une vue = centre (x, y) et demi-largeur, en radians de carte.
function startView(r) { return { x: 0, y: mercY(r.from.lat), hw: Math.min(1, START_KM / EARTH / Math.cos(r.from.lat * RAD)) }; }
function along(r, deg, km) {
  const o = flat(r.from, r.to), len = Math.hypot(o.x, o.y) * km / r.km;
  return [len * Math.sin(deg * RAD), mercY(r.from.lat) + len * Math.cos(deg * RAD)];
}
function endView(r) {
  const { w, h } = box(), q = h / w, y0 = mercY(r.from.lat);
  const pts = [[0, y0], along(r, r.deg, r.km), ...Object.values(r.answers).filter(a => a.km != null).map(a => along(r, a.deg, a.km))]
    .map(([x, y]) => [Math.max(-3, Math.min(3, x)), Math.max(-1.4, Math.min(2.4, y))]);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), yA = Math.min(...ys), yB = Math.max(...ys);
  const hw = Math.min(Math.PI, Math.max(startView(r).hw, (x1 - x0) / 2 * 1.35, (yB - yA) / 2 / q * 1.5));
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));
  return { x: clamp((x0 + x1) / 2, Math.PI - hw), y: clamp((yA + yB) / 2, Math.max(0, Math.PI - hw * q)), hw };
}
function draw(view, world, progress, truth = 1) {
  const r = cur(), { w, h } = box();
  if (!fine || !w) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const k = w / 2 / view.hw, close = view.hw < .5;
  const proj = d3.geoMercator().rotate([-r.from.lon, 0]).scale(k).translate([w / 2 - view.x * k, h / 2 + view.y * k]).clipExtent([[-4, -4], [w + 4, h + 4]]).precision(.5);
  const path = d3.geoPath(proj, cx);
  cx.fillStyle = '#1b6a86'; cx.fillRect(0, 0, w, h);
  cx.beginPath(); path(world.land); cx.fillStyle = '#ffffff'; cx.fill();
  if (home) { cx.beginPath(); path(home); cx.fillStyle = '#7fd69f'; cx.fill(); }
  cx.beginPath(); path(world.lines); cx.strokeStyle = '#9db4c4'; cx.lineWidth = close ? 1.5 : .7; cx.stroke();
  if (close) { cx.beginPath(); path(world.land); cx.strokeStyle = '#5d9ab3'; cx.lineWidth = 1; cx.stroke(); }
  const px = ([x, y]) => [w / 2 + (x - view.x) * k, h / 2 - (y - view.y) * k];
  const at = (deg, km) => { const [x, y] = px(along(r, deg, km)); return [Math.max(26, Math.min(w - 26, x)), Math.max(26, Math.min(h - 26, y))]; };
  const [sx, sy] = px([0, mercY(r.from.lat)]);
  const fs = Math.max(15, w / 44);
  const tag = (x, y, text, bg, fg, big) => {
    cx.font = `700 ${big ? fs * 1.35 : fs}px Bricolage,sans-serif`;
    const tw = cx.measureText(text).width + fs, th = fs * (big ? 1.9 : 1.5);
    x = Math.max(tw / 2 + 8, Math.min(w - tw / 2 - 8, x)); y = Math.max(th / 2 + 8, Math.min(h - th / 2 - 8, y));
    cx.fillStyle = bg; cx.beginPath(); cx.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2); cx.fill();
    cx.fillStyle = fg; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, y + 1);
  };
  const dot = (x, y, rad, col) => { cx.beginPath(); cx.arc(x, y, rad, 0, 7); cx.fillStyle = col; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = '#0d2b2a'; cx.stroke(); };
  if (progress != null) {
    const goal = at(r.deg, r.km), done = progress === 1 && truth;
    if (done) route(sx, sy, ...goal);
    for (const p of list()) {
      const a = r.answers[p.id]; if (!a || a.km == null) continue;
      const [x, y] = at(a.deg, a.km * progress);
      cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(x, y); cx.strokeStyle = '#0d2b2a'; cx.lineWidth = 6; cx.stroke(); cx.strokeStyle = p.color; cx.lineWidth = 3; cx.stroke();
      dot(x, y, 7, p.color);
      if (progress === 1) {
        const near = truth && y > goal[1] && y - goal[1] < fs * 4 && Math.abs(x - goal[0]) < fs * 9;
        tag(x, near ? Math.max(y + fs * 1.4, goal[1] + fs * 3.7) : y - fs * 1.3, p.name, '#0d2b2a', p.color);
      }
    }
    if (done) { dot(...goal, 13, '#ffd76a'); tag(goal[0], goal[1] + fs * 1.9, `Arrivée : ${r.to.name}`, '#ffd76a', '#3d0610', true); }
  }
  dot(sx, sy, progress == null ? 14 : 9, '#17704a');
  if (progress == null) tag(sx, sy + fs * 2.2, `Départ : ${r.from.name}`, '#17704a', '#fff', true);
  return { from: [sx, sy], to: at(r.deg, r.km) };
}
function route(x0, y0, x1, y1) { cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.strokeStyle = '#c42b22'; cx.lineWidth = 5; cx.stroke(); cx.setLineDash([]); }
function showMap(animate) {
  cancelAnimationFrame(frame);
  if (!fine) return;
  const r = cur(), start = startView(r);
  home = fine.land.features.find(f => d3.geoContains(f, [r.from.lon, r.from.lat]));
  if (G.phase === 'question') { draw(start, fine, null); return; }
  const end = endView(r), detail = end.hw < 1 ? fine : coarse, last = () => draw(end, detail, 1);
  if (!animate || calm) return last();
  // Le trajet se dessine jusqu'à la bonne réponse.
  const fly = () => {
    const pos = draw(end, detail, 1, 0); if (!pos) return;
    const back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height; back.getContext('2d').drawImage(cv, 0, 0);
    const { w } = box(), dpr = cv.width / w, [x0, y0] = pos.from, dx = pos.to[0] - x0, dy = pos.to[1] - y0, s0 = performance.now();
    const go = t => {
      const u = Math.min(1, Math.max(0, (t - s0) / 1100)), e = u * u * (3 - 2 * u), x = x0 + dx * e, y = y0 + dy * e;
      if (u >= 1) return last();
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(back, 0, 0); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      route(x0, y0, x, y);
      frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
  };
  const t0 = performance.now(), ZOOM = 1500, FLY = 1300;
  const step = t => {
    const z = Math.min(1, Math.max(0, (t - t0) / ZOOM)), e = z * z * (3 - 2 * z), f = Math.min(1, Math.max(0, (t - t0 - ZOOM) / FLY));
    if (f >= 1) return fly();
    const hw = start.hw * (end.hw / start.hw) ** e, g = end.hw === start.hw ? e : (hw - start.hw) / (end.hw - start.hw);
    draw({ x: end.x * g, y: start.y + (end.y - start.y) * g, hw }, coarse, z < 1 ? 0 : (1 - (1 - f) ** 3) * .999);
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
addEventListener('resize', () => { if (G.game !== 'boussole') return; if (G.phase === 'question' || G.phase === 'reveal') showMap(false); });



Promise.all([loadMaps(), document.fonts.load('700 20px Bricolage')]).then(() => { if (G.game === 'boussole' && (G.phase === 'question' || G.phase === 'reveal')) showMap(false); });
