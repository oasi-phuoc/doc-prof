import { formats, questionsOf, readingBank } from '../lectures/bank'
import { visual } from '../lectures/visual'
import alternatives from './alternatives.json'
import { scenarios } from '../scenarios/scenes'
import { contextes } from '../scenarios/contextes'
import { suites } from '../scenarios/ecoutes'
import { objectQuestion, question, type Pool } from './questions'

// Les trois détails sont présents dès le texte court. L’inférence sur la suite
// est réservée au niveau renforcé. Chaque ligne commence par la bonne réponse.
const identity = [
  ['Quel âge a Lina ?|26 ans|16 ans|36 ans','Quand a lieu le cours ?|Le matin|À midi|Le soir','Quel objet porte le nom de Lina ?|Le badge|Le passeport|La carte d’identité'],
  ['Quel âge a Élodie ?|21 ans|24 ans|19 ans','Où les deux personnes veulent-elles aller ?|Au café des langues|Au musée|À la gare','Que veulent-elles faire ensemble ?|Se présenter|Déjeuner|Travailler'],
  ['Quel âge a Tom Beck ?|32 ans|25 ans|23 ans','Combien de Tom y a-t-il au club ?|Deux|Trois|Quatre','Quel âge a le nouveau joueur ?|25 ans|32 ans|20 ans'],
  ['Qui écrit la note ?|Maksym|Thomas|Lucie','Où faut-il laisser le message ?|Sur le répondeur|À la poste|Sur la porte','Quel numéro faut-il appeler ?|01 39 10 22 50|01 93 10 22 50|01 39 10 20 52'],
  ['Est-ce un renouvellement ?|Non, une première demande|Oui, la carte est perdue|Oui, la carte est périmée','Quelle ville faut-il indiquer ?|La ville où on habite|La ville de naissance|La ville du dernier voyage','Que faut-il donner avec le nom ?|Le prénom|La profession|L’âge'],
  ['Quel est le nom de Jo ?|Novak|Nova|Novik','Que devient le premier message ?|Il n’arrive pas|Il est imprimé|Il arrive deux fois','Où Jo a-t-il écrit son adresse ?|Sur un formulaire|Sur un billet|Sur un colis'],
  ['Quel nom figure sur la carte ?|Rossi|Russo|Rosa','Par quelle lettre commence le prénom ?|M|N|R','Dans quelle rubrique est publiée la note ?|Objets trouvés|Offres d’emploi|Petites ventes'],
  ['Quel est le nom de famille de Mei ?|Chen|Chin|Chan','Où habite Mei ?|Martigny|Genève|Berne','Qui présente Mei ?|Le journal de l’école|La radio|La mairie'],
  ['Quel est son prénom ?|Danylo|Damien|Danilo','Quelle langue parle-t-il déjà ?|L’ukrainien|Le polonais|Le portugais','Quel type de texte lisez-vous ?|Une petite annonce|Une facture|Un menu'],
  ['Qui écrit à Amal ?|La commune|Une école|La banque','Quel document faut-il renouveler ?|Le permis de séjour|Le passeport|La carte bancaire','Comment doit être la photo ?|Récente|Ancienne|Prise en groupe'],
  ['Quel nom est déjà sur le billet ?|Lopez|Ruiz|Lopez Ruiz','Où voit-on les deux noms ?|Sur le passeport|Sur le billet|Sur la valise','Combien de noms faut-il sur le billet ?|Deux|Un|Trois'],
  ['Quel est le nom de famille d’Idris ?|Bah|Bao|Bas','Quand commence son apprentissage ?|Aujourd’hui|Demain|Dans une semaine','Quel moyen de transport est cité dans le nom de l’atelier ?|Le vélo|La voiture|Le train'],
  ['À qui Yara écrit-elle ?|À ses amis|À la banque|À son médecin','Quel est le nouveau numéro ?|077 000 00 02|077 000 00 20|077 000 02 00','Que faire de l’ancien numéro ?|Le supprimer|Le garder|Le transmettre'],
  ['Quel est l’âge maximum ?|25 ans|26 ans|24 ans','Quel âge a Aïcha ?|17 ans|18 ans|19 ans','Quelle activité concerne le concours ?|Le dessin|La danse|Le chant'],
  ['Où habitait Léa ?|Lausanne|Fribourg|Sion','Quel est son nom de famille ?|Martin|Marin|Marti','Qu’est-ce qui a changé ?|Son adresse|Son nom|Sa nationalité'],
  ['Quel est le nom de famille d’Anne ?|Morel|Pinto|Keller','Combien de casiers sont libres ?|Trois|Deux|Quatre','Quel casier est pour Anne ?|Le 10|Le 9|Le 8'],
  ['Quel est le nom de famille de Noah ?|Roy|Rey|Ray','Quel âge a Noah ?|22 ans|20 ans|32 ans','Quelles langues parle-t-il ?|Anglais et français|Anglais et italien|Français et allemand'],
  ['Pourquoi faut-il montrer sa carte ?|Pour voter|Pour manger|Pour voyager','Que vérifie le responsable ?|Le nom et le prénom|La date de naissance|Le numéro de téléphone','Comment se passe le vote ?|Il est secret|Il se fait à main levée|Il est public'],
  ['Pour qui est le paquet ?|Yuna|Min|Le livreur','Qui apporte le paquet ?|Le livreur|La voisine|La concierge','Qui habite au rez-de-chaussée ?|Min|Yuna|Le livreur'],
  ['Quel est le nom de famille de Nadia ?|Bensaïd|Benali|Bensa','Quel type de carte prépare-t-elle ?|Une carte de visite|Une carte postale|Une carte bancaire','Quelle adresse faut-il imprimer ?|studio@example.org|photo@example.org|studio@example.com'],
]

const shared:Record<string,string[]> = {
  'Un objet retrouvé':['Où a-t-on trouvé l’objet ?|@lieu','Que faut-il préciser ?|Le jour de la perte|Le prix de l’objet|La couleur du sac','Où demander Idris ?|À la réception|Au parking|Au restaurant'],
  'Un changement de programme':['Qui écrit le SMS ?|Noé|Léo|Zoé','Quel est le problème ?|@incident','Où ne faut-il pas attendre ?|Devant la porte|Près de la gare|Dans le hall'],
  'La permanence du quartier':['Qui reçoit les visiteurs ?|Une bénévole|Un médecin|Une policière','À partir de quelle heure faut-il être inscrit ?|14 h|9 h|11 h','Que faut-il faire pour venir à 15 h ?|S’inscrire|Acheter un billet|Attendre le soir'],
  'Une petite annonce':['Quel est le prix ?|C’est gratuit|10 francs|20 francs','Quel est l’état de l’objet ?|Bon|Cassé|Abîmé','Qui donne l’objet ?|Samira|Leïla|Anna'],
  'Un message à traduire':['Qui écrit ?|Mila|Nina|Sara','Quel problème rencontre cette personne ?|@incident','Que veut-elle faire avec son voisin ?|Téléphoner|Écrire une lettre|Prendre le train'],
  'Un rendez-vous à deux':['Quel jour est prévu ?|Vendredi|Mercredi|Samedi','À quelle heure faut-il venir ?|9 h|10 h|11 h','Quel est le but du rendez-vous ?|@projet'],
  'Le cahier de liaison':['Qui écrit en premier ?|Zoé|Léo|Ana','Quel jour arrive la réponse ?|Mardi|Lundi|Jeudi','Que propose aussi Léo ?|Venir avec Zoé|Attendre une semaine|Envoyer une lettre'],
  'Une visite de groupe':['Qui montre l’objet ?|Le guide|Un enfant|Le chauffeur','Que prépare chaque personne ?|Une question|Un dessin|Une chanson','Quel est le thème de la visite ?|@titre'],
  'Un échange de services':['Qui propose cet échange ?|Rui|Ana|Joe','Quelle langue propose cette personne ?|Le français|L’italien|L’allemand','Combien de temps dure la conversation ?|Une heure|Deux heures|Dix minutes'],
  'Une erreur sur le site':['De quelle couleur est le bouton ?|Vert|Rouge|Bleu','Que reçoit-on ensuite ?|Un message|Un colis|Une facture','À quoi sert ce message ?|À confirmer la demande|À changer le mot de passe|À annuler la demande'],
  'Un conseil sur le forum':['Qui pose la question ?|Bilal|Ana|Jean','Que préfère Jean ?|@solution','Combien de personnes donnent un conseil ?|Deux|Trois|Quatre'],
  'Une question pour le journal':['Quel est le sujet de l’article ?|@titre','Dans quel quartier le journal paraît-il ?|Ce n’est pas précisé|Au centre-ville|Au bord du lac','Quelle partie du récit est donnée ?|Le début|La conclusion|Le récit complet'],
  'Le panneau des ateliers':['À quelle heure peut-on essayer ?|16 h|10 h|17 h','Combien d’inscriptions sont possibles par personne ?|Une|Deux|Trois','Quel est le thème ?|@titre'],
  'Une boîte à idées':['Qui cherche une idée ?|Le centre|Le musée|La poste','Que veut améliorer le centre ?|L’information des visiteurs|Le prix des repas|Les horaires des bus','Quelle aide la personne cherche-t-elle ?|Une personne pour la guider|Un prêt bancaire|Un emploi au centre'],
  'Une réclamation':['Qui écrit ?|Carlos|Pablo|Jean','Quand cette personne est-elle passée ?|Hier|Ce matin|Avant-hier','Quel était le but de la visite ?|@projet'],
  'La boîte à questions':['Quand trouve-t-on la question ?|À la fin de la rencontre|Avant le début|Pendant la pause','Combien de questions restent dans la boîte ?|Une|Deux|Trois','À quoi se rapporte la question ?|À un échange|À une facture|À un trajet en bus'],
  'La relève':['À qui s’adresse la note ?|Au groupe de l’après-midi|Au groupe du soir|Au groupe du matin','Quel était le but du groupe ?|@projet','Dans quel ordre la note présente-t-elle les faits ?|Le problème puis la solution|La solution puis le problème|Seulement le problème'],
  'Un enregistrement pour la classe':['Qui prépare l’épisode ?|La classe|La commune|Un magasin','Que prépare le groupe ?|Un podcast|Un film|Une affiche','Quelle partie est prête ?|Le premier extrait|Le dernier extrait|Tous les épisodes'],
  'Un bilan de fin de semaine':['Qui tient le carnet ?|Léna|Lina|Zoé','Comment était le premier essai ?|Difficile|Facile|Rapide','Quelle idée a-t-elle trouvée ?|@solution'],
}
const follow = [
  ['Que vient-il de se passer ?|@fait','Quel mot sert à saluer ?|Salut|Bonsoir|Bienvenue','Que demande la personne ?|De l’aide|Un prix|Un billet'],
  ['À quelle heure était le rendez-vous au départ ?|10 h|9 h|14 h','Que s’est-il passé ?|@fait','Que faut-il faire ?|@action'],
  ['Pour quel jour faut-il préparer les questions ?|Vendredi|Mercredi|Samedi','Qui prépare les questions ?|Le groupe B|Le groupe A|Les deux groupes','Que signale la note ?|@fait'],
  ['À quelle heure faut-il venir ?|9 h|8 h|10 h','Que va faire Lina ?|@action','Quel fait annonce-t-elle ?|@fait'],
  ['Que montre la photo ?|@fait','Où doit se trouver la légende ?|Sous la photo|Au dos du livre|Sur une porte','De quel document parle la classe ?|Une photo|Une lettre|Un plan'],
  ['Quel geste faut-il faire ?|@action','Que décrit la première consigne ?|@fait','Qui fait le geste devant vous ?|Votre partenaire|Toute la classe|Personne'],
  ['À quel moment sommes-nous ?|En fin de séance|Au début|À la pause du matin','Que faut-il penser à faire ?|@action','Quelle partie du corps est nommée ?|Le pied|Le bras|La tête'],
]
const contextKeys = ['@lieu','@projet','@objet','@incident','@solution']
const objects=Object.values(contextes).map(entry=>entry[2])
export function scenePool(unit:string,index:number,advanced:boolean):Pool {
  const lecture = readingBank(unit)?.[index]
  if (lecture) {
    const questions = questionsOf(lecture, advanced).map(([prompt,model,...choices],i) => {
      const q = question([prompt,...choices],lecture[advanced ? 2 : 1],formats[i%formats.length])
      const images = q.choices.map(c=>({...c,image:visual(c.text) ?? c.image}))
      return {...q,answer:model.replace('~',choices[0]),images}
    })
    return {key:[unit,'lecture',index,advanced].join('/'),questions,defaults:advanced?[0,1,2,5,6]:undefined}
  }
  const [title,text,more,q1,q2,q3]=scenarios(unit)[index]
  const key=unit as keyof typeof contextes
  const pair=suites[key]?.[index]
  const extras=unit==='identite'?identity[index]:pair?follow[index]:shared[title]
  const support=advanced?text+' '+more:text
  const context=contextes[key]
  const fields:Record<string,string>={'@titre':text.match(/« ([^»]+) »/)?.[1]??title,'@fait':pair?.[0],'@action':pair?.[1]}
  context?.forEach((v,i)=>{fields[contextKeys[i]]=v})
  const extra=extras.map(line=>line.split('|').map(s=>fields[s]??s))
  const rows=advanced?[q1,q2,q3,...extra]:[q1,q2,...extra]
  return {key:unit+'/'+index+'/'+Number(advanced),questions:rows.map(row=>{
    const wrong=alternatives[row[0] as keyof typeof alternatives]
    if (row.length===2 && wrong) return question([...row,...(wrong.length>2?wrong.filter(s=>!support.includes(s)):wrong).slice(0,2)],support)
    const normalized=(s:string)=>s.toLowerCase().replace(/\.$/,'')
    const element=pair?.findIndex(v=>normalized(v)===normalized(row[1]))
    if(element>=0 && row.length===2){
      const others=Object.values(suites).flatMap(p=>p[index]?[p[index][element]]:[])
        .filter(v=>normalized(v)!==normalized(row[1]) && !support.includes(v))
      const unique=Array.from(new Set(others))
      if(unique.length<2)unique.push(...(element===0?['La main se ferme.','La tête tourne.']:['fermer les yeux','lever le bras']))
      return question([...row,...unique.slice(0,2)],support)
    }
    const col=context?.findIndex(v=>v.toLowerCase().replace(/\.$/,'')===row[1].toLowerCase().replace(/\.$/,''))
    if(col>=0 && row.length===2){
      if(col===2) {
        const illustrated=objectQuestion(row,support,objects)
        if(illustrated)return illustrated
      }
      const others=Object.values(contextes).filter(x=>x!==context && !support.toLowerCase().includes(x[col].toLowerCase()))
      const offset=(index+unit.length)%others.length
      return question([...row,others[offset][col],others[(offset+1)%others.length][col]],support)
    }
    return question(row,support)
  })}
}
