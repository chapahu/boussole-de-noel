# Les jeux de Noël

Trois jeux en famille : l'ordinateur affiche le jeu, chacun répond sur son téléphone.

- **La Boussole de Noël** : direction et distance entre deux villes (`jeux/boussole.js`, villes dans `cities.js`).
- **Le Juste Prix de Noël** : deviner un prix (`jeux/prix.js`).
- **Plus ou Moins** : comparer deux choses (`jeux/plusmoins.js`).

Ouvrir `index.html` sur l'ordinateur, choisir un jeu, puis scanner le QR code. Les téléphones suivent ensuite le jeu choisi.
Le moteur commun est dans `host.js`, la page des téléphones dans `j/`.

Les photos du Juste Prix viennent de Wikimedia Commons ; auteurs et licences dans `jeux/photos/credits.js` et sur la page `credits.html`.

Les prénoms et les réponses passent par des relais MQTT publics : n'utilisez que des prénoms ou des surnoms.
