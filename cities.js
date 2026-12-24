const FLAGS = {"France":"fr", "Royaume-Uni":"gb", "Espagne":"es", "Portugal":"pt", "Italie":"it", "Allemagne":"de", "Pays-Bas":"nl", "Belgique":"be", "Autriche":"at", "République tchèque":"cz", "Hongrie":"hu", "Pologne":"pl", "Grèce":"gr", "Turquie":"tr", "Russie":"ru", "Ukraine":"ua", "Suède":"se", "Norvège":"no", "Danemark":"dk", "Finlande":"fi", "Islande":"is", "Irlande":"ie", "Maroc":"ma", "Algérie":"dz", "Tunisie":"tn", "Égypte":"eg", "Sénégal":"sn", "Côte d’Ivoire":"ci", "Kenya":"ke", "Afrique du Sud":"za", "Madagascar":"mg", "Émirats arabes unis":"ae", "Iran":"ir", "Inde":"in", "Népal":"np", "Thaïlande":"th", "Viêt Nam":"vn", "Singapour":"sg", "Indonésie":"id", "Philippines":"ph", "Chine":"cn", "Taïwan":"tw", "Corée du Sud":"kr", "Japon":"jp", "Australie":"au", "Nouvelle-Zélande":"nz", "États-Unis":"us", "Canada":"ca", "Mexique":"mx", "Cuba":"cu", "Colombie":"co", "Pérou":"pe", "Brésil":"br", "Argentine":"ar", "Chili":"cl"};
// nom, pays, latitude, longitude
const CITIES = [
['Paris','France',48.857,2.352],['Londres','Royaume-Uni',51.507,-0.128],['Madrid','Espagne',40.417,-3.704],['Barcelone','Espagne',41.385,2.173],
['Lisbonne','Portugal',38.722,-9.139],['Rome','Italie',41.903,12.496],['Venise','Italie',45.44,12.316],['Berlin','Allemagne',52.52,13.405],
['Amsterdam','Pays-Bas',52.368,4.904],['Bruxelles','Belgique',50.85,4.352],['Vienne','Autriche',48.208,16.374],['Prague','République tchèque',50.075,14.438],
['Budapest','Hongrie',47.498,19.04],['Varsovie','Pologne',52.23,21.012],['Athènes','Grèce',37.984,23.728],['Istanbul','Turquie',41.008,28.978],
['Moscou','Russie',55.756,37.617],['Kiev','Ukraine',50.45,30.523],['Stockholm','Suède',59.329,18.069],['Oslo','Norvège',59.914,10.752],
['Copenhague','Danemark',55.676,12.568],['Helsinki','Finlande',60.17,24.938],['Reykjavik','Islande',64.147,-21.943],['Dublin','Irlande',53.35,-6.26],
['Marrakech','Maroc',31.63,-7.981],['Alger','Algérie',36.754,3.059],['Tunis','Tunisie',36.807,10.182],['Le Caire','Égypte',30.044,31.236],
['Dakar','Sénégal',14.717,-17.467],['Abidjan','Côte d’Ivoire',5.36,-4.008],['Nairobi','Kenya',-1.292,36.822],['Le Cap','Afrique du Sud',-33.925,18.424],
['Antananarivo','Madagascar',-18.879,47.508],['Jérusalem','Proche-Orient',31.768,35.214],['Dubaï','Émirats arabes unis',25.205,55.271],['Téhéran','Iran',35.689,51.389],
['New Delhi','Inde',28.614,77.209],['Bombay','Inde',19.076,72.878],['Katmandou','Népal',27.717,85.324],['Bangkok','Thaïlande',13.756,100.502],
['Hanoï','Viêt Nam',21.028,105.854],['Singapour','Singapour',1.352,103.82],['Jakarta','Indonésie',-6.208,106.846],['Manille','Philippines',14.6,120.984],
['Hong Kong','Chine',22.319,114.169],['Shanghai','Chine',31.23,121.474],['Pékin','Chine',39.904,116.407],['Taipei','Taïwan',25.033,121.565],
['Séoul','Corée du Sud',37.567,126.978],['Tokyo','Japon',35.676,139.65],['Sydney','Australie',-33.869,151.209],['Melbourne','Australie',-37.814,144.963],
['Auckland','Nouvelle-Zélande',-36.851,174.764],['New York','États-Unis',40.713,-74.006],['Los Angeles','États-Unis',34.052,-118.244],['San Francisco','États-Unis',37.775,-122.419],
['Miami','États-Unis',25.762,-80.192],['Chicago','États-Unis',41.878,-87.63],['Montréal','Canada',45.502,-73.567],['Vancouver','Canada',49.283,-123.121],
['Mexico','Mexique',19.433,-99.133],['La Havane','Cuba',23.114,-82.367],['Bogota','Colombie',4.711,-74.072],['Lima','Pérou',-12.046,-77.043],
['Rio de Janeiro','Brésil',-22.907,-43.173],['Buenos Aires','Argentine',-34.604,-58.382],['Santiago','Chili',-33.449,-70.669],
].map(([name, country, lat, lon]) => ({ name, country, lat, lon, flag: FLAGS[country] || "" }));
