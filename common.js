// Messagerie temps réel : on passe par plusieurs relais publics en même temps,
// ainsi la partie continue si l'un d'eux tombe. Tous les messages sont idempotents.
const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const ROOT = 'boussole-de-noel-v1/';
const ROUND_SECONDS = 20;
const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, '\u00a0');
const plural = (n, w) => `${fmt(n)}\u00a0${w}${n > 1 ? 's' : ''}`;
const DIRS = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ouest', 'Ouest', 'Nord-Ouest'];
const dirName = d => DIRS[Math.round(d / 45) % 8];
const rid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');

function connect(topic, onMessage) {
  const status = () => { $('net').hidden = clients.some(c => c.connected); };
  const clients = RELAYS.map(url => {
    const c = mqtt.connect(url, { clientId: 'bn' + rid(14), reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 20, queueQoSZero: false });
    c.on('connect', () => { c.subscribe(topic); status(); });
    c.on('close', status);
    c.on('error', () => {});
    c.on('message', (t, buf) => { let m; try { m = JSON.parse(buf.toString()); } catch { return; } if (m && typeof m === 'object') onMessage(m, t); });
    return c;
  });
  setTimeout(status, 2500);
  addEventListener('pagehide', () => clients.forEach(c => c.end(true)));
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  return (t, obj) => { const s = JSON.stringify(obj); clients.forEach(c => c.connected && c.publish(t, s)); };
}

function keepAwake() {
  const ask = () => { if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').catch(() => {}); };
  ask();
  document.addEventListener('visibilitychange', ask);
}
