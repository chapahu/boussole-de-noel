// Le Juste Prix de Noël. Pour changer un prix ou ajouter un objet, il suffit de modifier cette liste :
// [image, objet, précision, prix, unité, prix affiché à la fin (facultatif)]
const PRICES = [
  ['🎄', 'Un sapin Nordmann', 'Prix moyen payé en France, Noël 2025', 35.4, 'euros', '35,40 €'],
  ['🌲', 'Un sapin épicéa', 'Prix moyen payé en France, Noël 2025', 26.4, 'euros', '26,40 €'],
  ['🗼', 'Monter au sommet de la tour Eiffel', 'Un billet adulte, tout en ascenseur, en 2026', 36.7, 'euros', '36,70 €'],
  ['🎮', 'La console Nintendo Switch 2', 'Prix officiel, Noël 2026', 499.99, 'euros', '499,99 €'],
  ['🕹️', 'La console PlayStation 5', 'Version avec lecteur de disques, Noël 2026', 649.99, 'euros', '649,99 €'],
  ['📱', 'Le tout premier iPhone', 'À sa sortie en France, en 2007', 399, 'euros'],
  ['🚀', 'Le grand Faucon Millenium en Lego', '7 541 pièces, à sa sortie en 2017', 799.99, 'euros', '799,99 €'],
  ['⌚', 'Une montre Rolex Submariner Date', 'Neuve, en acier, en 2026', 11000, 'euros', 'Environ 11 000 €'],
  ['🎩', 'La rue de la Paix au Monopoly', 'Dans les anciennes boîtes françaises, en francs', 40000, 'francs'],
  ['🥖', 'Une baguette de pain', 'En France, en 1990', 3.14, 'francs', '3,14 francs'],
  ['📺', 'Une télévision couleur', 'En France, à leur arrivée en 1967', 5000, 'francs', 'Environ 5 000 francs'],
  ['🎀', 'La toute première poupée Barbie', 'À sa sortie aux États-Unis, en 1959', 3, 'dollars'],
  ['🚗', 'Une Ford T', 'À sa sortie, en 1908', 850, 'dollars'],
  ['💻', 'Le premier ordinateur Macintosh', 'À sa sortie, en 1984', 2495, 'dollars'],
  ['🖥️', 'Le tout premier ordinateur Apple', 'L’Apple I, en 1976', 666.66, 'dollars', '666,66 dollars'],
  ['📞', 'Le premier téléphone portable', 'Le Motorola DynaTAC, en 1983', 3995, 'dollars'],
  ['🍌', 'Une banane scotchée à un mur', 'Une œuvre d’art vendue aux enchères en 2024', 6.2, 'millions de dollars', '6,2 millions de dollars'],
  ['⚽', 'Le transfert de Neymar au PSG', 'Le record du monde, en 2017', 222, 'millions d’euros'],
  ['👠', 'Les souliers rouges du Magicien d’Oz', 'Vendus aux enchères en 2024, hors frais', 28, 'millions de dollars'],
  ['👗', 'La robe de Marilyn Monroe', 'Celle de « Happy Birthday », vendue en 2016', 4.8, 'millions de dollars', '4,8 millions de dollars'],
  ['🖼️', 'Le tableau le plus cher du monde', 'Le « Salvator Mundi », vendu en 2017', 450, 'millions de dollars'],
  ['🚢', 'Le film Titanic', 'Ce qu’il a coûté à fabriquer, en 1997', 200, 'millions de dollars'],
  ['🐻‍❄️', 'L’Alaska', 'Acheté à la Russie par les États-Unis, en 1867', 7.2, 'millions de dollars', '7,2 millions de dollars'],
];
GAMES.prix = {
  title: 'Le Juste Prix de Noël', tagline: 'Devinez le prix, au plus près', seconds: 45,
  rules: ['L’écran montre un objet.', 'Sur le téléphone, tapez son prix, puis validez.', 'Plus vous êtes proche, plus vous gagnez de points.'],
  hint: 'Regardez bien l’année et la monnaie : euros, francs ou dollars.',
  makeRounds: n => pick('prix', PRICES, n).map(([pic, name, info, price, unit, label]) => ({ pic, name, info, price, unit, label: label || `${fmt(price)} ${unit}` })),
  phone: r => ({ name: r.name, unit: r.unit }),
  clean: a => { const v = Number(a.v); return a.v != null && Number.isFinite(v) && v >= 0 ? { v: Math.min(v, 999999) } : null; },
  // 1 000 points pour le prix exact ; zéro à partir de cinq fois trop ou cinq fois moins.
  score: (a, r) => !a || !a.v ? 0 : a.v === Math.round(r.price) ? 1000 : Math.round(1000 * Math.max(0, 1 - Math.abs(Math.log(a.v / r.price)) / Math.log(5))),
  guess: (a, r) => `${fmt(a.v)} ${r.unit}`,
  show(r, asking) {
    $('pic').textContent = r.pic;
    $('question').replaceChildren(el('h2', '', r.name), el('p', 'info', r.info), ...(asking ? [el('p', 'unit', `Prix en ${r.unit}`)] : []));
    $('truth').textContent = r.label;
  },
};
