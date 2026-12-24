const EARTH = 6371, RAD = Math.PI / 180, START_KM = 800;
const COLORS = ['#ff6b5e', '#ffc94d', '#6fd3ff', '#b6e86a', '#ff9de0', '#c5a6ff', '#ff9f45', '#5fe3c0', '#f4f1e6', '#8fb3ff', '#e0c08a', '#ff7fa5'];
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
function bearing(a, b) {
  const dl = (b.lon - a.lon) * RAD;
  const y = Math.sin(dl) * Math.cos(b.lat * RAD);
  const x = Math.cos(a.lat * RAD) * Math.sin(b.lat * RAD) - Math.sin(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.cos(dl);
  return (Math.atan2(y, x) / RAD + 360) % 360;
}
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
    const i = pool.findIndex(c => { const d = distance(from, c); return d > 600 && d < 17000; });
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
    m.from = cur().from.name; m.to = cur().to.name;
    m.left = Math.max(0, G.deadline - Date.now());
    m.got = Object.keys(cur().answers);
  }
  if (G.phase === 'reveal' || G.phase === 'final') m.res = Object.fromEntries(list().map(p => [p.id, [p.last, p.pts, p.rank]]));
  m.in = list().map(p => p.id);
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
    p = G.players[m.id] = { id: m.id, name, pts: 0, last: 0, rank: 0, color: COLORS[list().length % COLORS.length] };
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
  $('players').replaceChildren(...list().map(p => { const li = el('li', '', p.name); li.style.setProperty('--c', p.color); return li; }));
  $('start').disabled = !n;
}
function renderAnswered() {
  $('answered').textContent = `${Object.keys(cur().answers).length} sur ${plural(list().length, 'joueur')} ${list().length > 1 ? 'ont' : 'a'} validé`;
}
function row(p, withGuess) {
  const li = el('li'); li.style.setProperty('--c', p.color);
  li.append(el('span', 'rank', p.rank));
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
  $('question').replaceChildren(`Vous êtes à ${r.from.name}. `.replace('à Le ', 'au ').replace('à La ', 'à La '), el('em', '', `Où est ${r.to.name}\u00a0?`), el('small', '', r.to.country));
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

// ---------- Carte : centrée sur la ville, directions et distances y sont exactes ----------
const cv = $('map'), cx = cv.getContext('2d');
let fine, coarse, home, viewKm = START_KM, frame;
async function loadMaps() {
  const get = async f => { const t = await (await fetch('lib/' + f)).json(); return { land: topojson.feature(t, t.objects.countries), lines: topojson.mesh(t, t.objects.countries, (a, b) => a !== b) }; };
  [fine, coarse] = await Promise.all([get('countries-50m.json'), get('countries-110m.json')]);
}
function draw(km, w, progress) {
  const r = cur(), size = cv.clientWidth;
  if (!fine || !size) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(size * dpr)) cv.width = cv.height = Math.round(size * dpr);
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cx.clearRect(0, 0, size, size);
  const c = size / 2, k = c / (km / EARTH);
  const proj = d3.geoAzimuthalEquidistant().rotate([-r.from.lon, -r.from.lat]).scale(k).translate([c, c]).clipAngle(Math.min(179.9, km / EARTH / RAD * 1.05)).precision(.5);
  const path = d3.geoPath(proj, cx);
  cx.save(); cx.beginPath(); cx.arc(c, c, c, 0, 7); cx.clip();
  cx.fillStyle = '#1c6f78'; cx.fillRect(0, 0, size, size);
  cx.beginPath(); path(w.land); cx.fillStyle = '#eee9d6'; cx.fill();
  if (home) { cx.beginPath(); path(home); cx.fillStyle = '#ffc94d'; cx.fill(); }
  cx.beginPath(); path(w.lines); cx.strokeStyle = '#8c9a84'; cx.lineWidth = km < 2000 ? 1.5 : .7; cx.stroke();
  if (km < 2000) { cx.beginPath(); path(w.land); cx.strokeStyle = '#3f7f80'; cx.lineWidth = 1; cx.stroke(); }
  const at = (deg, d) => [c + k * d / EARTH * Math.sin(deg * RAD), c - k * d / EARTH * Math.cos(deg * RAD)];
  const fs = Math.max(15, size / 38);
  const tag = (x, y, text, bg, fg, big) => {
    cx.font = `700 ${big ? fs * 1.35 : fs}px Bricolage,sans-serif`;
    const tw = cx.measureText(text).width + fs, th = fs * (big ? 1.9 : 1.5);
    // On garde l'étiquette dans le rond.
    const lim = Math.sqrt(Math.max(0, c * c - (y - c) ** 2)) - tw / 2 - 6;
    x = c + Math.max(-Math.max(lim, 0), Math.min(Math.max(lim, 0), x - c));
    cx.fillStyle = bg; cx.beginPath(); cx.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2); cx.fill();
    cx.fillStyle = fg; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, y + 1);
  };
  const dot = (x, y, rad, col) => { cx.beginPath(); cx.arc(x, y, rad, 0, 7); cx.fillStyle = col; cx.fill(); cx.lineWidth = 3; cx.strokeStyle = '#0d2b2a'; cx.stroke(); };
  if (progress != null) {
    if (progress === 1) {
      const [x, y] = at(r.deg, r.km);
      cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(c, c); cx.lineTo(x, y); cx.strokeStyle = '#c42b22'; cx.lineWidth = 5; cx.stroke(); cx.setLineDash([]);
    }
    for (const p of list()) {
      const a = r.answers[p.id]; if (!a || a.km == null) continue;
      const [x, y] = at(a.deg, a.km * progress);
      cx.beginPath(); cx.moveTo(c, c); cx.lineTo(x, y); cx.strokeStyle = '#0d2b2a'; cx.lineWidth = 6; cx.stroke(); cx.strokeStyle = p.color; cx.lineWidth = 3; cx.stroke();
      dot(x, y, 7, p.color);
      if (progress === 1) tag(x, y - fs * 1.3, p.name, '#0d2b2a', p.color);
    }
    if (progress === 1) {
      const [x, y] = at(r.deg, r.km);
      dot(x, y, 12, '#e2483d'); tag(x, y + fs * 1.9, r.to.name, '#c42b22', '#fff', true);
    }
  }
  dot(c, c, progress == null ? 12 : 8, '#e2483d');
  if (progress == null) tag(c, c + fs * 2.2, `${r.from.name}, ${r.from.country}`, '#0d2b2a', '#fff', true);
  cx.restore();
}
function showMap(animate) {
  cancelAnimationFrame(frame);
  if (!fine) return;
  const r = cur();
  home = fine.land.features.find(f => d3.geoContains(f, [r.from.lon, r.from.lat]));
  if (G.phase === 'question') { viewKm = START_KM; draw(viewKm, fine, null); return; }
  const far = Math.max(r.km, ...Object.values(r.answers).map(a => a.km || 0));
  viewKm = Math.min(20015, Math.max(START_KM, far * 1.18));
  const end = viewKm, last = () => draw(end, end < 5000 ? fine : coarse, 1);
  if (!animate || calm) return last();
  const t0 = performance.now(), ZOOM = 1500, FLY = 1300;
  const step = t => {
    const z = Math.min(1, (t - t0) / ZOOM), e = z * z * (3 - 2 * z), f = Math.min(1, Math.max(0, (t - t0 - ZOOM) / FLY));
    if (f >= 1) return last();
    draw(START_KM * (end / START_KM) ** e, coarse, z < 1 ? 0 : 1 - (1 - f) ** 3 * .999 - .001);
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}
addEventListener('resize', () => { if (G.phase === 'question' || G.phase === 'reveal') showMap(false); });

function confetti() {
  if (calm) return;
  const c = $('confetti'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const bits = Array.from({ length: 160 }, (_, i) => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 2 + Math.random() * 3, a: Math.random() * 6, c: COLORS[i % COLORS.length] }));
  const t0 = performance.now();
  (function step(t) {
    g.clearRect(0, 0, c.width, c.height);
    if (t - t0 > 9000 || G.phase !== 'final') return;
    for (const b of bits) { b.y += b.v; b.a += .06; g.save(); g.translate(b.x + Math.sin(b.a) * 12, b.y); g.rotate(b.a); g.fillStyle = b.c; g.fillRect(-5, -3, 10, 6); g.restore(); }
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
