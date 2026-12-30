import { makeBank, type ExerciseCase } from '../model'
import { feminine } from '../../vocabulaire/description'

// La forme de départ est toujours celle du lexique. Les noms et les pronoms
// indiquent explicitement le genre, y compris pour les groupes.
type Portrait = [
  geste:string, question:string, adjectif:string, accord:'m'|'f'|'mp'|'fp', phrase:string,
]
const portraits:Portrait[] = [
  ['Ma voisine apporte des courses à un malade.', 'Comment est ma voisine ?', 'gentil','f','Ma voisine est ~.'],
  ['Le garçon se moque des lunettes de son frère.', 'Comment est ce garçon avec son frère ?', 'méchant','m','Ce garçon est ~ avec son frère.'],
  ['Mes deux sœurs parlent très peu devant les autres.', 'Comment sont mes sœurs en groupe ?', 'timide','fp','En groupe, elles sont ~.'],
  ['Papa montre le même geste dix fois sans se fâcher.', 'Comment est papa avec moi ?', 'patient','m','Papa est ~ avec moi.'],
  ['Les voyageuses regardent leur montre toutes les minutes.', 'Comment sont les voyageuses à l’arrêt ?', 'impatient','fp','Les voyageuses sont ~.'],
  ['Notre animatrice va vers tout le monde à la fête.', 'Comment est notre animatrice ?', 'extraverti','f','Notre animatrice est ~.'],
  ['Les serveurs saluent chaque client et disent merci.', 'Comment sont les serveurs ?', 'poli','mp','Ils sont très ~.'],
  ['La cliente coupe la parole à la vendeuse.', 'Comment est la cliente dans cette scène ?', 'impoli','f','La cliente est ~.'],
  ['Les enfants lisent sans faire de bruit.', 'Comment sont les enfants à la bibliothèque ?', 'calme','mp','À la bibliothèque, les enfants sont ~.'],
  ['Ma tante caresse le chat sans lui faire peur.', 'Comment est ma tante avec le chat ?', 'doux','f','Elle est ~ avec le chat.'],

  ['Avant le spectacle, les danseuses tremblent un peu.', 'Comment sont les danseuses avant de danser ?', 'nerveux','fp','Avant le spectacle, elles sont ~.'],
  ['Le roi du conte reste au lit au lieu de travailler.', 'Comment est le roi dans cette histoire ?', 'paresseux','m','Le roi est ~.'],
  ['Mes cousines étudient tous les soirs après le sport.', 'Comment sont mes cousines à l’école ?', 'travailleur','fp','Mes cousines sont ~.'],
  ['La mariée rit et chante pendant toute la fête.', 'Comment est la mariée ce soir ?', 'joyeux','f','Ce soir, la mariée est ~.'],
  ['Les deux hôtesses accueillent le public avec le sourire.', 'Comment sont les hôtesses à l’entrée ?', 'souriant','fp','Les hôtesses sont ~.'],
  ['Mes amis me prêtent leurs livres pour le cours.', 'Comment sont mes amis avec moi ?', 'gentil','mp','Mes amis sont ~ avec moi.'],
  ['Dans le film, les sorcières font du mal aux villageois.', 'Comment sont les sorcières du film ?', 'méchant','fp','Ces sorcières sont ~.'],
  ['Mon voisin rougit quand il doit se présenter.', 'Comment est mon voisin devant la classe ?', 'timide','m','Devant la classe, il est ~.'],
  ['La monitrice laisse chaque débutant finir à son rythme.', 'Comment est la monitrice pendant le cours ?', 'patient','f','La monitrice est très ~.'],
  ['Mon fils veut ouvrir son cadeau tout de suite.', 'Comment est mon fils ce matin ?', 'impatient','m','Mon fils est ~ ce matin.'],

  ['Les nouveaux élèves engagent la conversation dans le bus.', 'Comment sont les nouveaux élèves ?', 'extraverti','mp','Les nouveaux élèves sont ~.'],
  ['La petite fille dit « s’il vous plaît » pour demander du pain.', 'Comment est la petite fille à table ?', 'poli','f','À table, elle est ~.'],
  ['Les spectateurs parlent fort pendant le concert.', 'Comment sont ces spectateurs ?', 'impoli','mp','Ces spectateurs sont ~.'],
  ['La conductrice parle doucement après un accident.', 'Comment est la conductrice malgré le choc ?', 'calme','f','Malgré le choc, la conductrice est ~.'],
  ['Les infirmiers font attention à ne pas faire mal au bébé.', 'Comment sont les infirmiers avec le bébé ?', 'doux','mp','Les infirmiers sont ~ avec le bébé.'],
  ['Le candidat bouge les jambes avant son entretien.', 'Comment est le candidat maintenant ?', 'nerveux','m','Le candidat est ~.'],
  ['Dans la bande dessinée, la reine refuse tout effort.', 'Comment est la reine du dessin ?', 'paresseux','f','La reine est ~.'],
  ['Mon frère prépare ses examens même le dimanche.', 'Comment est mon frère dans ses études ?', 'travailleur','m','Mon frère est très ~.'],
  ['Les joueurs dansent après la victoire.', 'Comment sont les joueurs après le match ?', 'joyeux','mp','Après le match, les joueurs sont ~.'],
  ['Le facteur nous accueille toujours avec un grand sourire.', 'Comment est le facteur à la porte ?', 'souriant','m','Le facteur est toujours ~.'],

  ['Notre équipe aide les débutantes à trouver une place.', 'Comment est notre équipe avec les débutantes ?', 'gentil','f','Notre équipe est ~ avec les débutantes.'],
  ['La princesse déchire le dessin de sa sœur pour lui faire de la peine.', 'Comment est cette princesse ?', 'méchant','f','Cette princesse est ~.'],
  ['Les garçons restent au fond et hésitent à danser.', 'Comment sont les garçons au bal ?', 'timide','mp','Au bal, les garçons sont ~.'],
  ['Les deux entraîneurs attendent que chacun réussisse.', 'Comment sont ces entraîneurs ?', 'patient','mp','Les deux entraîneurs sont ~.'],
  ['La passagère demande sans arrêt quand le train arrive.', 'Comment est la passagère pendant le voyage ?', 'impatient','f','La passagère est ~.'],
  ['Mon oncle adore parler aux inconnus au marché.', 'Comment est mon oncle au marché ?', 'extraverti','m','Mon oncle est très ~.'],
  ['Emma et Zoé remercient leur formatrice après la visite.', 'Comment sont les deux stagiaires, Emma et Zoé ?', 'poli','fp','Emma et Zoé sont ~.'],
  ['Le client entre sans dire bonjour et crie sa commande.', 'Comment est ce client au café ?', 'impoli','m','Au café, ce client est ~.'],
  ['Nos voisines respirent lentement et parlent sans crier.', 'Comment sont nos voisines pendant la panne ?', 'calme','fp','Nos voisines sont ~.'],
  ['Le vétérinaire rassure le chien avec des gestes légers.', 'Comment est le vétérinaire avec les animaux ?', 'doux','m','Le vétérinaire est ~ avec les animaux.'],

  ['Ma fille se ronge les ongles avant le contrôle.', 'Comment est ma fille avant le contrôle ?', 'nerveux','f','Avant le contrôle, ma fille est ~.'],
  ['Dans le conte, les deux frères laissent leur mère tout faire.', 'Comment sont les deux frères dans ce conte ?', 'paresseux','mp','Les deux frères sont ~.'],
  ['La boulangère prépare le pain dès quatre heures et range tout le soir.', 'Comment est la boulangère au travail ?', 'travailleur','f','La boulangère est ~.'],
  ['Les musiciennes rient ensemble pendant la répétition.', 'Comment sont les musiciennes aujourd’hui ?', 'joyeux','fp','Aujourd’hui, les musiciennes sont ~.'],
  ['Les grands-parents sourient sur toutes les photos.', 'Comment sont les grands-parents sur cette photo ?', 'souriant','mp','Sur la photo, ils sont ~.'],
  ['Mes amies viennent me voir tous les jours à l’hôpital.', 'Comment sont mes amies avec moi à l’hôpital ?', 'gentil','fp','Mes amies sont vraiment ~.'],
  ['Les pirates du livre cassent les jouets des enfants.', 'Comment sont les pirates de ce livre ?', 'méchant','mp','Les pirates sont ~.'],
  ['Ma sœur écoute les autres mais elle a peur de prendre la parole.', 'Comment est ma sœur en réunion ?', 'timide','f','En réunion, ma sœur est ~.'],
  ['Les vendeuses expliquent plusieurs fois le prix sans se fâcher.', 'Comment sont les vendeuses avec les clients ?', 'patient','fp','Les vendeuses sont ~ avec les clients.'],
  ['Les cyclistes veulent partir avant le signal.', 'Comment sont les cyclistes sur la ligne de départ ?', 'impatient','mp','Au départ, les cyclistes sont ~.'],
]

function portrait([geste,question,base,accord,phrase]:Portrait):ExerciseCase {
  const fem=accord.startsWith('f')
  const plural=accord.endsWith('p')
  const radical=fem ? feminine[base] ?? base : base
  const answer=radical+(plural && !radical.endsWith('x')?'s':'')
  const marked=phrase.replace('~','['+answer+']')
  const variant=feminine[base] ?? base
  // Pour « timide » et « calme », tester aussi l’accord du verbe. Deux
  // variantes seulement existent pour ces adjectifs à forme unique.
  const forms=[base,variant,base.endsWith('x')?base:base+'s',variant+'s']
  const [wrong,other]=[...new Set(forms)].filter(form=>form!==answer)
  const reason=(fem?'Féminin':'Masculin')+(plural?' pluriel. ':' singulier. ')+
    (variant===base?'Même forme au masculin et au féminin. ':fem?'Au féminin, « '+base+' » devient « '+variant+' ». ':'')+
    (plural && radical.endsWith('x')?'Le x reste au pluriel.':plural?'On ajoute un s.':'On décrit une seule personne ou un seul groupe.')
  const change='Décrivez le caractère avec être et « '+base+' ».'
  if (!other) {
    const verb=plural?'sont':'est'
    return [geste+' '+question,marked.replace(verb+' [','['+verb+' '),verb+' '+wrong,(plural?'est':'sont')+' '+answer,
      geste,change,base,reason]
  }
  return [geste+' '+question,marked,wrong,other,geste,change,base,reason]
}

export const caractere=makeBank('caractere',
  'Avec être, l’adjectif s’accorde avec la personne ou le groupe décrit.',
  'Répondez avec être et un adjectif de caractère.',portraits.map(portrait),2)
