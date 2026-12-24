const EARTH = 6371, RAD = Math.PI / 180, START_KM = 800;
const COLORS = ['#ff6b5e', '#ffc94d', '#6fd3ff', '#b6e86a', '#ff9de0', '#c5a6ff', '#ff9f45', '#5fe3c0', '#f4f1e6', '#8fb3ff', '#e0c08a', '#ff7fa5'];
const FACES = ['🎅', '🦌', '⛄', '🎄', '🐧', '🍪', '🔔', '🧦', '🎁', '🦉', '🐻', '🍫', '🦊', '🍊', '🐑', '🕯️'];
const sleigh = new Image(); sleigh.src = 'sleigh.svg';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- État (conservé si on recharge la page) ----------
let G = JSON.parse(sessionStorage.getItem('boussole') || 'null') ||
  { room: rid(5), gid: rid(6), phase: 'lobby', n: 0, total: 8, rounds: [], players: {}, deadline: 0 };
const seen = {};
let lastStamp = 0;
const save = () => sessionStorage.setItem('boussole', JSON.stringify(G));
const list = () => Object.values(G.players);
const cur = () => G.rounds[G.n];

// ---------- Calculs ----------
function distance(a, b) {
  const h = Math.sin((b.lat - a.lat) * RAD / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin((b.lon - a.lon) * RAD / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.sqrt(h));
}
// Trajet et angle tels qu'on les voit sur la carte plate, par le côté le plus court.
const mercY = lat => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2));
const flat = (a, b) => ({ x: ((b.lon - a.lon + 540) % 360 - 180) * RAD, y: mercY(b.lat) - mercY(a.lat) });
function bearing(a, b) { const o = flat(a, b); return (Math.atan2(o.x, o.y) / RAD + 360) % 360; }
// 500 points pour la direction, 500 points pour la distance.
function score(a, r) {
  if (!a) return 0;
  const off = Math.abs((a.deg - r.deg + 540) % 360 - 180);
  const dir = 500 * Math.max(0, 1 - off / 90);
  const far = a.km == null ? 0 : 500 * Math.max(0, 1 - Math.abs(a.km - r.km) / Math.max(r.km, 2000));
  return Math.round(dir + far);
}
function makeRounds(n) {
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
function ranking() {
  const p = list().sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
  p.forEach((x, i) => { x.rank = i && p[i - 1].pts === x.pts ? p[i - 1].rank : i + 1; });
  return p;
}

// ---------- Réseau ----------
const base = ROOT + G.room;
const send = connect(base + '/p', onPlayer);
function broadcast() {
  lastStamp = Math.max(Date.now(), lastStamp + 1);
  const m = { s: lastStamp, gid: G.gid, phase: G.phase, n: G.n, total: G.total };
  if (G.phase === 'question' || G.phase === 'reveal') {
    const { from: a, to: b } = cur();
    m.from = [a.name, a.country, a.flag]; m.to = [b.name, b.country, b.flag];
    m.left = Math.max(0, G.deadline - Date.now());
    m.got = Object.keys(cur().answers);
  }
  if (G.phase === 'reveal' || G.phase === 'final') m.res = Object.fromEntries(list().map(p => [p.id, [p.last, p.pts, p.rank]]));
  m.in = list().map(p => p.id);
  m.av = Object.fromEntries(list().map(p => [p.id, p.av]));
  send(base + '/h', m);
}
function onPlayer(m) {
  if (typeof m.id !== 'string' || !/^[A-Z0-9]{8,16}$/.test(m.id) || typeof m.name !== 'string') return;
  const name = m.name.trim().slice(0, 14);
  if (!name) return;
  seen[m.id] = Date.now();
  let p = G.players[m.id], changed = false;
  if (!p) {
    if (list().length >= 30) return;
    p = G.players[m.id] = { id: m.id, name, pts: 0, last: 0, rank: 0, color: COLORS[list().length % COLORS.length], av: FACES[list().length % FACES.length] };
    changed = true;
  } else if (p.name !== name) { p.name = name; changed = true; }
  const a = m.ans;
  if (a && G.phase === 'question' && a.gid === G.gid && a.n === G.n && !cur().answers[m.id]) {
    const deg = Number(a.deg), km = a.km == null ? null : Number(a.km);
    if (Number.isFinite(deg) && (km === null || (Number.isFinite(km) && km >= 0))) {
      cur().answers[m.id] = { deg: ((deg % 360) + 360) % 360, km: km === null ? null : Math.min(km, 20000) };
      changed = true;
    }
  }
  if (changed) { save(); broadcast(); if (G.phase === 'lobby') renderLobby(); else if (G.phase === 'question') renderAnswered(); }
}
setInterval(broadcast, 2000);

// ---------- Déroulement ----------
function start() {
  G.total = Number($('rounds').value);
  G.gid = rid(6); G.n = 0; G.rounds = makeRounds(G.total);
  list().forEach(p => { p.pts = p.last = p.rank = 0; });
  ask();
}
function ask() {
  G.phase = 'question';
  G.deadline = Date.now() + ROUND_SECONDS * 1000;
  save(); broadcast(); render();
}
function reveal() {
  if (G.phase !== 'question') return;
  G.phase = 'reveal';
  list().forEach(p => { p.last = score(cur().answers[p.id], cur()); p.pts += p.last; });
  ranking(); save(); broadcast(); render(true);
}
function next() {
  if (G.phase !== 'reveal') return;
  if (G.n + 1 < G.total) { G.n++; ask(); } else { G.phase = 'final'; save(); broadcast(); render(); }
}
let allIn = 0;
setInterval(() => {
  if (G.phase !== 'question') { allIn = 0; return; }
  const left = G.deadline - Date.now(), sec = Math.max(0, Math.ceil(left / 1000));
  $('timer').textContent = sec;
  $('timer').classList.toggle('hurry', sec <= 5);
  const active = list().filter(p => Date.now() - (seen[p.id] || 0) < 12000);
  const done = active.length && active.every(p => cur().answers[p.id]);
  if (done) allIn ||= Date.now(); else allIn = 0;
  // Petite marge après zéro : les téléphones envoient automatiquement leur réponse.
  if (left < -2000 || (allIn && Date.now() - allIn > 900)) reveal();
}, 100);

// ---------- Affichage ----------
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function show(id) { ['lobby', 'game', 'final'].forEach(s => { $(s).hidden = s !== id; }); }
function renderLobby() {
  const n = list().length;
  $('count').textContent = n ? plural(n, 'joueur') : 'En attente des joueurs…';
  $('players').replaceChildren(...list().map(p => { const li = el('li', '', `${p.av} ${p.name}`); li.style.setProperty('--c', p.color); return li; }));
  $('start').disabled = !n;
}
function renderAnswered() {
  $('answered').textContent = `${Object.keys(cur().answers).length} sur ${plural(list().length, 'joueur')} ${list().length > 1 ? 'ont' : 'a'} validé`;
}
function row(p, withGuess) {
  const li = el('li'); li.style.setProperty('--c', p.color);
  li.style.setProperty('--i', p.rank);
  li.append(el('span', 'rank', p.rank), el('span', 'face', p.av));
  const who = el('span', 'who'); who.append(el('b', '', p.name));
  if (withGuess) {
    const a = cur().answers[p.id];
    who.append(el('small', '', a ? `${dirName(a.deg)} ${Math.round(a.deg)}°, ${a.km == null ? 'sans distance' : fmt(a.km) + '\u00a0km'}` : 'Pas de réponse'));
  }
  li.append(who);
  if (withGuess) li.append(el('span', 'plus', '+' + fmt(p.last)));
  li.append(el('span', 'pts', fmt(p.pts)));
  return li;
}
function render(animate) {
  if (G.phase === 'lobby') { show('lobby'); renderLobby(); return; }
  if (G.phase === 'final') {
    show('final');
    const r = ranking(), w = r.filter(p => p.rank === 1);
    $('wlabel').textContent = w.length > 1 ? 'Égalité ! Bravo à' : 'Victoire de…';
    $('wname').textContent = w.map(p => p.name).join(' et ');
    $('wpts').textContent = plural(w[0]?.pts || 0, 'point');
    $('fboard').replaceChildren(...r.map(p => row(p)));
    $('fboard').classList.toggle('many', r.length > 8);
    confetti(); return;
  }
  show('game');
  const r = cur(), asking = G.phase === 'question';
  $('round').textContent = `Manche ${G.n + 1} sur ${G.total}`;
  $('question').replaceChildren(place('from', r.from.name, r.from.country, r.from.flag, ''), place('to', r.to.name, r.to.country, r.to.flag, ''));
  $('question').classList.toggle('compact', !asking);
  $('asking').hidden = !asking; $('results').hidden = asking; $('next').hidden = asking;
  if (asking) renderAnswered();
  else {
    $('truth').textContent = `${dirName(r.deg)}, ${Math.round(r.deg)}°, à ${fmt(r.km)}\u00a0km`;
    const rk = ranking();
    $('board').replaceChildren(...rk.map(p => row(p, true)));
    $('board').classList.toggle('many', rk.length > 6);
    $('next').textContent = G.n + 1 < G.total ? 'Manche suivante' : 'Voir le gagnant';
    $('next').focus({ preventScroll: true });
  }
  showMap(animate);
}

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
        tag(x, near ? Math.max(y + fs * 1.4, goal[1] + fs * 3.7) : y - fs * 1.3, `${p.av} ${p.name}`, '#0d2b2a', p.color);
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
  // Le traîneau du Père Noël apporte la bonne réponse.
  const fly = () => {
    const pos = draw(end, detail, 1, 0); if (!pos) return;
    const back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height; back.getContext('2d').drawImage(cv, 0, 0);
    const { w } = box(), dpr = cv.width / w, [x0, y0] = pos.from, dx = pos.to[0] - x0, dy = pos.to[1] - y0, sw = w * .24, s0 = performance.now();
    const go = t => {
      const u = Math.min(1, Math.max(0, (t - s0) / 1900)), e = u * u * (3 - 2 * u), x = x0 + dx * e, y = y0 + dy * e;
      if (u >= 1) return last();
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(back, 0, 0); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      route(x0, y0, x, y);
      cx.save(); cx.translate(x, y + Math.sin(t / 90) * 4); if (dx < 0) cx.scale(-1, 1);
      if (sleigh.complete && sleigh.naturalWidth) cx.drawImage(sleigh, -sw / 2, -sw * .3, sw, sw * .375);
      cx.restore(); frame = requestAnimationFrame(go);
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
addEventListener('resize', () => { if (G.phase === 'question' || G.phase === 'reveal') showMap(false); });

function confetti() {
  if (calm) return;
  const c = $('confetti'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const bits = Array.from({ length: 160 }, (_, i) => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 2 + Math.random() * 3, a: Math.random() * 6, c: COLORS[i % COLORS.length], f: i % 4 ? '' : ['🎁', '🎄', '⭐', '🍬', '🔔'][i % 5] }));
  const t0 = performance.now();
  (function step(t) {
    g.clearRect(0, 0, c.width, c.height);
    if (t - t0 > 9000 || G.phase !== 'final') return;
    for (const b of bits) { b.y += b.v; b.a += .06; g.save(); g.translate(b.x + Math.sin(b.a) * 12, b.y); g.rotate(b.a); if (b.f) { g.font = '34px serif'; g.fillText(b.f, -17, 12); } else { g.fillStyle = b.c; g.fillRect(-7, -4, 14, 8); } g.restore(); }
    requestAnimationFrame(step);
  })(t0);
}

// ---------- Mise en route ----------
const url = new URL('j/?' + G.room, location.href.split(/[?#]/)[0]).href;
$('link').textContent = url.replace(/^https?:\/\//, '');
{ const q = qrcode(0, 'M'); q.addData(url); q.make(); $('qr').innerHTML = q.createSvgTag({ scalable: true, margin: 2 }); }
$('start').onclick = start;
$('next').onclick = next;
$('again').onclick = () => { G.phase = 'lobby'; G.gid = rid(6); G.players = Object.fromEntries(list().filter(p => Date.now() - (seen[p.id] || 0) < 15000).map(p => [p.id, p])); save(); broadcast(); render(); };
keepAwake();
render();
Promise.all([loadMaps(), document.fonts.load('700 20px Bricolage')]).then(() => { if (G.phase === 'question' || G.phase === 'reveal') showMap(false); });
