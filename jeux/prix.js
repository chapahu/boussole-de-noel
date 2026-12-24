// Le Juste Prix de Noël. Pour changer un prix ou ajouter un objet, il suffit de modifier cette liste :
// [photo du dossier jeux/photos, objet, précision, prix, unité, début du prix affiché (facultatif)]
const PRICES = [
  // Du quotidien
  ['sapin.jpg', 'Un sapin Nordmann', 'Prix moyen payé en France, Noël 2025', 35.4, 'euros'],
  ['epicea.jpg', 'Un sapin épicéa', 'Prix moyen payé en France, Noël 2025', 26.4, 'euros'],
  ['baguette.jpg', 'Une baguette de pain', 'En France, en 1990', 3.14, 'francs'],
  ['metro.jpg', 'Un ticket de métro à Paris', 'Plein tarif, en 2026', 2.55, 'euros'],
  ['timbre.jpg', 'Un timbre vert', 'Pour une lettre de 20 g, en 2026', 1.52, 'euros'],
  ['eiffel.jpg', 'Monter au sommet de la tour Eiffel', 'Un billet adulte, tout en ascenseur, en 2026', 36.7, 'euros'],
  ['switch2.jpg', 'La console Nintendo Switch 2', 'Prix officiel, Noël 2026', 499.99, 'euros'],
  ['ps5.jpg', 'La console PlayStation 5', 'Version avec lecteur de disques, Noël 2026', 649.99, 'euros'],
  // D'une autre époque
  ['iphone.jpg', 'Le tout premier iPhone', 'À sa sortie en France, en 2007', 399, 'euros'],
  ['tele.jpg', 'Une télévision couleur', 'En France, à leur arrivée en 1967', 5000, 'francs', 'Environ'],
  ['fordt.jpg', 'Une Ford T', 'À sa sortie, en 1908', 850, 'dollars'],
  ['mac.jpg', 'Le premier ordinateur Macintosh', 'À sa sortie, en 1984', 2495, 'dollars'],
  ['apple1.jpg', 'Le tout premier ordinateur Apple', 'L’Apple I, en 1976', 666.66, 'dollars'],
  ['dynatac.jpg', 'Le premier téléphone portable', 'Le Motorola DynaTAC, en 1983', 3995, 'dollars'],
  // De luxe
  ['rolex.jpg', 'Une montre Rolex Submariner Date', 'Neuve, en acier, en 2026', 11000, 'euros', 'Environ'],
  ['birkin.jpg', 'Le tout premier sac Birkin d’Hermès', 'Celui de Jane Birkin, vendu aux enchères en 2025', 8.6, 'millions d’euros'],
  ['vinci.jpg', 'Le tableau le plus cher du monde', 'Le « Salvator Mundi », vendu en 2017', 450, 'millions de dollars'],
  ['neymar.jpg', 'Le transfert de Neymar au PSG', 'Le record du monde, en 2017', 222, 'millions d’euros'],
  ['robe.jpg', 'La robe de Marilyn Monroe', 'Celle de « Happy Birthday », vendue en 2016', 4.8, 'millions de dollars'],
  // Loufoque
  ['banane.jpg', 'Une banane scotchée à un mur', 'Une œuvre d’art vendue aux enchères en 2024', 6.2, 'millions de dollars'],
  ['toilettes.jpg', 'Des toilettes en or massif', '100 kg d’or, vendues aux enchères en 2025', 12.1, 'millions de dollars'],
  ['stego.jpg', 'Un squelette de stégosaure', 'Vendu aux enchères en 2024', 44.6, 'millions de dollars'],
  ['burger.jpg', 'Le premier burger fabriqué en laboratoire', 'Viande cultivée sans animal abattu, en 2013', 250000, 'euros', 'Environ'],
  ['souliers.jpg', 'Les souliers rouges du Magicien d’Oz', 'Vendus aux enchères en 2024, hors frais', 28, 'millions de dollars'],
  ['titanic.jpg', 'Le film Titanic', 'Ce qu’il a coûté à fabriquer, en 1997', 200, 'millions de dollars', 'Environ'],
  ['alaska.jpg', 'L’Alaska', 'Acheté à la Russie par les États-Unis, en 1867', 7.2, 'millions de dollars'],
];
// Photos qui montrent un objet du même genre, pas l'objet exact.
const LOOKALIKE = ['sapin.jpg', 'epicea.jpg', 'birkin.jpg', 'banane.jpg', 'burger.jpg', 'souliers.jpg', 'titanic.jpg', 'tele.jpg', 'timbre.jpg'];
// 35,4 → 35,40 ; 8,6 millions reste 8,6.
const money = (v, unit) => v.toLocaleString('fr-FR', { minimumFractionDigits: v % 1 && !unit.startsWith('millions') ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, '\u00a0');
GAMES.prix = {
  title: 'Le Juste Prix de Noël', tagline: 'Devinez le prix, au plus près', seconds: 45,
  rules: ['L’écran montre une photo.', 'Sur le téléphone, tapez le prix, puis validez.', 'Plus vous êtes proche, plus vous gagnez de points.'],
  hint: 'Regardez bien l’année et la monnaie : euros, francs ou dollars.',
  // Les photos se chargent pendant que les règles sont affichées.
  prepare() { PRICES.forEach(p => { new Image().src = 'jeux/photos/' + p[0]; }); },
  makeRounds(n) {
    return pick('prix', PRICES, n).map(([pic, name, info, price, unit, about]) => ({ pic, name, info, price, unit, label: `${about ? about + ' ' : ''}${money(price, unit)} ${unit}` }));
  },
  phone: r => ({ name: r.name, unit: r.unit }),
  clean: a => { const v = Number(a.v); return a.v != null && Number.isFinite(v) && v >= 0 ? { v: Math.round(Math.min(v, 999999.99) * 100) / 100 } : null; },
  // 1 000 points pour le bon prix, à l'arrondi près ; zéro à partir de cinq fois trop ou cinq fois moins.
  score: (a, r) => !a || !a.v ? 0 : a.v === r.price ? 1000 : Math.min(999, Math.round(1000 * Math.max(0, 1 - Math.abs(Math.log(a.v / r.price)) / Math.log(5)))),
  guess: (a, r) => `${money(a.v, r.unit)} ${r.unit}`,
  show(r, asking) {
    const src = 'jeux/photos/' + r.pic, c = CREDITS[r.pic.split('.')[0]];
    if ($('pic').dataset.src !== src) {
      $('pic').dataset.src = src;
      const back = el('img', 'back'), img = el('img'); back.src = img.src = src; back.alt = ''; img.alt = r.name;
      $('pic').replaceChildren(back, img, el('small', '', `${LOOKALIKE.includes(r.pic) ? 'Photo d’illustration' : 'Photo'} : ${c[0]}, ${c[1]}`));
    }
    $('question').replaceChildren(el('h2', '', r.name), el('p', 'info', r.info), ...(asking ? [el('p', 'unit', `Prix en ${r.unit}`)] : []));
    $('truth').textContent = r.label;
  },
};
