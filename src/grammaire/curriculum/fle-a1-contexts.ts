import type { GrammarBank } from './types'
import { lines } from '@/fle/grammaire/a1/support'

// Garder l’ordre de la révision précédente, y compris les illustrations,
// les mots à souligner et les couples singulier/pluriel.
const destinations = lines(`
admirer les tableaux|rendre un roman|inscrire un enfant|planter des salades|choisir des tomates
retirer un colis|faire une radio|chercher un acte de naissance|voir un film|apprendre à nager
accueillir des amis|laver les mains|voir une pièce|annoncer un déménagement|réparer un vélo
montrer une brûlure|regarder le match|attendre le train de Sion|acheter du sel|profiter de l’eau chaude
fêter un anniversaire|changer de l’argent|demander un plan|déposer les sacs|promener le chien
commander des gouttes|suivre un cours public|comparer les menus|prendre le bateau|acheter une tresse
lire les horaires|poser des affiches|rencontrer le professeur|chercher les enfants|contrôler les badges
payer les billets|changer les pneus|couper les légumes|visiter les bureaux|vérifier les prix
imprimer le rapport|faire du yoga|signaler une perte|régler les achats|préparer la fondue
laisser un message|découvrir les photos|demander une aide|monter dans la tour|emprunter un film`)
const plural = lines(`
Je remplis|Le club distribue|Tu ouvres|La maîtresse ramasse|On lave
Il range|Nous préparons|La vendeuse montre|Je cherche|Le gardien rend
Tu presses|Le cuisinier coupe|Nous montons|Le magasin livre|Elle plie
On change|Je valide|Le contrôleur vérifie|Tu fermes|La poste pèse
On accroche|Les élèves dessinent|Il met|La classe décore|Je déroule
Nous nettoyons|Le clown dessine|Le médecin examine|On entend|La chorale mélange
La cantine prépare|Le serveur apporte|Nous attendons|La ville achète|Tu rinces
Je prête|Elle utilise|Le peintre rapporte|On remplit|Les enfants portent
Vous choisissez|La ludothèque propose|La famille adopte|Le vétérinaire soigne|Elle monte
Le guide présente|Le village organise|La radio annonce|Le mécanicien répare|Le client commande`)
const absence = lines(`
pour noter les numéros|dans mon casier|pour la randonnée|pour le tournoi|pour rentrer en train
dans ma poche de veste|pour sortir sous la pluie|depuis notre dernière sortie|pour le ski|sur la photo du défilé
pour le chantier|dans mon garage|pour colorier le plan|sur ma table|pour ouvrir le portail
avec moi ce soir|pour entrer dans la salle|au fond du sac|pour porter les cartons|dans la remise
pour ranger les perles|près du plateau|pour la fête|sur la fiche du groupe|pour envoyer les invitations
dans mon téléphone|pour mes devoirs|à la maison|pour la raclette|sur le plan de travail
pour mes tartines|dans le placard|pour les fleurs|dans ma carafe|pour la sauce
à côté du sel|pour le pain|dans le grand sac blanc|pour le goûter|au frais
pour le brouillon|dans mon dossier|pour travailler à distance|en réparation|pour annoncer le loto
dans mon coffre|pour le bus|jusqu’en juin|pour le mariage|pendant le voyage scolaire`)
const states = lines(`
Je montre mon passeport.|On peut livrer le colis.|Il écoute le cœur du bébé.|Elle prépare la piqûre.|Le professeur fait l’appel.
Vous choisissez des fruits.|Ils passent un examen.|Elles ont réussi.|Il fait cuire le pain.|Elle conseille les clients.
Je visite la tour Eiffel.|Tu valides ton ticket.|Il commence son service.|Elle cherche le bon quai.|Nous plantons des fleurs.
Vous envoyez une carte.|Ils achètent du pop-corn.|Elles font des longueurs.|Il prépare la soupe.|Elle essaie une robe.
Je ferme ma valise.|Tu poses ton sac.|Il atteint la dernière étagère.|Elle utilise un tabouret.|Notre équipe gagne.
Vous aidez une voisine.|Ils votent à la commune.|Elles parlent de leur pays.|Il parle sans crier.|Elle reçoit un cadeau.
Nous choisissons les photos.|Vous jouez aux cartes.|Ils réparent le vélo.|Elles cuisinent ensemble.|On prépare un pique-nique.
Les enfants arrivent aussi.|Ils rendent visite à leur mère.|Elles écoutent une histoire.|Nous fêtons son anniversaire.|Elles boivent le thé.
Je regarde passer les bateaux.|Tu sonnes deux fois.|Il range les dossiers.|Elle arrose ses plantes.|Nous entendons les enfants jouer.
Le cours a commencé.|La porte est encore fermée.|Le spectacle commence.|Il répond à un client.|Elle rencontre la directrice.`)
const possessions = lines(`
Je roule sur la piste.|Tu partages ta chambre avec elle.|Ils vont au foot ensemble.|Elle conduit au travail.|Nous cherchons deux places à la crèche.
Vous récoltez des tomates.|Ils organisent une sortie.|Elles lisent chaque soir.|Il appelle le chef.|Elle range ses courses.
Je fête mon anniversaire.|Tu changes de dizaine.|Il achète un souvenir en France.|Elle ouvre la cave.|Nous étudions le français.
Vous faites connaissance.|Ils réparent le toit.|Elles donnent à manger aux petits.|Il va le promener.|Elle écrit un courriel.
Je commande un sandwich.|Tu remplis ton verre.|Il enlève son pull.|Elle ferme la fenêtre.|Nous entendons un bruit étrange.
Le calcul est juste.|La correction montre une erreur.|Elles portent une lourde table.|Il évite les cartons.|Elle baisse la lumière.
Je lui raconte ma journée.|Tu signes le reçu.|Il paie sans argent liquide.|Elle passe la frontière.|Le moteur ne démarre plus.
Le professeur vous écoute.|Ils proposent une fête.|Elles patientent au cabinet.|Il monte dans le train.|Elle dort à l’hôtel.
Je prépare des tartines.|Tu gagnes un prix.|Il lit les petites lettres.|Elle regarde l’heure.|Nous pouvons encore attendre.
Vous recevez un salaire.|Ils jouent au parc.|Elles font leurs lacets.|Il boutonne le col.|Elle montre sa famille.`)

const goals: Record<string, string[]> = {
  'gram-ex-aller-destination-curriculum-t': destinations,
  'gram-ex-aller-destination-corriger-erreur': destinations,
  'gram-ex-g2-curriculum-progressive-articles-negation': absence,
}
const contexts: Record<string, string[]> = {
  'gram-ex-etre-corriger-erreur': states,
  'gram-ex-avoir-corriger-erreur': possessions,
}

export function contextualA1(bank: GrammarBank): GrammarBank {
  if (bank.level !== 'A1') return bank
  const id = bank.activityId
  const subject = id === 'gram-ex-g1-curriculum-progressive-pluriel-noms'
  const actions = goals[id]
  const cues = contexts[id]
  if (!actions && !cues && !subject) return bank
  if (bank.units.length !== 50) throw Error('Revoir les contextes du catalogue • ' + id)
  return {
    ...bank,
    revision: bank.revision + '-situations-1',
    instructions: subject
      ? { transform: 'Lisez la consigne. Changez le nom et son article. Recopiez la phrase.' }
      : bank.instructions,
    units: bank.units.map((u, i) => {
      if (cues) return { ...u, cue: cues[i] }
      if (subject) {
        if (u.kind !== 'transform' || u.targetSubject !== undefined) throw Error(u.id)
        const complete = (group: string) => plural[i] + ' ' + group + '.'
        return {
          ...u,
          prompt: complete(u.prompt),
          answers: u.answers.map(complete),
          directive:
            i % 2
              ? 'Mettez le groupe après le verbe au singulier.'
              : 'Mettez le groupe après le verbe au pluriel.',
          explanation: u.explanation + ' ' + complete(u.answers[0]),
        }
      }
      const complete = (sentence: string) => sentence.replace(/\.$/, '') + ' ' + actions[i] + '.'
      return { ...u, prompt: complete(u.prompt), answers: u.answers.map(complete) }
    }),
  }
}
