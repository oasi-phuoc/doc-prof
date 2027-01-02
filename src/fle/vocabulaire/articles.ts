// Les identifiants des cartes et des exemples restent les libellés d’origine.
// Seuls le mot isolé et sa prononciation emploient l’article indéfini.
export const feminine = new Set(('aide-soignante épouse encre ardoise échelle adresse affiche aiguille ambassade annonce annulation argile arène assurance aube auberge autorisation eau encyclopédie entreprise entrée excursion huile hélice infection infusion usine église épargne épicerie éponge équipe attestation imprimante assiette étagère étiquette addition île orange aubergine agrafeuse allergie année amie épaule invitation enveloppe électricienne ampoule horloge école université écharpe omelette oreille infirmière ambulance ordonnance arrivée avenue autoroute escale armoire averse escalade exposition aquarelle actrice Italie Espagne Allemagne Algérie Inde Ukraine Albanie Autriche Érythrée Irlande Éthiopie').split(' '))

const professions = new Map([
  ['couturière','une'], ['mécanicien','un'], ['vendeuse','une'],
  ['boulanger','un'], ['infirmière','une'], ['jardinier','un'],
])

// Matières, activités, météo et expressions qui gardent leur article usuel.
const fixed = new Set([
  'les cheveux courts','les cheveux longs','les cheveux bouclés','les cheveux frisés',
  'l’eau', 'l’aire de repos', 'le calme', 'la peur', 'la joie', 'la tristesse', 'le silence', 'le bruit',
  'le ménage', 'l’hygiène', 'la vaisselle', 'l’argile', 'l’avoine', 'l’encre', 'la vanille', 'l’ail',
  'l’huile', 'le sel', 'le poivre', 'le vinaigre', 'la viande', 'le ketchup', 'la mayonnaise', 'la moutarde',
  'le plastique', 'la dentelle', 'le nylon', 'le satin', 'l’épargne', 'l’amour', 'l’aube', 'le crépuscule',
  'le domicile', 'la neige', 'la pluie', 'le vent', 'le brouillard', 'la natation', 'la musique',
  'l’eau gazeuse', 'la grenadine', 'le chocolat', 'le fromage de chèvre', 'la lessive', 'le dentifrice',
  'le lait', 'le riz', 'la soupe', 'la confiture', 'le pain', 'le coton',
  'le cuir', 'la laine', 'la soie', 'le velours', 'le caoutchouc', 'le jambon',
  'le sucre', 'le beurre', 'la farine', 'la crème', 'la toux', 'la grippe',
  'la fièvre', 'la nausée', 'la crème solaire', 'la douane', 'la sécurité', 'le tennis',
  'l’escalade', 'le yoga', 'le football', 'le judo', 'le patinage', 'la peinture',
  'la monnaie', 'le fromage', 'la lecture', 'la couture', 'le jardinage', 'le tricot',
  'le printemps', 'l’été', 'l’automne', 'l’hiver',
  'l’heure', 'l’heure pile', 'la fête nationale suisse', 'la désalpe', 'le carnaval',
  'le bricolage', 'la photographie', 'le bois', 'le miel', 'le cyclisme', 'le hockey',
  'la gymnastique', 'la boxe', 'la grêle', 'le givre', 'le basketball', 'le rugby',
  'la séparation', 'le karaté', 'le raisin', 'la colle', 'le papier', 'la poste',
])

export function libelleMot(source: string) {
  const word = source.trim().normalize('NFC').replaceAll("'", '’')
  const article = professions.get(word)
  if (article) return article + ' ' + word
  if (fixed.has(word)) return word
  const match = /^(le |la |les |l’)(\p{Ll}.*)$/u.exec(word)
  if (!match) return word
  const [, prefix, noun] = match
  if (prefix === 'les ') return 'des ' + noun
  return (prefix === 'la ' || (prefix === 'l’' && feminine.has(noun)) ? 'une ' : 'un ') + noun
}
