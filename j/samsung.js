// Samsung Internet recolore les pages en mode sombre, sans possibilité de refus fiable.
// Sur ce navigateur seulement, on recopie l'écran dans un canvas posé par-dessus :
// un canvas n'est pas recoloré. La vraie page reste dessous et reçoit les touches.
(() => {
  if (!/SamsungBrowser/i.test(navigator.userAgent)) return;
  const top = document.createElement('canvas'), ui = document.createElement('canvas');
  const out = top.getContext('2d'), g = ui.getContext('2d');
  top.setAttribute('aria-hidden', 'true');
  top.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647';
  document.body.append(top);
  let W, H, D, dirty = true;
  const touch = () => { dirty = true; };
  function size() {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 3);
    for (const c of [top, ui]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
    top.style.width = W + 'px'; top.style.height = H + 'px'; touch();
  }
  const clear = c => !c || c === 'transparent' || /, 0\)$/.test(c);
  const setFont = cs => { g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing; };
  function words(node, cs) {
    setFont(cs); g.fillStyle = cs.color; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const range = document.createRange();
    for (const m of node.data.matchAll(/[^ \n\t]+/g)) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const lines = range.getClientRects(); if (!lines.length) continue;
      const b = lines[0], f = g.measureText(m[0]);
      const y = b.top + (b.height - f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2 + f.fontBoundingBoxAscent;
      g.fillText(cs.textTransform === 'uppercase' ? m[0].toUpperCase() : m[0], b.left, y);
    }
  }
  function drawSvg(svg) {
    for (const e of svg.querySelectorAll('circle,path,text')) {
      const m = e.getScreenCTM(), cs = getComputedStyle(e); if (!m) continue;
      g.save(); g.transform(m.a, m.b, m.c, m.d, m.e, m.f);
      if (e.tagName === 'text') {
        setFont(cs); g.fillStyle = cs.fill; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(e.textContent, +e.getAttribute('x') || 0, +e.getAttribute('y') || 0);
      } else {
        let p; if (e.tagName === 'circle') { p = new Path2D(); p.arc(0, 0, +e.getAttribute('r'), 0, 7); } else p = new Path2D(e.getAttribute('d'));
        if (cs.fill !== 'none') { g.fillStyle = cs.fill; g.fill(p); }
        if (cs.stroke !== 'none') { g.strokeStyle = cs.stroke; g.lineWidth = parseFloat(cs.strokeWidth); g.lineJoin = cs.strokeLinejoin; g.stroke(p); }
      }
      g.restore();
    }
  }
  function draw(e) {
    if (e === top || e.id === 'snow' || /^(SCRIPT|STYLE)$/.test(e.tagName)) return;
    const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (e.tagName === 'svg') return drawSvg(e);
    const b = e.getBoundingClientRect(), r = parseFloat(cs.borderTopLeftRadius) || 0;
    const shape = grow => { g.beginPath(); g.roundRect(b.left - grow, b.top - grow, b.width + 2 * grow, b.height + 2 * grow, Math.min(r, b.height / 2) + grow); };
    if (e.tagName === 'IMG') {
      g.fillStyle = '#fff'; shape(1); g.fill();
      if (e.complete && e.naturalWidth) { g.save(); shape(0); g.clip(); g.drawImage(e, b.left, b.top, b.width, b.height); g.restore(); } else e.addEventListener('load', touch, { once: true });
      return;
    }
    if (!clear(cs.backgroundColor)) { shape(0); g.fillStyle = cs.backgroundColor; g.fill(); }
    if (e.tagName === 'INPUT') {
      const x = b.left + parseFloat(cs.paddingLeft), y = b.top + b.height / 2, t = cs.textTransform === 'uppercase' ? e.value.toUpperCase() : e.value;
      setFont(cs); g.fillStyle = cs.color; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, x, y);
      if (document.activeElement === e) { g.fillRect(x + g.measureText(t.slice(0, e.selectionEnd ?? t.length)).width + 1, y - 16, 2, 32); g.strokeStyle = '#f2cf7e'; g.lineWidth = 4; shape(4); g.stroke(); }
      return;
    }
    for (const n of e.childNodes) if (n.nodeType === 3) words(n, cs); else if (n.nodeType === 1) draw(n);
  }
  const snow = document.getElementById('snow'), back = getComputedStyle(document.documentElement).backgroundColor;
  function frame() {
    if (dirty) { dirty = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ui.width, ui.height); g.setTransform(D, 0, 0, D, 0, 0); for (const e of document.body.children) draw(e); }
    out.fillStyle = back; out.fillRect(0, 0, top.width, top.height);
    if (snow?.width) out.drawImage(snow, 0, 0, top.width, top.height);
    out.drawImage(ui, 0, 0);
    requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size); document.fonts.ready.then(touch); document.fonts.addEventListener?.('loadingdone', touch);
  new MutationObserver(touch).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
  for (const t of ['input', 'focusin', 'focusout', 'keyup', 'pointerdown', 'pointerup', 'pointercancel', 'scroll']) addEventListener(t, () => { touch(); setTimeout(touch, 60); }, true);
  requestAnimationFrame(frame);
})();
