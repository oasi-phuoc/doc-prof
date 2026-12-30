import { cap, lines, series, task } from '../a1/support'
const tones = [
  ['Pourriez-vous', 'Pouvez-vous', 'Pourrez-vous', 'demander un service', 'pouvoir'],
  ['Je voudrais', 'Je veux', 'Je voudrai', 'exprimer un souhait', 'vouloir'],
  ['Tu devrais', 'Tu dois', 'Tu devras', 'conseiller un proche', 'devoir'],
  ['On pourrait', 'On peut', 'On pourra', 'suggérer une solution', 'pouvoir'],
  ['Il faudrait', 'Il faut', 'Il faudra', 'proposer une précaution', 'falloir'],
]
export const shop = series(
  'b1-l05-1',
  'Le conditionnel permet de demander poliment ou de donner un conseil. Prenez le radical du futur et les terminaisons de l’imparfait.',
  'Adaptez le ton à la situation. Employez le conditionnel présent.',
  lines(`
me montrer le fermoir|emballer ce vase|expliquer les frais de port|vérifier le numéro de série|resserrer cette branche de lunettes
déduire le bon d’achat|livrer le canapé à l’étage|mettre les bottes de côté|tester la pile|reprendre le vieux frigo
un devis écrit|essayer la taille au-dessus|connaître le délai de livraison|échanger cette chemise|un modèle moins bruyant
faire graver une date|parler au responsable|commander une housse|des pièces de rechange|annuler ma réservation
garder le reçu|comparer les prix au kilo|signaler la rayure|mesurer la niche du four|essayer le vélo en côte
négocier le montage|demander un remboursement|faire raccourcir les manches|lire les petites lignes|vérifier la provenance du cuir
partager la location|réutiliser le carton|remplacer le joint|faire réparer le grille-pain|prendre une table pliante
aller au marché aux puces|payer en trois fois|réserver une camionnette|louer la perceuse|troquer les livres
sauvegarder les photos|fermer le robinet avant les travaux|protéger le parquet|compter la monnaie|nettoyer le filtre
débrancher la machine|assurer le colis fragile|contrôler la facture|sortir la carte mémoire|photographier le défaut
`),
  (row, i) => {
    const [a, b, c, tone, v] = tones[Math.floor(i / 10)]
    const end = i < 10 ? ' ?' : '.'
    return task(
      '[' + a + '] ' + row + end,
      [b, c],
      b + ' ' + row + end,
      'Passez au conditionnel pour ' + tone + '.',
      cap(row) + '. Comment ' + tone + ' au conditionnel ?',
      v,
      '« ' + a + ' » permet de ' + tone + '. « ' + b + ' » est au présent. « ' + c + ' » est au futur.',
    )
  },
)

const details = lines(`
sous la lampe|après le chantier|par message|pour un nettoyage|à la sortie
avec le reçu|en deux exemplaires|au téléphone|avant la fermeture|devant le distributeur
pour vendredi|en fin de mois|après le paiement|sur le podium|par virement
pendant une semaine|dès demain|pour expertise|devant la glace|par courriel
dans le carton|à voix haute|pour dix ans|après le marché|en pièce jointe
après les retouches|au pied de l’immeuble|pour son anniversaire|sur demande|à titre gratuit
à moitié prix|après la vidange|pour réparer mon scooter|en recommandé|pour tout le séjour
pour le week-end|à la fin du stage|pour la signature|au début du trimestre|chaque été
pendant le cours|en deux couleurs|après le service|durant le festival|contre une consigne
avant de payer|par SMS|au salon|pour le transport des arbres|sans l’ouvrir
`)
export const doubles = series(
  'b1-l05-2',
  'Remplacez la chose par le, la ou les. Remplacez la personne par lui ou leur. Ici, la chose vient avant la personne.',
  'Évitez de répéter la chose et le destinataire. Placez les deux pronoms avant le verbe.',
  lines(`
Je/montre/le défaut/au vendeur|On/rend/la perceuse/aux voisins|Tu/envoies/les dimensions/au menuisier|Le client/confie/sa montre/à l’horlogère|Nous/prêtons/le diable/aux livreurs
La caissière/remet/les bons/à ma mère|Vous/proposez/le contrat/aux acheteuses|Je/décris/la panne/au technicien|Ils/rapportent/les caisses/au brasseur|Elle/demande/le code/à son frère
Tu/promets/la livraison/aux mariés|Le garage/facture/les pneus/au conducteur|On/donne/le ticket/à la cliente|Vous/présentez/la collection/aux journalistes|La boutique/rembourse/les frais/à mon père
Nous/réservons/le modèle/aux habitués|Je/rapporte/la veste/à mon fils|Il/fait suivre/les photos/à ses collègues|Le tailleur/conseille/la coupe/au jeune homme|Tu/signales/le retard/aux invités
On/retourne/les articles/au fabricant|Je/lis/la garantie/à mes parents|La banque/accorde/le prêt/au couple|Ils/apportent/les courses/à leur grand-mère|Vous/transmettez/le devis/aux propriétaires
La couturière/rend/la robe/à la danseuse|Nous/livrons/les meubles/aux locataires|Tu/commandes/le gâteau/au pâtissier|On/présente/la facture/au comptable|Le magasin/offre/les échantillons/aux passants
Elle/vend/le casque/à son voisin|Vous/redonnez/la clé/aux mécaniciens|Je/réclame/les pièces/à la garagiste|Le bijoutier/expédie/la bague/au client|Nous/conseillons/le forfait/aux touristes
Tu/prêtes/les outils/à ton amie|Ils/montrent/le résultat/aux apprentis|Le livreur/tend/la tablette/au gardien|On/envoie/les tarifs/aux écoles|Je/loue/le stand/à la fleuriste
Vous/expliquez/la procédure/aux stagiaires|La vendeuse/propose/les sandales/à sa cliente|Tu/rends/le tablier/au chef|Le magasin/réserve/la vitrine/aux artistes|Nous/rapportons/les bouteilles/au marchand
Je/demande/le total/à la caissière|Le site/confirme/la commande/aux clients|On/distribue/les catalogues/aux visiteurs|Elle/prête/la remorque/au jardinier|Tu/remets/le paquet/à la concierge
`),
  (row, i) => {
    const [s, v, o, d] = row.split('/')
    const p = o.startsWith('les ') ? 'les' : /^(la|sa) /.test(o) ? 'la' : 'le'
    const q = d.startsWith('aux ') || d.startsWith('à mes ') || d.startsWith('à ses ') ? 'leur' : 'lui'
    const detail = ' ' + details[i]
    const src = (s === 'Je' && /^[aeiou]/.test(v) ? 'J’' : s + ' ') + v + ' ' + o + ' ' + d + detail + '.'
    return task(
      s + ' [' + p + ' ' + q + '] ' + v + detail + '.',
      [q + ' ' + p, p + ' ' + (q === 'lui' ? 'leur' : 'lui')],
      src,
      'Remplacez les deux compléments par des pronoms.',
      '« ' + src + ' » Comment éviter les répétitions ?',
      o + ' / ' + d,
      '« ' +
        p +
        ' » reprend « ' +
        o +
        ' ». « ' +
        q +
        ' » reprend « ' +
        d +
        ' ». La chose vient avant la personne.',
    )
  },
)
