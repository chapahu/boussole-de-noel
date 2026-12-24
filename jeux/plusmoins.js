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
  ['Louis de Funès', 'Né en 1914', 'Bourvil', 'Né en 1917', 'est-il plus ou moins âgé que Louis de Funès', 'moins'],
  ['Brigitte Bardot', 'Née en 1934', 'Catherine Deneuve', 'Née en 1943', 'est-elle plus ou moins âgée que Brigitte Bardot', 'moins'],
  ['Alain Delon', 'Né en 1935', 'Jean-Paul Belmondo', 'Né en 1933', 'est-il plus ou moins âgé qu’Alain Delon', 'plus'],
  ['Johnny Hallyday', 'Né en 1943', 'Eddy Mitchell', 'Né en 1942', 'est-il plus ou moins âgé que Johnny Hallyday', 'plus'],
  ['Édith Piaf', 'Née en 1915', 'Charles Aznavour', 'Né en 1924', 'est-il plus ou moins âgé qu’Édith Piaf', 'moins'],
  ['Gérard Depardieu', 'Né en 1948', 'Christian Clavier', 'Né en 1952', 'est-il plus ou moins âgé que Gérard Depardieu', 'moins'],
  ['Florence Foresti', 'Née en 1973', 'Gad Elmaleh', 'Né en 1971', 'est-il plus ou moins âgé que Florence Foresti', 'plus'],
  ['Beyoncé', 'Née en 1981', 'Rihanna', 'Née en 1988', 'est-elle plus ou moins âgée que Beyoncé', 'moins'],
  ['Cristiano Ronaldo', 'Né en 1985', 'Lionel Messi', 'Né en 1987', 'est-il plus ou moins âgé que Cristiano Ronaldo', 'moins'],
  ['Roger Federer', 'Né en 1981', 'Rafael Nadal', 'Né en 1986', 'est-il plus ou moins âgé que Roger Federer', 'moins'],
  ['Superman', 'Né en 1938', 'Popeye', 'Né en 1929', 'est-il plus ou moins âgé que Superman', 'plus'],
  ['Astérix', 'Né en 1959', 'Lucky Luke', 'Né en 1946', 'est-il plus ou moins âgé qu’Astérix', 'plus'],
  ['Gaston Lagaffe', 'Né en 1957', 'Le Grand Schtroumpf', 'Né en 1958', 'est-il plus ou moins âgé que Gaston Lagaffe', 'moins'],
  ['Le premier « Harry Potter »', 'Livre sorti en 1997', 'Le premier jeu Pokémon', 'Sorti en 1996', 'est-il plus ou moins ancien que le premier « Harry Potter »', 'plus'],
  ['Le Rubik’s Cube', 'Inventé en 1974', 'Le Monopoly', 'Lancé en 1935', 'est-il plus ou moins ancien que le Rubik’s Cube', 'plus'],
  ['Les Playmobil', 'Lancés en 1974', 'La brique Lego', 'Brevetée en 1958', 'est-elle plus ou moins ancienne que les Playmobil', 'plus'],
  ['Le Scrabble', 'Lancé en 1948', 'Le Trivial Pursuit', 'Lancé en 1981', 'est-il plus ou moins ancien que le Scrabble', 'moins'],
  ['Le stylo Bic Cristal', 'Lancé en 1950', 'Le Post-it', 'Lancé en 1980', 'est-il plus ou moins ancien que le stylo Bic', 'moins'],
  ['L’Orangina', 'Lancé en 1936', 'Le Fanta', 'Lancé en 1940', 'est-il plus ou moins ancien que l’Orangina', 'moins'],
  ['Le métro de Paris', 'Ouvert en 1900', 'Le métro de Londres', 'Ouvert en 1863', 'est-il plus ou moins ancien que celui de Paris', 'plus'],
  ['La tour de Pise', 'Commencée en 1173', 'Notre-Dame de Paris', 'Commencée en 1163', 'est-elle plus ou moins ancienne que la tour de Pise', 'plus'],
  ['Le Colisée de Rome', 'Terminé vers l’an 80', 'Le pont du Gard', 'Construit vers l’an 50', 'est-il plus ou moins ancien que le Colisée', 'plus'],
  ['Le film « Les Visiteurs »', 'Sorti en 1993', '« La Cité de la peur »', 'Sorti en 1994', 'est-il plus ou moins ancien que « Les Visiteurs »', 'moins'],
  ['« Bienvenue chez les Ch’tis »', '20,5 millions d’entrées', '« Intouchables »', '19,5 millions d’entrées', 'a-t-il fait plus ou moins d’entrées en France que « Les Ch’tis »', 'moins'],
  ['Le film « E.T. »', 'Sorti en 1982', 'Le premier « Star Wars »', 'Sorti en 1977', 'est-il plus ou moins ancien que « E.T. »', 'plus'],
  ['Le Rhin', 'Environ 1 230 km', 'La Loire', 'Environ 1 010 km', 'est-elle plus ou moins longue que le Rhin', 'moins'],
  ['La Seine', '777 km', 'Le Rhône', '812 km', 'est-il plus ou moins long que la Seine', 'plus'],
  ['L’Italie', 'Environ 59 millions d’habitants', 'L’Allemagne', 'Environ 84 millions d’habitants', 'est-elle plus ou moins peuplée que l’Italie', 'plus'],
  ['La Suisse', '41 300 km²', 'La Belgique', '30 700 km²', 'est-elle plus ou moins grande que la Suisse', 'moins'],
  ['La tour Burj Khalifa, à Dubaï', '828 mètres', 'L’Empire State Building', '443 mètres, avec son antenne', 'est-il plus ou moins haut que la tour Burj Khalifa', 'moins'],
  ['Nice', 'Environ 350 000 habitants', 'Bordeaux', 'Environ 265 000 habitants', 'est-elle plus ou moins peuplée que Nice', 'moins'],
  ['De Paris à Nice', 'Environ 690 km à vol d’oiseau', 'De Paris à Brest', 'Environ 505 km à vol d’oiseau', 'est-ce plus ou moins loin que Nice', 'moins'],
  ['Le guépard', 'Jusqu’à 110 km/h', 'L’autruche', 'Environ 70 km/h', 'court-elle plus ou moins vite que le guépard', 'moins'],
  ['La vache', 'Enceinte pendant 9 mois', 'La jument', 'Enceinte pendant 11 mois', 'est-elle enceinte plus ou moins longtemps que la vache', 'plus'],
  ['La Terre', 'Tourne autour du Soleil en 365 jours', 'Mars', 'En 687 jours', 'met-elle plus ou moins longtemps que la Terre à faire le tour du Soleil', 'plus'],
  ['Le chocolat noir', 'Environ 550 calories pour 100 g', 'Le beurre', 'Environ 750 calories pour 100 g', 'est-il plus ou moins calorique que le chocolat noir', 'plus'],
  ['L’être humain adulte', '32 dents', 'Le chien adulte', '42 dents', 'a-t-il plus ou moins de dents que l’être humain', 'plus'],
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
