// Plus ou Moins. Pour ajouter une question, il suffit d'ajouter une ligne :
// [ce qu'on connaît, sa valeur, ce qu'on cherche, sa valeur, la question, la bonne réponse]
const DUELS = [
  ['Mickey', 'Né en 1928', 'Tintin', 'Né en 1929', 'est-il plus ou moins âgé que Mickey', 'moins'],
  ['Astérix', 'Né en 1959', 'Mickey', 'Né en 1928', 'est-il plus ou moins âgé qu’Astérix', 'plus'],
  ['Barbie', 'Née en 1959', 'Hello Kitty', 'Née en 1974', 'est-elle plus ou moins âgée que Barbie', 'moins'],
  ['Pikachu', 'Né en 1996', 'Titeuf', 'Né en 1992', 'est-il plus ou moins âgé que Pikachu', 'plus'],
  ['Jean-Jacques Goldman', 'Né en 1951', 'Michel Sardou', 'Né en 1947', 'est-il plus ou moins âgé que Jean-Jacques Goldman', 'plus'],
  ['Céline Dion', 'Née en 1968', 'Mylène Farmer', 'Née en 1961', 'est-elle plus ou moins âgée que Céline Dion', 'plus'],
  ['Jean Dujardin', 'Né en 1972', 'Omar Sy', 'Né en 1978', 'est-il plus ou moins âgé que Jean Dujardin', 'moins'],
  ['Aya Nakamura', 'Née en 1995', 'Kylian Mbappé', 'Né en 1998', 'est-il plus ou moins âgé qu’Aya Nakamura', 'moins'],
  ['Paul McCartney', 'Né en 1942', 'Mick Jagger', 'Né en 1943', 'est-il plus ou moins âgé que Paul McCartney', 'moins'],
  ['Sophie Marceau', 'Née en 1966', 'Juliette Binoche', 'Née en 1964', 'est-elle plus ou moins âgée que Sophie Marceau', 'plus'],
  ['Zinédine Zidane', 'Né en 1972', 'David Beckham', 'Né en 1975', 'est-il plus ou moins âgé que Zinédine Zidane', 'moins'],
  ['Brad Pitt', 'Né en 1963', 'George Clooney', 'Né en 1961', 'est-il plus ou moins âgé que Brad Pitt', 'plus'],
  ['Le Nutella', 'Lancé en 1964', 'Le Carambar', 'Lancé en 1954', 'est-il plus ou moins ancien que le Nutella', 'plus'],
  ['La Citroën 2CV', 'Présentée en 1948', 'La Vespa', 'Lancée en 1946', 'est-elle plus ou moins ancienne que la 2CV', 'plus'],
  ['La tour Eiffel', 'Inaugurée en 1889', 'Le Coca-Cola', 'Inventé en 1886', 'est-il plus ou moins ancien que la tour Eiffel', 'plus'],
  ['Le Petit Beurre', 'Créé en 1886', 'La Vache qui rit', 'Créée en 1921', 'est-elle plus ou moins ancienne que le Petit Beurre', 'moins'],
  ['Le TGV', 'Lancé en 1981', 'Le tunnel sous la Manche', 'Ouvert en 1994', 'est-il plus ou moins ancien que le TGV', 'moins'],
  ['Facebook', 'Créé en 2004', 'Le premier iPhone', 'Sorti en 2007', 'est-il plus ou moins ancien que Facebook', 'moins'],
  ['Wikipédia', 'Créée en 2001', 'Google', 'Créé en 1998', 'est-il plus ou moins ancien que Wikipédia', 'plus'],
  ['Le film « La Grande Vadrouille »', 'Sorti en 1966', '« Les Bronzés font du ski »', 'Sorti en 1979', 'est-il plus ou moins ancien que « La Grande Vadrouille »', 'moins'],
  ['Le film « Maman, j’ai raté l’avion »', 'Sorti en 1990', '« Le Père Noël est une ordure »', 'Sorti en 1982', 'est-il plus ou moins ancien que « Maman, j’ai raté l’avion »', 'plus'],
  ['La chanson « Last Christmas »', 'Sortie en 1984', '« All I Want for Christmas Is You »', 'Sortie en 1994', 'est-elle plus ou moins ancienne que « Last Christmas »', 'moins'],
  ['La chanson « Last Christmas »', 'Sortie en 1984', '« Petit Papa Noël » par Tino Rossi', 'Enregistrée en 1946', 'est-elle plus ou moins ancienne que « Last Christmas »', 'plus'],
  ['La tour Eiffel', '330 mètres', 'La tour Montparnasse', '210 mètres', 'est-elle plus ou moins haute que la tour Eiffel', 'moins'],
  ['L’Arc de Triomphe', '50 mètres', 'La statue de la Liberté', '93 mètres, avec son socle', 'est-elle plus ou moins haute que l’Arc de Triomphe', 'plus'],
  ['Le mont Blanc', 'Environ 4 806 mètres', 'Le Kilimandjaro', '5 895 mètres', 'est-il plus ou moins haut que le mont Blanc', 'plus'],
  ['Le puy de Dôme', '1 465 mètres', 'Le Vésuve', 'Environ 1 281 mètres', 'est-il plus ou moins haut que le puy de Dôme', 'moins'],
  ['La Belgique', 'Près de 12 millions d’habitants', 'Le Portugal', 'Près de 11 millions d’habitants', 'est-il plus ou moins peuplé que la Belgique', 'moins'],
  ['Le Canada', 'Environ 41 millions d’habitants', 'L’Espagne', 'Environ 49 millions d’habitants', 'est-elle plus ou moins peuplée que le Canada', 'plus'],
  ['La Corse', '8 700 km²', 'La Réunion', '2 500 km²', 'est-elle plus ou moins grande que la Corse', 'moins'],
  ['La France métropolitaine', 'Environ 550 000 km²', 'Madagascar', '587 000 km²', 'est-elle plus ou moins grande que la France', 'plus'],
  ['De Paris à Londres', '344 km à vol d’oiseau', 'De Paris à Marseille', '660 km à vol d’oiseau', 'est-ce plus ou moins loin que Londres', 'plus'],
  ['La girafe', 'Enceinte pendant 15 mois', 'L’éléphante', 'Enceinte pendant 22 mois', 'est-elle enceinte plus ou moins longtemps que la girafe', 'plus'],
  ['L’être humain', '206 os', 'Le chat', 'Environ 245 os', 'a-t-il plus ou moins d’os que l’être humain', 'plus'],
  ['La banane', '90 calories pour 100 g', 'La clémentine', '47 calories pour 100 g', 'est-elle plus ou moins calorique que la banane', 'moins'],
  ['Mercure', '167 °C en moyenne', 'Vénus', '464 °C en moyenne', 'est-elle plus ou moins chaude que Mercure', 'plus'],
  ['Le film « Titanic »', '3 h 14', '« Autant en emporte le vent »', 'Près de 4 heures', 'est-il plus ou moins long que « Titanic »', 'plus'],
];
// Le caractère \u2060 évite de couper « est-il » en fin de ligne.
const wording = r => `${r.b} ${r.q}\u00a0?`.replace(/-/g, '-\u2060');
// La question s'affiche le plus gros possible, sans jamais faire déborder l'écran.
function fitQuestion() {
  const h = $('question').querySelector('h2');
  h.style.fontSize = '';
  let size = parseFloat(getComputedStyle(h).fontSize);
  while (size > 20 && document.documentElement.scrollHeight > innerHeight) h.style.fontSize = (size -= 2) + 'px';
}
addEventListener('resize', () => { if (G.game === 'plusmoins' && (G.phase === 'question' || G.phase === 'reveal')) fitQuestion(); });

GAMES.plusmoins = {
  title: 'Plus ou Moins', tagline: 'Une question, deux boutons', seconds: 30,
  rules: ['L’écran compare deux personnes, deux lieux ou deux choses.', 'Sur le téléphone, appuyez sur Plus ou sur Moins.', 'Chaque bonne réponse rapporte 100 points.'],
  hint: 'La vitesse ne compte pas : prenez le temps de réfléchir.',
  makeRounds: n => pick('plusmoins', DUELS, n).map(([a, av, b, bv, q, good]) => ({ a, av, b, bv, q, good })),
  phone: r => ({ text: wording(r) }),
  clean: a => a.v === 'plus' || a.v === 'moins' ? { v: a.v } : null,
  score: (a, r) => a && a.v === r.good ? 100 : 0,
  guess: a => a.v === 'plus' ? 'Plus' : 'Moins',
  show(r, asking) {
    const card = (cls, name, val) => { const d = el('div', 'duo ' + cls); d.append(el('b', '', name), el('span', '', val)); return d; };
    $('duel').replaceChildren(card('known', r.a, r.av), card('guess', r.b, asking ? '?' : r.bv));
    $('question').replaceChildren(el('h2', '', wording(r)));
    fitQuestion();
    $('truth').textContent = r.good === 'plus' ? 'Réponse : Plus' : 'Réponse : Moins';
  },
};
