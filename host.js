// Moteur commun à tous les jeux : joueurs, manches, chrono, points et classement.
const COLORS = ['#ff6b5e', '#ffc94d', '#6fd3ff', '#b6e86a', '#ff9de0', '#c5a6ff', '#ff9f45', '#5fe3c0', '#f4f1e6', '#8fb3ff', '#e0c08a', '#ff7fa5'];

// ---------- État (conservé si on recharge la page) ----------
let G = JSON.parse(sessionStorage.getItem('jeux') || 'null') ||
  { room: rid(5), gid: rid(6), phase: 'home', game: '', n: 0, total: 8, rounds: [], players: {}, deadline: 0, used: {} };
const seen = {}, booted = Date.now();
let lastStamp = 0;
const save = () => sessionStorage.setItem('jeux', JSON.stringify(G));
const list = () => Object.values(G.players);
const cur = () => G.rounds[G.n];
const rules = () => GAMES[G.game];
// Tire n éléments au hasard, sans reprendre ceux déjà joués dans la soirée.
function pick(game, all, n) {
  let left = all.map((_, i) => i).filter(i => !(G.used[game] || []).includes(i));
  if (left.length < n) { G.used[game] = []; left = all.map((_, i) => i); }
  const got = left.map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
  G.used[game] = [...(G.used[game] || []), ...got];
  return got.map(i => all[i]);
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
  const m = { s: lastStamp, gid: G.gid, phase: G.phase, n: G.n, total: G.total, game: G.game, title: rules()?.title || '' };
  if (G.phase === 'question' || G.phase === 'reveal') {
    m.q = rules().phone(cur());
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
    const ok = rules().clean(a);
    if (ok) { cur().answers[m.id] = ok; changed = true; }
  }
  if (changed) { save(); broadcast(); if (G.phase === 'home') renderHome(); else if (G.phase === 'lobby') renderLobby(); else if (G.phase === 'question') renderAnswered(); }
}
setInterval(broadcast, 2000);

// ---------- Déroulement ----------
function start() {
  G.total = Number($('rounds').value);
  G.gid = rid(6); G.n = 0; G.rounds = rules().makeRounds(G.total).map(r => ({ ...r, answers: {} }));
  list().forEach(p => { p.pts = p.last = p.rank = 0; });
  ask();
}
function ask() {
  G.phase = 'question';
  G.deadline = Date.now() + rules().seconds * 1000;
  save(); broadcast(); render();
}
function reveal() {
  if (G.phase !== 'question') return;
  G.phase = 'reveal';
  list().forEach(p => { p.last = rules().score(cur().answers[p.id], cur()); p.pts += p.last; });
  ranking(); save(); broadcast(); render(true);
}
function next() {
  if (G.phase !== 'reveal') return;
  if (G.n + 1 < G.total) { G.n++; ask(); } else { G.phase = 'final'; save(); broadcast(); render(); }
}
// Un jeu choisi ici s'ouvre tout seul sur les téléphones déjà connectés.
function choose(id) { G.game = id; rules().prepare?.(); toLobby(); }
function toLobby() { G.phase = 'lobby'; G.gid = rid(6); prune(); save(); broadcast(); render(); }
function goHome() { G.phase = 'home'; G.game = ''; G.gid = rid(6); G.rounds = []; prune(); save(); broadcast(); render(); }
function prune() { G.players = Object.fromEntries(list().filter(p => Date.now() - (seen[p.id] || 0) < 20000 || Date.now() - booted < 20000).map(p => [p.id, p])); }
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
function show(id) { ['home', 'lobby', 'game', 'final'].forEach(s => { $(s).hidden = s !== id; }); $('quit').hidden = id === 'home'; resetQuit(); }
function chips(id) { $(id).replaceChildren(...list().map(p => { const li = el('li', '', p.name); li.style.setProperty('--c', p.color); return li; })); }
function renderHome() {
  const n = list().length;
  $('hcount').textContent = n ? `${plural(n, 'joueur')} ${n > 1 ? 'connectés' : 'connecté'}` : 'En attente des joueurs…';
  chips('hplayers');
}
function renderLobby() {
  const n = list().length;
  $('count').textContent = n ? plural(n, 'joueur') : 'En attente des joueurs…';
  chips('players');
  $('start').disabled = !n;
  $('gtitle').textContent = rules().title; $('hint').textContent = rules().hint;
  if ($('rules').dataset.game !== G.game) { $('rules').dataset.game = G.game; $('rules').replaceChildren(...rules().rules.map(t => el('li', '', t))); }
}
function renderAnswered() {
  $('answered').textContent = `${Object.keys(cur().answers).length} sur ${plural(list().length, 'joueur')} ${list().length > 1 ? 'ont' : 'a'} validé`;
}
function row(p, withGuess) {
  const li = el('li'); li.style.setProperty('--c', p.color);
  li.style.setProperty('--i', p.rank);
  li.append(el('span', 'rank', p.rank));
  const who = el('span', 'who'); who.append(el('b', '', p.name));
  if (withGuess) {
    const a = cur().answers[p.id];
    who.append(el('small', '', a ? rules().guess(a, cur()) : 'Pas de réponse'));
  }
  li.append(who);
  if (withGuess) li.append(el('span', 'plus', '+' + fmt(p.last)));
  li.append(el('span', 'pts', fmt(p.pts)));
  return li;
}
function render(animate) {
  if (G.phase === 'home') { show('home'); renderHome(); return; }
  if (G.phase === 'lobby') { show('lobby'); renderLobby(); return; }
  if (G.phase === 'final') {
    show('final');
    const r = ranking(), w = r.filter(p => p.rank === 1);
    $('wlabel').textContent = w.length > 1 ? 'Égalité ! Bravo à' : 'Victoire de…';
    $('wname').textContent = w.map(p => p.name).join(' et ');
    $('wpts').textContent = plural(w[0]?.pts || 0, 'point');
    $('fboard').replaceChildren(...r.map(p => row(p)));
    $('fboard').classList.toggle('many', r.length > 8);
    return;
  }
  show('game');
  const r = cur(), asking = G.phase === 'question';
  $('round').textContent = `Manche ${G.n + 1} sur ${G.total}`;
  $('game').classList.toggle('asking', asking);
  $('game').dataset.game = G.game; $('question').className = '';
  $('asking').hidden = !asking; $('results').hidden = asking; $('next').hidden = asking;
  if (asking) renderAnswered();
  else {
    const rk = ranking();
    $('board').replaceChildren(...rk.map(p => row(p, true)));
    $('board').classList.toggle('many', rk.length > 6);
    $('next').textContent = G.n + 1 < G.total ? 'Manche suivante' : 'Voir le gagnant';
    $('next').focus({ preventScroll: true });
  }
  rules().show(r, asking, animate);
}

// ---------- Mise en route ----------
const url = new URL('j/?' + G.room, location.href.split(/[?#]/)[0]).href;
$('link').textContent = url.replace(/^https?:\/\//, '');
{ const q = qrcode(0, 'M'); q.addData(url); q.make(); $('qr').innerHTML = q.createSvgTag({ scalable: true, margin: 2 }); }
$('start').onclick = start;
$('next').onclick = next;
$('again').onclick = toLobby;
$('other').onclick = goHome;
for (const [id, g] of Object.entries(GAMES)) {
  const b = el('button'); b.append(el('b', '', g.title), el('span', '', g.tagline)); b.onclick = () => choose(id); $('games').append(b);
}
// Remise à zéro : joueurs, points et questions déjà jouées. Les téléphones ouverts reviennent tout seuls.
let sure = 0;
function resetClear() { clearTimeout(sure); sure = 0; $('clear').textContent = 'Tout remettre à zéro'; }
$('clear').onclick = () => {
  if (!sure) { $('clear').textContent = 'Appuyez encore pour confirmer'; sure = setTimeout(resetClear, 4000); return; }
  resetClear();
  G.players = {}; G.used = {}; G.total = 8; $('rounds').value = '8';
  goHome();
  $('clear').textContent = 'C’est remis à zéro'; sure = setTimeout(resetClear, 2500);
};
// Pendant une partie, « Quitter » demande un second clic pour éviter les erreurs.
let armed = 0;
function resetQuit() { clearTimeout(armed); armed = 0; $('quit').textContent = 'Quitter'; }
$('quit').onclick = () => {
  if (armed || G.phase === 'lobby' || G.phase === 'final') return goHome();
  $('quit').textContent = 'Quitter la partie ?'; armed = setTimeout(resetQuit, 4000);
};
if (G.phase !== 'home' && !GAMES[G.game]) G.phase = 'home';
keepAwake();
render();
