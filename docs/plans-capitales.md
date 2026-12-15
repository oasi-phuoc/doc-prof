# Plans des capitales du monde

Dans « Lire un plan ou une carte », choisir « Capitales du monde », puis une ville. Chaque entrée ouvre un plan local avec un quadrillage et des repères nommés. Le catalogue contient 202 plans pour 197 pays ou territoires, dont les capitales et sièges de gouvernement multiples.

Le réglage « Saut de page après le plan » place les questions sur la page suivante. Le plan pivote de 90° et occupe la hauteur disponible de la feuille portrait. Les fonds sont des images WebP de 1 080 × 720 pixels. Le quadrillage, les repères et les trajets du corrigé sont calculés par le générateur.

Les tracés reprennent les zones urbaines, le littoral, l’eau, les routes et les voies ferrées principales disponibles. Le niveau de détail varie selon les villes. Les libellés des lieux sont associés à des coordonnées réelles. [Natural Earth](https://www.naturalearthdata.com/) · [GeoNames](https://www.geonames.org/) · [OurAirports](https://ourairports.com/data/) · [Liste des pays et capitales](https://github.com/mledoze/countries)

Le script `scripts/build-capital-city-maps.py` recrée les images et leurs repères avec Python et Pillow. L’option `--check` contrôle les capitales et affiche les plans avec deux repères. Le fichier `plans.json` contient les coordonnées relatives des repères utilisées dans les questions et le corrigé.
