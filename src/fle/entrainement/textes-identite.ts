import { createRng, shuffle } from '@/math/rng'
import type { Card } from './lexique'

// Les autres champs restent lisibles et donnent du contexte aux huit blancs.
// Les accords sont écrits dans le récit, jamais obtenus en ajoutant un « s ».
const stories = [
  ['Ma première inscription','Je viens au secrétariat pour le cours de français.',
    'Je présente ma {carte d’identité}. La secrétaire lit mon {prénom}, Sarah. Elle écrit mon {nom de famille}, Ali, en majuscules. Je donne mon {âge}, 24 ans. Je viens d’Italie. C’est mon {pays d’origine}. Ma {nationalité} est italienne. Sion est mon {domicile}. Je suis couturière. C’est ma {profession}. Pour recevoir les horaires, je laisse mon {courriel}.',
    'Le cours commence lundi.'],
  ['Un sac oublié','À la gare, je cherche mon sac bleu.',
    'Dans la poche, il y a ma {carte d’identité} et mon {permis de séjour}. Sur une étiquette, on lit mon {prénom}, Mila, et mon {nom de famille}, Novak. Je donne mon {numéro de téléphone} pour recevoir un appel. Pour une réponse par écrit, je laisse aussi mon {courriel}. Je précise mon {âge}, 31 ans. Je demande un envoi à Martigny, mon {domicile}.',
    'Une heure plus tard, mon téléphone sonne. Le sac est retrouvé !'],
  ['Deux élèves ont le même prénom','Dans notre classe, il y a deux Daniel.',
    'Leur {prénom} est le même. Leurs {noms de famille} sont différents. Nous vérifions les deux {cartes d’identité}. Les deux élèves ont le même {âge}, 20 ans. Ils ont aussi le même {pays d’origine}, la Suisse. Leur {domicile} se trouve à Lausanne. Pour les joindre, la secrétaire note deux {numéros de téléphone} et deux {courriels}.',
    'Maintenant, chaque Daniel reçoit le bon message.'],
  ['Une place de stage','Je téléphone à un garage pour demander un stage.',
    'Je dis mon {prénom}, Olena. J’épelle mon {nom de famille}, Bondar. Le patron demande mon {âge}. J’ai 22 ans. Il veut connaître ma {profession}. Je suis mécanicienne. Je donne mon {domicile}, Sierre. Je répète mon {numéro de téléphone} chiffre par chiffre. Le patron note mon {courriel} pour envoyer le contrat. Je dois apporter mon {permis de séjour}.',
    'Nous fixons une date de début.'],
  ['La carte de bibliothèque','Je veux emprunter un livre.',
    'Je montre ma {carte d’identité}. Le bibliothécaire copie mon {nom de famille} en haut de la fiche. À côté, il ajoute mon {prénom}. Mon {âge} donne droit au tarif jeune. Mon {domicile} se trouve près de la bibliothèque. Je donne mon {courriel} pour les rappels et mon {numéro de téléphone} pour les réservations. Je choisis un livre en espagnol, la {langue parlée} à la maison.',
    'Je peux garder ce livre trois semaines.'],
  ['Bienvenue dans l’équipe','Notre équipe de football accueille deux joueurs.',
    'Le coach regarde les {cartes d’identité}. Il copie les {prénoms} sur les maillots et les {noms de famille} sur la liste. Il vérifie leur {âge} pour choisir le bon groupe. Les deux joueurs ont la même {nationalité}, portugaise. Leur {domicile} se trouve à Vevey. Le coach prend leurs {numéros de téléphone}. Il note aussi leurs {courriels} pour les convocations.',
    'Le premier entraînement a lieu mardi.'],
  ['Un déménagement','Je change de commune et je passe au guichet.',
    'Je donne mon {permis de séjour}. L’employée compare la photo avec celle de ma {carte d’identité}. Mon {nom de famille} et mon {prénom} sont corrects. Mon nouveau {domicile} se trouve à Bulle. Je garde le même {numéro de téléphone}. Je corrige une lettre dans mon {courriel}. Ma {profession} change aussi. Maintenant, je suis cuisinier.',
    'Je signe la feuille et je repars avec une copie.'],
  ['Le portrait de ma voisine','Nous préparons le journal du quartier.',
    'Ma voisine accepte de donner son {prénom}, Amina. Elle préfère garder son {nom de famille} pour elle. Elle indique son {âge}, 45 ans. Son {pays d’origine} est le Maroc. Elle a aussi la {nationalité} suisse. La {langue parlée} avec ses enfants est le français. Elle aime Fribourg, son {domicile}. Sa {profession} est photographe.',
    'Elle prend une photo de la rue pour notre article.'],
  ['Une erreur sur mon badge','À l’entrée de l’usine, je reçois mon badge.',
    'Mon {prénom} est écrit avec un i au lieu d’un y. Mon {nom de famille} est juste. Je montre ma {carte d’identité} au responsable. Il voit aussi une erreur dans ma {profession}. Je suis technicienne. Mon {domicile} se trouve à Nyon. Il vérifie le numéro de mon {permis de séjour}. Il garde mon {numéro de téléphone} pour me prévenir. Il envoie une copie à mon {courriel}.',
    'Demain, le nouveau badge sera prêt.'],
  ['Un séjour à l’hôtel','Nous arrivons à l’hôtel avec nos enfants.',
    'À la réception, nous présentons nos {cartes d’identité}. Le père inscrit les {prénoms} des enfants. Je note les {noms de famille} des adultes. Il faut préciser l’{âge} de chaque enfant. Notre {pays d’origine} est le Canada. Notre {nationalité} est canadienne. Je laisse un {numéro de téléphone} pour les urgences et un {courriel} pour la facture.',
    'Nous recevons les clés des deux chambres.'],
  ['Chez le dentiste','Je viens pour la première fois au cabinet.',
    'Sur la fiche, je lis une question sur mon {âge}. J’ai 36 ans. J’écris mon {prénom}, Ana, puis mon {nom de famille}, Sousa. Je montre ma {carte d’identité}. La secrétaire note le portugais comme {langue parlée}. J’indique Genève comme {domicile}. Je préfère recevoir un rappel sur mon {numéro de téléphone}. La facture arrive à mon {courriel}.',
    'La secrétaire me montre la salle d’attente.'],
  ['Une rencontre entre classes','Nous préparons un échange avec une classe de Neuchâtel.',
    'Sur mon affiche, je mets mon {prénom}, Lucas, sans mon {nom de famille}. Je dessine le drapeau de mon {pays d’origine}, le Brésil. J’écris ma {nationalité} en français. J’ajoute mon {âge}, 19 ans. Je colle une photo de mon {domicile}. Je présente le portugais, la {langue parlée} en famille. Je dessine ma future {profession}, infirmier.',
    'Je montre mon affiche à mon correspondant.'],
  ['Le concours de cuisine','J’inscris ma sœur au concours du quartier.',
    'Son {prénom} est Giulia. Nous avons le même {nom de famille}. Elle me prête sa {carte d’identité} pour vérifier les lettres. Je donne son {âge}, 29 ans. Elle prépare un plat de son {pays d’origine}, l’Italie. Sa {profession} est pâtissière. Le jury demande son {numéro de téléphone} et son {courriel} pour envoyer les résultats.',
    'Le concours aura lieu dimanche.'],
  ['Un abonnement de train','Je commande un abonnement au guichet.',
    'Le vendeur demande ma {carte d’identité}. Il vérifie mon {âge} pour le prix. Je confirme mon {prénom} et j’épelle mon {nom de famille}. Mon trajet commence à Montreux, mon {domicile}. Mon {permis de séjour} est encore valable. Je donne mon {numéro de téléphone} pour recevoir un code et mon {courriel} pour le reçu.',
    'Je paie et je monte dans le train.'],
  ['Au bureau des traductions','J’apporte un document en ukrainien.',
    'Le traducteur regarde mon {permis de séjour} puis ma {carte d’identité}. Il recopie mon {prénom}, Iryna. Il vérifie chaque lettre de mon {nom de famille}. Mon {pays d’origine} est l’Ukraine. La {langue parlée} chez moi est l’ukrainien. Je donne mon {numéro de téléphone} pour les questions. Je laisse aussi mon {courriel} pour recevoir la traduction.',
    'Le document sera prêt vendredi.'],
  ['La photo de classe','Notre professeur prépare une page pour chaque élève.',
    'Sous les photos, il met nos {prénoms}. Il garde les {noms de famille} sur une liste. Chacun écrit son {âge}. Une carte montre les {pays d’origine} des élèves. Les drapeaux représentent plusieurs {nationalités}. Nous écrivons les {langues parlées} dans nos familles. Nous présentons nos {professions}. Nous situons nos {domiciles} sur une autre carte.',
    'Nous affichons le résultat près de la porte.'],
  ['Un nouveau téléphone','Mon ancien téléphone ne fonctionne plus.',
    'Au magasin, je présente ma {carte d’identité}. La vendeuse cherche mon {nom de famille} dans la liste. Elle confirme mon {prénom} et mon {âge}. J’ai déménagé. Elle change mon {domicile} sur le contrat. Je montre mon {permis de séjour}. Je veux garder mon ancien {numéro de téléphone}. Je donne mon {courriel} pour la confirmation.',
    'Je téléphone à un ami pour essayer le nouvel appareil.'],
  ['Des bénévoles au festival','Deux personnes proposent leur aide.',
    'Je leur demande leurs {prénoms} pour les badges. Leurs {noms de famille} restent dans le dossier. Je regarde leurs {cartes d’identité}. Leur {âge} permet de travailler le soir. Je note les {langues parlées} pour accueillir les visiteurs. Leurs {professions} nous aident à choisir les tâches. Nous échangeons nos {numéros de téléphone} et nos {courriels}.',
    'Les deux personnes rejoignent le groupe d’accueil.'],
  ['Mon dossier de location','Je visite un appartement à louer.',
    'La régie veut une copie de ma {carte d’identité} et de mon {permis de séjour}. Je remplis une fiche avec mon {prénom} et mon {nom de famille}. Mon {âge} est de 32 ans. Ma {profession} est électricien. Je note mon {domicile} actuel. Je laisse mon {numéro de téléphone} pour la réponse et mon {courriel} pour le contrat.',
    'Je dépose le dossier complet avant midi.'],
  ['La lettre à mon correspondant','Je prépare une lettre pour un nouveau camarade.',
    'Je commence avec mon {prénom}, Kenji. Je signe avec mon {nom de famille}, Mori. Je donne mon {âge}, 23 ans. Je parle de mon {pays d’origine}, le Japon. Ma {nationalité} est japonaise. La {langue parlée} avec mes parents est le japonais. Mon {domicile} se trouve maintenant à Lausanne. Je termine par ma {profession}, jardinier. Je laisse mon {courriel} pour recevoir une réponse.',
    'Je joins une photo du lac à ma lettre.'],
] as const

export function identityStories(cards:Card[],variant:number,seed:number,quantity=8) {
  return storyWithGaps(stories[variant],cards,seed,quantity)
}

export function storyWithGaps([title,opening,body,ending]:readonly string[],cards:Card[],seed:number,quantity:number) {
  const slots = [...body.matchAll(/\{([^}]+)\}/g)].map(m=>{
    const card = cards.find(c=>c.bare===m[1] || c.plural==='les '+m[1])
    return {card,answer:m[1],start:m.index!,end:m.index!+m[0].length}
  })
  if (slots.some(s=>!s.card)) return
  const active = new Set(shuffle(createRng(seed),slots).slice(0,quantity))
  let cursor = 0
  const clean = (s:string)=>s.replace(/[{}]/g,'')
  const lines = slots.filter(slot=>active.has(slot)).map(slot=>{
    const phrase = clean(body.slice(cursor,slot.start))+'~'
    cursor = slot.end
    return {card:slot.card!,answer:slot.answer,phrase}
  })
  lines[lines.length-1].phrase += clean(body.slice(cursor))
  for (let i=1;i<lines.length;i++) {
    const punctuation = lines[i].phrase.match(/^[.,!?]/)?.[0]
    if (punctuation) {
      lines[i-1].phrase += punctuation
      lines[i].phrase = lines[i].phrase.slice(1).trimStart()
    } else lines[i].phrase = lines[i].phrase.trimStart()
  }
  return {title,opening,transition:'',ending,lines}
}
