import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// À gauche, un indice de sens qui impose le sens de l’échange.
// À droite, la déclaration à transformer, puis son auxiliaire.
const etapes=lines(`
Une lettre de la commune est dans votre boîte. • Je [reçois] un rappel pour mon permis. • ai
Vous êtes passés au photomaton avant le rendez-vous. • Nous [faisons] des photos d’identité. • avons
Les pièces sont parties de l’entreprise par la poste. • Mon employeur [envoie] le contrat de travail. • a
Ton téléphone affiche un message de l’ambassade. • Tu [reçois] une invitation pour mardi. • as
Le dossier de votre frère porte maintenant le tampon du consulat. • Mon frère [fait] légaliser sa signature. • a
Ton formulaire est parti au service des étrangers ce matin. • Tu [envoies] la demande de renouvellement. • as
Le facteur apporte le passeport de votre fille. • Elle [reçoit] son passeport à la maison. • a
La commune conserve l’original. Il vous reste une copie. • Je [fais] une copie du certificat de naissance. • ai
Vos voisins ont déposé deux enveloppes à la poste. • Ils [envoient] les documents par courrier recommandé. • ont
Un nouveau visa figure sur votre passeport. • Vous [recevez] le visa demandé. • avez
Après votre déménagement, votre adresse a été corrigée au guichet. • Vous [faites] le changement d’adresse. • avez
La nouvelle carte part du bureau cantonal. • Le bureau [envoie] la carte à notre domicile. • a
Vos parents viennent d’ouvrir une enveloppe officielle. • Mes parents [reçoivent] la décision du canton. • ont
Le texte est maintenant disponible en français. • Tu [fais] traduire ton acte de mariage. • as
La date de naissance était fausse. Votre courriel est parti. • Je [envoie] la date correcte au secrétariat. • ai
Le courrier du bureau indique un entretien le jeudi matin. • Nous [recevons] la convocation pour le jeudi matin. • avons
À la frontière, des agents vérifient les papiers. • Les agents [font] un contrôle à la frontière. • ont
Le guichet a confirmé l’arrivée de votre photo numérique. • Vous [envoyez] votre portrait au format demandé. • avez
Une erreur dans ton nom oblige le service à te contacter. • Tu [reçois] un appel du service des permis. • as
La secrétaire a dressé la liste des documents absents. • La secrétaire [fait] le point sur les pièces manquantes. • a
Votre dossier est parti hier sur le site officiel. • Nous [envoyons] notre dossier sur le site officiel. • avons
Un document vous permet de rester jusqu’à la décision. • Je [reçois] une autorisation provisoire. • ai
Nous avons attendu une heure devant l’entrée. • Nous [faisons] la queue devant la mairie. • avons
Les copies du visa sont en route vers votre école. • Mes parents [envoient] les copies à la direction. • ont
La boîte de réception de la commune contient ton message. • La commune [reçoit] ma demande de délai. • a
Le nouveau document indique enfin ton vrai prénom. • Tu [fais] corriger ton prénom sur la carte. • as
La traduction est partie de votre messagerie vendredi. • Vous [envoyez] la traduction du diplôme. • avez
Le centre de formation dispose de votre attestation. • Le centre [reçoit] la preuve de mon inscription. • a
Chaque papier est à sa place dans une pochette. • Vous [faites] le tri des documents. • avez
Votre ancienne carte est partie au service cantonal. • Je [envoie] mon ancien titre de séjour. • ai
Au guichet, une employée vous donne un ticket. • Nous [recevons] le numéro de passage. • avons
Le médecin a signé votre formulaire. • Je [fais] signer mon formulaire par le médecin. • ai
La photo de ton fils était trop sombre. Une autre est partie. • Tu [envoies] une nouvelle photo de ton fils. • as
Le service a écrit à tous les étudiants. • Les étudiants [reçoivent] la liste des pièces à fournir. • ont
La famille a demandé un délai par écrit. • Les parents [font] une demande de délai. • ont
La commune a écrit au pays d’origine du demandeur. • Elle [envoie] une question au consulat. • a
Le canton vous confirme le paiement par courriel. • Vous [recevez] la preuve du paiement. • avez
La page du passeport est maintenant bien lisible. • La photographe [fait] un agrandissement du tampon. • a
Le facteur a pris votre enveloppe pour le propriétaire. • Nous [envoyons] la preuve de notre droit de séjour. • avons
Un message explique le refus du dossier. • Je [reçois] les raisons du refus par écrit. • ai
La validité de ton passeport a été prolongée. • Tu [fais] renouveler ton passeport à l’ambassade. • as
Votre père ne peut pas venir. Son courriel est parti. • Mon père [envoie] ses excuses au secrétariat. • a
Le service de la population vous communique un nouveau rendez-vous. • Nous [recevons] une autre date pour les empreintes. • avons
Votre liste indique le total des frais du dossier. • Je [fais] le calcul des frais de dossier. • ai
Les employées ont remis les nouvelles cartes au facteur. • Elles [envoient] les permis aux familles. • ont
La réponse de ton canton est positive. • Tu [reçois] la confirmation du renouvellement. • as
Le nom du pays d’origine est faux sur le document. • Nous [faisons] une réclamation au bureau des permis. • avons
Ton école dispose maintenant de ton nouveau numéro. • Tu [envoies] tes coordonnées au secrétariat. • as
Les deux cartes de séjour de vos enfants sont dans le courrier. • Les enfants [reçoivent] leur titre de séjour. • ont
Il manque une page dans votre dossier. Vous retournez chez vous. • Vous [faites] un aller-retour pour le document oublié. • avez
`)
const participes:Record<string,string>={
  reçois:'reçu',reçoit:'reçu',recevons:'reçu',recevez:'reçu',reçoivent:'reçu',
  fais:'fait',fait:'fait',faisons:'fait',faites:'fait',font:'fait',
  envoie:'envoyé',envoies:'envoyé',envoyons:'envoyé',envoyez:'envoyé',envoient:'envoyé',
}

export const permis=makeBank('sejourA2',
  'Le bureau a envoyé la lettre. J’ai reçu la lettre. Nous avons fait les démarches.',
  'Écrivez une phrase au passé composé avec le sujet indiqué.',etapes.map(row=>{
    const [fait,phrase,aux]=row.split(' • ')
    const present=phrase.match(/\[([^\]]+)\]/)![1]
    const participe=participes[present]
    const verbe=participe==='reçu'?'recevoir':participe==='fait'?'faire':'envoyer'
    const erreur = verbe
    const autre = aux==='a'?'ont':'a'
    const source=phrase.replace('Je [envoie]','J’[envoie]').replace(/[\[\]]/g,'')
    const sujet=phrase.split(' [')[0]
    const suite=phrase.split('] ')[1]
    const cible=(sujet==='Je'?'J’':sujet+' ')+'['+aux+' '+participe+'] '+suite
    return task(cible,[aux+' '+erreur,autre+' '+participe],source,
      'Racontez la démarche terminée au passé composé.',fait+' Sujet · '+sujet+'. Comment raconter cette étape avec « '+verbe+' » ?',
      verbe,'Avec « '+sujet+' », utilisez « '+aux+' ». Le participe de « '+verbe+' » est « '+participe+' ».')
  }),2)
