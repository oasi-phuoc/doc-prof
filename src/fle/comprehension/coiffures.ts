// La coupe et la couleur sont comparées sur le même personnage en CE et en CO.
// La longueur seule peut avoir un autre sens dans un exercice sur le corps.
export const coiffuresLecture: Record<string, Record<string, string>> = {
  'Comment sont les cheveux de la copine de Nathan ?': {
    'longs et bruns':'coiffure-01', 'courts et bruns':'coiffure-02', 'longs et blonds':'coiffure-03',
  },
  'Alex a les cheveux…': { courts:'coiffure-02', longs:'coiffure-01', 'mi-longs':'coiffure-05' },
  'Les cheveux d’Aya sont…': { bouclés:'coiffure-07', raides:'coiffure-01', rasés:'coiffure-06' },
  'Quelle longueur Aya veut-elle garder ?': { longs:'coiffure-01', courts:'coiffure-02', 'très courts':'coiffure-06' },
  'Comment Rosa se coiffe-t-elle ?': {
    'une longue tresse noire':'coiffure-12', 'un chignon blond':'coiffure-13', 'deux tresses rousses':'coiffure-14',
  },
  'Comment sont les cheveux du garçon qui a perdu son sac ?': {
    'courts et blonds':'coiffure-04', 'longs et blonds':'coiffure-03', 'courts et bruns':'coiffure-02',
  },
  'Comment sont les cheveux de la gardienne ?': { frisés:'coiffure-08', raides:'coiffure-01', rasés:'coiffure-06' },
  'Comment sont les cheveux de Hana avant le chignon ?': {
    'longs et lisses':'coiffure-01', 'courts et lisses':'coiffure-02', 'longs et bouclés':'coiffure-07',
  },
  'Quelle coiffure Hana fait-elle devant le miroir ?': {
    'un chignon':'coiffure-10', 'une tresse':'coiffure-15', 'deux couettes':'coiffure-16',
  },
  'Comment Lina attache-t-elle ses cheveux ?': {
    'une queue de cheval':'coiffure-09', 'un chignon':'coiffure-10', 'deux tresses':'coiffure-11',
  },
}
