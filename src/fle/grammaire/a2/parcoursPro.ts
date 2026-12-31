import { makeBank } from '../model'
import { cap,lines,task } from '../a1/support'

// L’étoile désigne le geste à présenter. Il faut le retrouver parmi trois
// actions du même projet pour déduire sa place dans le récit.
const atelier=lines(`
*je dessine la robe/je taille le tissu/je couds les manches
tu choisis le coton/*tu découpes le col/tu le fixes sur la chemise
on mesure le tour de taille/on coupe le cuir/*on ferme la ceinture
elle dessine un cœur/*elle le brode sur la poche/elle repasse la chemise
*il sort la laine/il tricote une écharpe/il ajoute les franges
nous traçons le patron/nous assemblons les pièces/*nous essayons la jupe
vous mesurez la fenêtre/*vous coupez le velours/vous posez les rideaux
*je prépare mes ciseaux/je coupe les rubans/je les noue autour du cadeau
elles déplient la soie/elles forment les plis/*elles finissent le foulard
on choisit un fil solide/*on passe le fil dans l’aiguille/on répare le sac
je marque le bas de la robe/je coupe le tissu/*je termine la couture
*il place un bouton sur la veste/il le coud/il coupe le fil
tu traces deux rectangles/*tu assembles les côtés/tu remplis le coussin
elle choisit un motif/elle prépare la machine/*elle brode une rose
*nous mesurons la dentelle/nous coupons une bande/nous décorons le col
vous dessinez deux ronds/*vous découpez le satin/vous couvrez les boutons
je prépare un carré de coton/je plie les bords/*je fabrique une serviette
*on choisit la couleur du manteau/on achète le tissu/on fait une première découpe
les élèves trient les morceaux/*ils cousent des carrés/ils montrent la couverture
elle trace la place des boutons/elle prépare son fil/*elle fixe les boutons
*tu prends les mesures du bébé/tu adaptes le patron/tu tailles la petite robe
je dessine une étoile/*je la découpe dans le cuir/je la colle sur la trousse
ils choisissent une laine douce/ils tricotent le bonnet/*ils attachent un pompon
*vous ouvrez la couture/vous enlevez la poche/vous réparez le trou
on coupe une bande de coton/*on forme une boucle/on attache le nœud
je mesure la manche/je la raccourcis/*je repasse le bord
*nous lavons le tissu/nous le faisons sécher/nous le plions
tu choisis une doublure/*tu la couds dans la veste/tu vérifies la forme
il dessine trois lettres/il choisit du fil bleu/*il brode son prénom
elle ouvre la boîte à couture/*elle trouve une aiguille/elle répare son gant
*les apprentis dessinent des modèles/ils fabriquent trois chemises/ils organisent un défilé
vous étalez le cuir/vous marquez les trous/*vous percez la ceinture
*je place la dentelle sur la manche/je la fixe avec des épingles/je la couds à la main
on prépare les sacs/*on imprime le dessin sur le coton/on laisse sécher
nous choisissons du velours/nous taillons quatre pièces/*nous montons le gilet
*tu dessines les oreilles/tu coupes la laine/tu termines la peluche
elle compare deux fils/*elle choisit le fil doré/elle brode le prénom
il trace les plis du pantalon/il les marque au fer/*il présente son travail
*je vide mon sac/je retourne le tissu/je renforce la couture
vous coupez une bande de soie/*vous faites un nœud/vous décorez le chapeau
les couturières réunissent leurs créations/elles préparent la salle/*elles ouvrent l’exposition
*on retire les vieux boutons/on choisit des boutons rouges/on les coud sur le manteau
je dessine une poche/*je la découpe avec les ciseaux/je la place sur le tablier
tu essayes la robe/tu marques la longueur/*tu ajustes la jupe
*nous choisissons la taille du sac/nous mesurons les anses/nous préparons la découpe
elle tricote une manche/*elle compte les rangs/elle tricote la seconde manche
il pose le tissu sur la table/il vérifie le motif/*il coupe la chemise
*je cherche un ruban de satin/je le plie en deux/je le fixe au col
vous tracez un carré/*vous découpez les quatre coins/vous formez une boîte en tissu
on finit la dernière couture/on habille le mannequin/*on photographie la création
`)

const paie=lines(`
j’ouvre la fiche/*je lis le montant net/je le compare au virement
tu notes tes heures/tu fais le total/*tu signales une heure oubliée
*elle repère le salaire brut/elle retire les cotisations/elle calcule le net
il lit le contrat/*il souligne la prime/il cherche la prime sur la fiche
nous relevons les montants du mois/nous vérifions la somme/*nous classons la fiche de paie
*vous ouvrez la calculatrice/vous entrez le taux/vous vérifiez le pourcentage
je trouve une erreur/*j’appelle le comptable/je reçois une nouvelle fiche
on lit le titre/on retrouve le mois/*on corrige la date
*ils sortent leur agenda/ils comptent les jours de travail/ils vérifient la paie
la salariée ouvre son courrier/*elle découvre une retenue/elle demande un avis
je lis le courriel/je télécharge le document/*je l’imprime
*tu compares deux salaires/tu trouves une différence/tu écris à la comptable
le comptable ouvre le dossier/*il vérifie le numéro du compte/il confirme le paiement
vous annoncez votre nouvelle banque/vous donnez le numéro de compte/*vous contrôlez le versement
*nous prenons le contrat/nous lisons le taux horaire/nous estimons la paie
il consulte le calendrier/*il compte ses heures supplémentaires/il envoie le total
je demande une avance/je reçois la somme/*je vérifie la retenue du mois
*elle cherche la ligne des impôts/elle lit le pourcentage/elle pose une question
tu reçois ton premier salaire/*tu fixes un budget/tu réserves le loyer
les collègues gardent leurs tickets/ils notent les frais/*ils demandent le remboursement
*je rassemble les douze fiches/je calcule le total de l’année/je vérifie le certificat
vous consultez le règlement/*vous relevez la date de la prime/vous notez le mois
nous regardons la fiche de juin/nous trouvons un oubli/*nous demandons une correction
*il prend son relevé bancaire/il cherche le virement/il copie le montant
j’arrête le calcul/*je change la pile de la calculatrice/je reprends mon addition
on regarde le tableau des salaires/on trouve la bonne ligne/*on lit le montant
*tu cherches un mot inconnu/tu demandes une explication/tu notes la réponse
la comptable lit mon message/*elle corrige mon adresse/elle renvoie la fiche
vous recevez le contrat/vous lisez le salaire annuel/*vous demandez le salaire mensuel
*je vérifie les dates du stage/je compte les semaines/je calcule ma rémunération
il reçoit une augmentation/*il relit le nouveau contrat/il compare les montants
nous ouvrons le compte en ligne/nous cherchons le dernier paiement/*nous imprimons la preuve
*elle lit le détail des heures/elle remarque une erreur/elle montre son planning
tu trouves une ligne vide/*tu entoures la case/tu montres le problème au chef
on ouvre le dossier de mars/on retrouve le montant net/*on le reporte sur le formulaire
*vous relevez le salaire de base/vous ajoutez la prime/vous calculez le salaire brut
je téléphone à la banque/*je demande la date du versement/je préviens mon employeur
les apprentis comparent leurs contrats/ils relèvent le salaire minimum/*ils discutent avec la formatrice
*nous relisons les heures de nuit/nous vérifions le supplément/nous signons le relevé
tu reçois deux fiches/*tu repères la version corrigée/tu ranges le bon document
il ouvre son espace personnel/il sélectionne une année/*il retrouve les fiches de décembre
*je copie les chiffres sur une feuille/je refais le calcul/je barre le résultat faux
elle écoute le conseil du comptable/*elle vérifie chaque cotisation/elle comprend la différence
nous recevons un avis de paiement/nous contrôlons la date/*nous attendons le virement
*vous vérifiez le nom sur la fiche/vous repérez une faute/vous demandez une nouvelle impression
l’employé trouve un montant négatif/*il demande le détail des frais/il reçoit un tableau
tu calcules ton salaire net/tu retires les dépenses/*tu notes la somme disponible
*je consulte la liste des primes/je retrouve mon équipe/je vérifie ma part
on ouvre un classeur/*on sépare les fiches par année/on range les documents
ils terminent le mois/ils transmettent leurs heures/*ils reçoivent leur fiche de paie
`)

function chronologie(unit:string,items:string[]) {
  const mots=['D’abord','Ensuite','Enfin']
  return makeBank(unit,'D’abord annonce la première étape. Ensuite indique le geste suivant. Enfin présente le dernier geste.',
    'Nommez l’étape et expliquez ce qui la précède ou la suit.',items.map(row=>{
      const etapes=row.split('/')
      const place=etapes.findIndex(e=>e.startsWith('*'))
      if(place<0 || etapes.length!==3) throw Error(row)
      const action=etapes[place].slice(1)
      etapes[place]=action
      const source=etapes.map(cap).join(' → ')
      const repere=mots[place]
      const detail=place===0?'Cette action précède « '+etapes[1]+' ».':
        place===1?'Cette action vient entre les deux autres.':
        'Cette action suit « '+etapes[1]+' » et termine la série.'
      return task('['+repere+'], '+action+'.',mots.filter(m=>m!==repere),source,
        'Racontez ces trois étapes avec d’abord, ensuite et enfin.',source+'. Où placer « '+action+' » ?',
        source,detail+' Utilisez « '+repere+' ».')
    }),2)
}

export const parcoursPro=[chronologie('creationA2',atelier),chronologie('a2-l23',paie)]
