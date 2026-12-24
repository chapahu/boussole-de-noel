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
  ['medecin.jpg', 'Une consultation chez le médecin', 'Généraliste, tarif de base, en 2026', 30, 'euros'],
  ['passeport.jpg', 'Un passeport français', 'Pour un adulte, en 2026', 86, 'euros'],
  ['tgv.jpg', 'La carte Avantage de la SNCF', 'Pour un an de réductions, en 2026', 49, 'euros'],
  ['volant.jpg', 'L’amende pour téléphone au volant', 'Tarif normal, en 2026', 135, 'euros'],
  // D'une autre époque
  ['iphone.jpg', 'Le tout premier iPhone', 'À sa sortie en France, en 2007', 399, 'euros'],
  ['tele.jpg', 'Une télévision couleur', 'En France, à leur arrivée en 1967', 5000, 'francs', 'Environ'],
  ['fordt.jpg', 'Une Ford T', 'À sa sortie, en 1908', 850, 'dollars'],
  ['mac.jpg', 'Le premier ordinateur Macintosh', 'À sa sortie, en 1984', 2495, 'dollars'],
  ['apple1.jpg', 'Le tout premier ordinateur Apple', 'L’Apple I, en 1976', 666.66, 'dollars'],
  ['dynatac.jpg', 'Le premier téléphone portable', 'Le Motorola DynaTAC, en 1983', 3995, 'dollars'],
  ['walkman.jpg', 'Le premier Walkman de Sony', 'À sa sortie aux États-Unis, en 1980', 200, 'dollars'],
  ['gameboy.jpg', 'La première Game Boy', 'À sa sortie aux États-Unis, en 1989', 89.99, 'dollars'],
  ['c64.jpg', 'L’ordinateur Commodore 64', 'À sa sortie, en 1982', 595, 'dollars'],
  ['ibmpc.jpg', 'Le premier PC d’IBM', 'Sans écran, à sa sortie en 1981', 1565, 'dollars'],
  // De luxe
  ['rolex.jpg', 'Une montre Rolex Submariner Date', 'Neuve, en acier, en 2026', 11000, 'euros', 'Environ'],
  ['birkin.jpg', 'Le tout premier sac Birkin d’Hermès', 'Celui de Jane Birkin, vendu aux enchères en 2025', 8.6, 'millions d’euros'],
  ['vinci.jpg', 'Le tableau le plus cher du monde', 'Le « Salvator Mundi », vendu en 2017', 450, 'millions de dollars'],
  ['neymar.jpg', 'Le transfert de Neymar au PSG', 'Le record du monde, en 2017', 222, 'millions d’euros'],
  ['robe.jpg', 'La robe de Marilyn Monroe', 'Celle de « Happy Birthday », vendue en 2016', 4.8, 'millions de dollars'],
  ['uhlenhaut.jpg', 'La voiture la plus chère du monde', 'Une Mercedes de 1955, vendue aux enchères en 2022', 135, 'millions d’euros'],
  ['gto.jpg', 'Une Ferrari 250 GTO de 1962', 'Vendue aux enchères en 2023', 51.7, 'millions de dollars'],
  ['violon.jpg', 'Un violon Stradivarius', 'Le « Lady Blunt » de 1721, vendu en 2011', 15.9, 'millions de dollars'],
  ['vin.jpg', 'Une bouteille de Romanée-Conti 1945', 'Vendue aux enchères en mars 2026', 812500, 'dollars'],
  ['whisky.jpg', 'La bouteille de whisky la plus chère', 'Un Macallan de 1926, vendu à Londres en 2023', 2.1, 'millions de livres'],
  ['chapeau.jpg', 'Un chapeau de Napoléon', 'Vendu aux enchères à Fontainebleau en 2023', 1.9, 'millions d’euros'],
  ['piano.jpg', 'Le piano de Freddie Mercury', 'Vendu aux enchères à Londres en 2023', 1.7, 'millions de livres'],
  ['cobain.jpg', 'La guitare de Kurt Cobain', 'Celle du concert « Unplugged », vendue en 2020', 6, 'millions de dollars'],
  // Loufoque
  ['banane.jpg', 'Une banane scotchée à un mur', 'Une œuvre d’art vendue aux enchères en 2024', 6.2, 'millions de dollars'],
  ['toilettes.jpg', 'Des toilettes en or massif', '100 kg d’or, vendues aux enchères en 2025', 12.1, 'millions de dollars'],
  ['stego.jpg', 'Un squelette de stégosaure', 'Vendu aux enchères en 2024', 44.6, 'millions de dollars'],
  ['burger.jpg', 'Le premier burger fabriqué en laboratoire', 'Viande cultivée sans animal abattu, en 2013', 250000, 'euros', 'Environ'],
  ['souliers.jpg', 'Les souliers rouges du Magicien d’Oz', 'Vendus aux enchères en 2024, hors frais', 28, 'millions de dollars'],
  ['magenta.jpg', 'Le timbre le plus cher du monde', 'Un seul exemplaire connu, vendu en 2021', 8.3, 'millions de dollars'],
  ['thon.jpg', 'Un thon de 243 kilos', 'Record aux enchères de Tokyo, en janvier 2026', 3.2, 'millions de dollars'],
  ['trex.jpg', 'Un squelette de tyrannosaure', 'Il s’appelle Stan, vendu en 2020', 31.8, 'millions de dollars'],
  ['gant.jpg', 'Le gant blanc de Michael Jackson', 'Vendu aux enchères en 2009, hors frais', 350000, 'dollars'],
  ['lennon.jpg', 'Une dent de John Lennon', 'Vendue aux enchères à un dentiste, en 2011', 31000, 'dollars', 'Environ'],
  ['tito.jpg', 'Des vacances dans l’espace', 'Le billet du premier touriste spatial, en 2001', 20, 'millions de dollars'],
  ['rover.jpg', 'Envoyer un robot sur Mars', 'La mission Perseverance, partie en 2020', 2700, 'millions de dollars'],
  ['louisiane.jpg', 'La Louisiane', 'Vendue par Napoléon aux États-Unis, en 1803', 15, 'millions de dollars'],
  ['notredame.jpg', 'Réparer Notre-Dame', 'À Paris, après l’incendie de 2019', 700, 'millions d’euros', 'Environ'],
  ['millau.jpg', 'Le viaduc de Millau', 'Avec son péage, ouvert en 2004', 400, 'millions d’euros', 'Environ'],
  ['titanic.jpg', 'Le film Titanic', 'Ce qu’il a coûté à fabriquer, en 1997', 200, 'millions de dollars', 'Environ'],
  ['alaska.jpg', 'L’Alaska', 'Acheté à la Russie par les États-Unis, en 1867', 7.2, 'millions de dollars'],
];
// Photos qui montrent un objet du même genre, pas l'objet exact.
const LOOKALIKE = ['sapin.jpg', 'epicea.jpg', 'birkin.jpg', 'banane.jpg', 'burger.jpg', 'souliers.jpg', 'titanic.jpg', 'tele.jpg', 'timbre.jpg',
  'medecin.jpg', 'volant.jpg', 'gto.jpg', 'vin.jpg', 'whisky.jpg', 'chapeau.jpg', 'piano.jpg', 'gant.jpg', 'thon.jpg', 'tgv.jpg'];
// 35,4 → 35,40 ; 8,6 millions reste 8,6.
const money = (v, unit) => v.toLocaleString('fr-FR', { minimumFractionDigits: v % 1 && !unit.startsWith('millions') ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, '\u00a0');
GAMES.prix = {
  title: 'Le Juste Prix de Noël', tagline: 'Devinez le prix, au plus près', seconds: 45,
  rules: ['L’écran montre une photo.', 'Sur le téléphone, tapez le prix, puis validez.', 'Plus vous êtes proche, plus vous gagnez de points.'],
  hint: 'Regardez bien l’année et la monnaie : euros, francs, dollars ou livres anglaises.',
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
