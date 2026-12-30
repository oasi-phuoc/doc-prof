import { counter } from './indices'
import {
  context,
  lines,
  noun,
  demo,
  definite,
  indefinite,
  join,
  cap,
  task,
  series,
  determiner,
  people,
  forms,
} from './support'

// Chaque pièce a son usage, sa matière et sa couleur. Les mesures et les prix
// ne servent jamais à multiplier les situations.
const pieces = lines(`
m chapeau*noir*feutre*pour un mariage|q bottes*gris*caoutchouc*quand il pleut|f écharpe*vert*laine*contre le froid|m gilet*jaune*coton*pour traverser la rue|p gants*blanc*soie*au défilé
f robe*rouge*lin*pour danser|m short*bleu*nylon*à la piscine|f casquette*blanc*toile*pendant le match|p chaussons*brun*cuir*à la maison|f chemise*rose*soie*à la remise des diplômes
m tablier*vert*plastique*pour peindre|q sandales*noir*cuir*au bord du lac|m bonnet*rouge*laine*au ski|m foulard*gris*soie*autour du cou|f jupe*bleu*jean*pour sortir
p bracelets*vert*bois*au carnaval|f veste*brun*cuir*à moto|f ceinture*noir*tissu*au judo|m bandeau*blanc*coton*pour courir|p collants*rose*nylon*au ballet
m pantalon*gris*velours*au bureau|f blouse*blanc*coton*au laboratoire|q chaussettes*bleu*laine*en randonnée|m costume*noir*lin*au concert|m imperméable*jaune*plastique*sur le bateau
f cravate*vert*soie*pour un entretien|m pull*rouge*laine*devant le feu|m peignoir*bleu*coton*après le bain|q lunettes*noir*plastique*au soleil|f combinaison*gris*nylon*sur les pistes
m masque*blanc*papier*au bal|f cape*rouge*velours*pour jouer au théâtre|m manteau*brun*laine*en hiver|p lacets*jaune*coton*sur les baskets|f tunique*vert*lin*au yoga
f montre*noir*métal*pour lire l’heure|p protège-genoux*bleu*mousse*au volley|f polaire*gris*polyester*en montagne|m maillot*vert*coton*pour soutenir le club|q boucles d’oreilles*rouge*verre*à la fête
m sac*brun*toile*pour faire les courses|f chaîne*jaune*or*avec une médaille|p boutons*blanc*nacre*sur la veste|f broche*bleu*verre*sur le col|m béret*noir*laine*pour la photo
m collier*rouge*perles*à l’anniversaire|q chaussures*brun*cuir*pour marcher en ville|m blouson*vert*nylon*à vélo|f salopette*bleu*jean*pour bricoler|p écouteurs*blanc*plastique*dans le train`)
const shop = lines(`
faire un échange|payer en deux fois|essayer la grande taille|voir le prix en francs|demander un emballage
réserver un article pour samedi|rendre un article|trouver le rayon enfants|retirer une commande|parler à la vendeuse
acheter un tablier lavable|comparer les modèles|faire un cadeau|toucher le tissu|avoir une autre coupe
choisir un bijou|faire réparer la fermeture|ajouter un trou|commander en ligne|connaître la longueur
faire un ourlet|recevoir la facture|profiter de la réduction|louer un costume|tester la veste sous la pluie
assortir deux couleurs|lire les conseils de lavage|broder un prénom|nettoyer mes lunettes|voir les soldes
trouver le rayon des fêtes|payer avec un bon|laisser mon manteau ici|changer les lacets|utiliser la cabine
remplacer la pile|essayer le modèle souple|offrir une carte cadeau|imprimer un numéro|voir les bijoux dans la glace
ouvrir le sac|vérifier le poids|acheter des boutons de rechange|fixer la broche|essayer le béret
payer par carte|marcher un peu avec les chaussures|vérifier les poches|demander une retouche|écouter le son`)
function article(row: string) {
  const [slot, base, fabric, use] = row.split('*')
  const { name, g, n, d } = noun(slot)
  const feminine = base === 'blanc' ? 'blanche' : base.endsWith('e') ? base : base + 'e'
  const palette = [base, feminine, base + (base.endsWith('s') ? '' : 's'), feminine + 's']
  const color = palette[g]
  return {
    slot,
    name,
    fabric,
    use,
    color,
    errors: [...new Set([...palette, base + 'ent'])].filter((w) => w !== color),
    subject: cap(join(definite[d], name)),
    object: indefinite[n] + ' ' + name,
    plural: n === 2,
  }
}
export const shopping = [
  series(
    'a1-l10',
    'Pour demander poliment, dites « je voudrais » ou « nous voudrions ».',
    'Demandez ce service au magasin.',
    shop,
    (s, i) => {
      const plural = i % 2 && !/ mon | mes | je |Ma |Mon |Mes |Je | J’/.test(counter[i] + s)
      const start = plural ? 'Nous' : 'Je'
      return context(
        counter[i],
        task(
          start + ' [' + (plural ? 'voudrions' : 'voudrais') + '] ' + s + ', s’il vous plaît.',
          [plural ? 'voudrais' : 'voudrions', 'voudrait'],
          start + (plural ? ' voulons ' : ' veux ') + s + '.',
          'Demandez la même chose avec politesse.',
          'Au magasin • ' + s + '. Comment faire la demande avec « ' + start + ' » ?',
          'Demande polie',
        ),
      )
    },
  ),
  series(
    'cadeaux',
    'Un cadeau coûte. Plusieurs cadeaux coûtent.',
    'Annoncez le prix du cadeau.',
    pieces,
    (s, i) => {
      const { subject, plural } = article(s)
      return context(
        counter[i],
        task(
          subject + ' [' + (plural ? 'coûtent' : 'coûte') + '] ' + (8 + 3 * i) + ' francs.',
          [plural ? 'coûte' : 'coûtent', 'coûtez'],
          subject + ' • ' + (8 + 3 * i) + ' francs',
          'Faites une phrase avec coûter.',
          subject + ' • ' + (8 + 3 * i) + ' francs. Comment annoncer le prix ?',
        ),
      )
    },
  ),
  series(
    'couleurs',
    'Un bonnet vert, une robe verte, des bottes vertes. Regardez le nom.',
    'Décrivez la couleur du vêtement.',
    pieces,
    (s) => {
      const { subject, plural, color, errors, use } = article(s)
      const verb = plural ? ' sont ' : ' est '
      return task(
        subject + ' ' + use + verb + '[' + color + '].',
        errors,
        subject + ' • ' + s.split('*')[1],
        'Faites une phrase avec être et la couleur.',
        subject + ' • ' + s.split('*')[1] + '. Comment décrire la couleur ?',
      )
    },
  ),
  series(
    'accessoires',
    'Pour montrer, dites ce sac, cet imperméable, cette robe ou ces gants.',
    'Montrez un article au magasin.',
    pieces,
    (s, i) => {
      const { slot, use } = article(s)
      return determiner(
        [
          'Je prends ',
          'Tu veux ',
          'Montrez-moi ',
          'Elle choisit ',
          'On garde ',
          'Il préfère ',
          'Vous proposez ',
          'Nous cherchons ',
        ][i % 8] +
          '*' +
          slot +
          '* ' +
          use +
          '.',
        demo,
        definite,
        'Montrez la chose. Utilisez ce, cet, cette ou ces.',
      )
    },
  ),
  series(
    'matieres',
    'Pour dire la matière, utilisez être en. Le pull est en laine.',
    'Dites de quoi cet article est fait.',
    pieces,
    (s, i) => {
      const { subject, plural, fabric } = article(s)
      return context(
        counter[i],
        task(
          subject + ' [' + (plural ? 'sont' : 'est') + ' en] ' + fabric + '.',
          [plural ? 'est en' : 'sont en', plural ? 'sont à' : 'est à'],
          subject + ' • ' + fabric,
          'Faites une phrase avec être en.',
          subject + ' • ' + fabric + '. Quelle est la matière ?',
        ),
      )
    },
  ),
  series(
    'tenue',
    'Je porte une robe verte. Nous portons des pulls verts. Regardez la personne et le vêtement.',
    'Décrivez une tenue avec porter et la couleur.',
    pieces,
    (s, i) => {
      const { object, color, errors, use } = article(s)
      const [v, w] = forms('porte portes porte portons portez portent', i % 6)
      const end = ' ' + object + ' '
      const who = people[i % 6]
      return task(
        who + ' [' + v + end + color + '] ' + use + '.',
        [w + end + color, v + end + errors[0]],
        who + ' • porter ' + object + ' • ' + s.split('*')[1] + ' • ' + use,
        'Écrivez la phrase. Accordez la couleur.',
        'Tenue • ' + object + ' • ' + s.split('*')[1] + ' • ' + use + '. Comment décrire la tenue avec « ' + who + ' » ?',
      )
    },
  ),
]
