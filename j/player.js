const fromLink = location.search.slice(1).toUpperCase().match(/^[A-Z0-9]{5}/)?.[0];
// Pour essayer seul avec plusieurs onglets : ajouter &2, &3… au lien.
const slot = 'boussole-id' + (location.search.match(/&(\d+)/)?.[1] || '');
let me = JSON.parse(localStorage.getItem(slot) || 'null') || { id: rid(12), name: '' };
let S = null, send, room, ans = null, deg = 0, touched = false, key = '', typed = '', deadline = 0, joinedAt = 0;

if (fromLink) $('codebox').hidden = true;
$('name').value = me.name;
$('join').onsubmit = e => {
  e.preventDefault();
  room = fromLink || $('code').value.trim().toUpperCase();
  me.name = $('name').value.trim();
  if (!/^[A-Z0-9]{5}$/.test(room)) { $('code').focus(); return; }
  if (!me.name) return;
  localStorage.setItem(slot, JSON.stringify(me));
  document.activeElement?.blur();
  $('join').hidden = true; joinedAt = Date.now();
  message('Connexion…', '');
  send = connect(ROOT + room + '/h', onHost);
  keepAwake();
  setInterval(tick, 200);
};

const hello = () => send(ROOT + room + '/p', { id: me.id, name: me.name, ans });
let lastHello = 0;
function onHost(m) {
  if (S && m.s <= S.s) return;
  S = m; render();
}
function pending() { return ans && S?.phase === 'question' && S.n === ans.n && S.gid === ans.gid && !S.got.includes(me.id); }

function render() {
  const k = `${S.gid}/${S.n}`;
  if (S.phase === 'question') {
    if (k !== key) {
      key = k; ans = null; touched = false; setDeg(0); setKm('');
      deadline = Date.now() + S.left;
      $('play').dataset.game = S.game;
      if (S.game === 'boussole') $('q').replaceChildren(place('from', ...S.q.from, '../'), place('to', ...S.q.to, '../'));
      else { const b = document.createElement('b'); b.textContent = S.game === 'prix' ? S.q.name : S.q.text; $('q').replaceChildren(b); }
      scrollTo(0, 0);
    }
    deadline = Math.min(deadline, Date.now() + S.left);
    if (S.got.includes(me.id)) return message('C’est validé\u00a0!', 'Regardez l’écran.');
    if (ans) return message('Envoi…', '');
    if (deadline <= Date.now()) return message('Temps écoulé', 'Regardez l’écran.');
    $('wait').hidden = true; $('play').hidden = false;
    return;
  }
  if (S.phase === 'home') return message(`Bienvenue ${me.name}\u00a0!`, S.in.includes(me.id) ? 'Le prochain jeu va s’ouvrir ici tout seul.' : 'Connexion…');
  if (S.phase === 'lobby') return message(S.title, S.in.includes(me.id) ? 'La partie va bientôt commencer.' : 'Connexion…');
  const r = S.res?.[me.id];
  if (!r) return message('Bienvenue !', 'Vous jouez dès la prochaine manche.');
  const spot = `Place ${r[2]} sur ${S.in.length}`;
  if (S.phase === 'reveal') message('+' + plural(r[0], 'point'), `${spot}, avec ${plural(r[1], 'point')} au total.`);
  else message(r[2] === 1 ? 'Gagné\u00a0!' : spot, `${plural(r[1], 'point')}. Merci d’avoir joué\u00a0!`);
}
function message(a, b) { $('play').hidden = true; $('wait').hidden = false; $('big').textContent = a; $('small').textContent = b; }

function tick() {
  const now = Date.now();
  if (now - lastHello > (pending() || !S?.in?.includes(me.id) ? 1000 : 4000)) { lastHello = now; hello(); }
  if (!S && now - joinedAt > 12000) message('Toujours en attente…', `Vérifiez que le jeu est ouvert sur l’ordinateur (code ${room}).`);
  if (S?.phase === 'question' && !$('play').hidden) {
    const sec = Math.max(0, Math.ceil((deadline - now) / 1000));
    $('t').textContent = sec; $('t').classList.toggle('hurry', sec <= 5);
    if (now >= deadline) { if (S.game !== 'plusmoins' && (touched || km() != null)) submit(); else message('Temps écoulé', 'Regardez l’écran.'); }
  }
}
function submit(v) {
  ans = { gid: S.gid, n: S.n, ...(S.game === 'boussole' ? { deg, km: km() } : { v: v ?? km() }) };
  message('Envoi…', ''); navigator.vibrate?.(60); hello(); lastHello = Date.now();
}
const km = () => typed ? Number(typed.replace(',', '.')) : null;

// ---------- Boussole ----------
function setDeg(d) {
  deg = (Math.round(d) + 360) % 360;
  $('needle').setAttribute('transform', `rotate(${deg})`);
  $('dial').setAttribute('aria-valuenow', deg); $('dial').setAttribute('aria-valuetext', `${dirName(deg)}, ${deg}°`);
}
const dial = $('dial');
function point(e) { const b = dial.getBoundingClientRect(); touched = true; setDeg(Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) * 180 / Math.PI); }
dial.onpointerdown = e => { dial.setPointerCapture(e.pointerId); point(e); };
dial.onpointermove = e => { if (dial.hasPointerCapture(e.pointerId)) point(e); };
dial.onkeydown = e => { const s = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (s) { e.preventDefault(); touched = true; setDeg(deg + s); } };

// ---------- Pavé numérique ----------
function setKm(s) {
  const prix = S?.game === 'prix';
  if (prix) {
    // Un prix : six chiffres au plus, puis deux après la virgule.
    let [a, ...rest] = s.split(',');
    a = a.replace(/^0+(?=\d)/, '').slice(0, 6);
    typed = rest.length ? (a || '0') + ',' + rest.join('').slice(0, 2) : a;
  } else {
    typed = s.replace(/\D|^0+/g, '').slice(0, 5);
    if (Number(typed) > 20000) typed = '20000';
  }
  const [a, b] = typed.split(',');
  $('km').textContent = `${typed ? fmt(a) + (b != null ? ',' + b : '') : '?'} ${prix ? S.q.unit : 'km'}`;
  $('km').classList.toggle('empty', !typed);
}
function press(k) { setKm(k === 'x' ? typed.slice(0, -1) : typed + k); navigator.vibrate?.(12); }
$('pad').onclick = e => { const k = e.target.dataset?.k; if (k) press(k); };
addEventListener('keydown', e => { if ($('play').hidden || S.game === 'plusmoins') return; if (/^\d$/.test(e.key)) press(e.key); else if (e.key === ',' || e.key === '.') press(','); else if (e.key === 'Backspace') press('x'); });
$('choice').onclick = e => { const v = e.target.dataset?.v; if (v) submit(v); };
$('ok').onclick = () => {
  if (km() == null) { $('km').textContent = 'Combien\u00a0?'; $('km').classList.remove('shake'); void $('km').offsetWidth; $('km').classList.add('shake'); return; }
  submit();
};
