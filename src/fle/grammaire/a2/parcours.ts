import type { Etape } from '../a1/parcours'
import { debut } from './debut'
import { suite } from './suite'
import { fin } from './fin'
import type { BanquesA2, SerieA2 } from './types'

export const seriesA2:BanquesA2={...debut,...suite,...fin}

// Identifiants pérennes pour les fiches enregistrées, indépendants du
// numéro de la question et de l’ordre d’affichage dans le sous-thème.
const titres:Record<string,[string,Record<number,string>]> = {
  "a2-l01":["Taille et couleur autour du nom",{
    2001:"Les deux annonces",
    2002:"Les étiquettes de prix",
    2003:"La photo du lot",
    2004:"L’annonce de vente",
  }],
  "achatA2":["Accorder une couleur après le nom",{
    2011:"La vitrine ou le rayon ?",
    2012:"Les étiquettes détachées",
    2013:"La commande double",
    2014:"L’erreur à la caisse",
  }],
  "paiementA2":["Un petit montant et une carte bancaire",{
    2021:"Sur le reçu",
    2022:"À la caisse",
    2023:"La même valeur",
    2024:"Le terminal en panne",
  }],
  "livraisonA2":["La taille et l’état du colis",{
    2031:"À la réception",
    2032:"Les annotations",
    2033:"Le colis ouvert",
    2034:"Le relevé du livreur",
  }],
  "savA2":["Nouveau, nouvel ou nouvelle",{
    2041:"Trois demandes",
    2042:"Le diagnostic",
    2043:"Le bon d’échange",
    2044:"Neuf ou d’occasion ?",
    2045:"La demande au vendeur",
  }],
  "autoA2":["Venir de pour une action très récente",{
    2051:"Trois secondes plus tard",
    2052:"Au feu rouge",
    2053:"Les deux mouvements",
    2054:"Le lieu ou l’action ?",
    2055:"La rencontre",
  }],
  "a2-l02":["Le passé récent avec plusieurs voyageurs",{
    2061:"L’annonce du quai",
    2062:"Les messages reçus",
    2063:"Un message collectif",
    2064:"Le panneau actualisé",
  }],
  "locationAutoA2":["Venir de faire ou aller faire",{
    2071:"La frise de location",
    2072:"À dix heures",
    2073:"Les clés à rendre",
    2074:"De la prise au retour",
  }],
  "a2-l03":["Le futur proche pour annoncer ses démarches",{
    2081:"Le projet de visite",
    2082:"Le partage des tâches",
    2083:"Le dépôt du dossier",
    2084:"Les prochaines démarches",
  }],
  "visiteA2":["Poser une question au futur proche",{
    2091:"Le plan des travaux",
    2092:"Le bon type de question",
    2093:"La date manquante",
    2094:"La seconde visite",
  }],
  "demenagementA2":["Annuler un projet au futur proche",{
    2101:"L’inventaire",
    2102:"La panne",
    2103:"La place de pas",
    2104:"Les instructions à l’équipe",
  }],
  "a2-l04":["Le passé composé avec avoir et les verbes en -er",{
    2111:"La démarche terminée",
    2112:"La copie du reçu",
    2113:"Les déclarations",
    2114:"Au retour de la commune",
  }],
  "sejourA2":["Recevoir, faire, prendre et envoyer au passé composé",{
    2121:"Le courrier reçu",
    2122:"Les preuves",
    2123:"Le journal des démarches",
    2124:"Du côté du service",
  }],
  "banqueA2":["La négation au passé composé avec avoir",{
    2131:"Le relevé fictif",
    2132:"Le reçu d’annulation",
    2133:"L’ordre des mots",
    2134:"Le message au conseiller",
  }],
  "forfaitA2":["Raconter les étapes d’un changement de forfait",{
    2141:"Les confirmations",
    2142:"Le verbe du reçu",
    2143:"Le changement de forfait",
    2144:"La connexion rétablie",
  }],
  "reportageA2":["Raconter un déplacement avec être au singulier",{
    2151:"Le trajet",
    2152:"Avec le photographe",
    2153:"Le départ du reportage",
    2154:"À l’antenne",
  }],
  "a2-l05":["Accorder le participe passé avec être au pluriel",{
    2161:"L’avis de changement",
    2162:"Deux itinéraires",
    2163:"Une visiteuse de plus",
    2164:"La note du guide",
  }],
  "piqueNiqueA2":["L’invitation entre amis",{
    2171:"Qui invite qui ?",
    2172:"Le message incomplet",
    2173:"Le panier de Sami",
    2174:"Deux destinataires",
    2175:"Une sortie à proposer",
  }],
  "a2-l06":["La demande polie avec vous",{
    2181:"La précision manquante",
    2182:"Du voisin au comité",
    2183:"Une demande à relire",
    2184:"La confirmation",
  }],
  "salsaA2":["Le pronom y pour un lieu au présent",{
    2191:"Le lieu caché",
    2192:"Les pas de danse",
    2193:"La répétition",
    2194:"Le cours d’essai",
  }],
  "a2-l07":["La place de y au passé et dans un projet",{
    2201:"Hier ou demain ?",
    2202:"La bibliothèque",
    2203:"La sortie prévue",
    2204:"Le compte rendu",
  }],
  "preparatifsA2":["Le futur simple et le futur proche",{
    2211:"Les responsables",
    2212:"Le planning",
    2213:"Le programme imprimé",
    2214:"Le message vocal",
  }],
  "a2-l08":["Être, avoir et faire au futur simple",{
    2221:"Deux devis",
    2222:"Le contrat de location",
    2223:"Le changement d’équipe",
    2224:"La salle retenue",
  }],
  "venteLivresA2":["Identifier un livre avec qui ou que",{
    2231:"Le livre mystère",
    2232:"Le rôle du livre",
    2233:"Une annonce plus courte",
    2234:"La devinette du stand",
  }],
  "a2-l09":["Qui, que et qu’ devant une voyelle",{
    2241:"La permanence",
    2242:"Une voyelle arrive",
    2243:"Les notes du bénévole",
    2244:"Le relais",
  }],
  "collecteA2":["Se renseigner au passé composé et décrire un échange",{
    2251:"Le carnet de collecte",
    2252:"Le bilan des dons",
    2253:"Le porte-parole",
    2254:"Un prêt ou deux ?",
    2255:"L’échange",
  }],
  "a2-l10":["Raconter une démarche avec se renseigner sur",{
    2261:"Le motif de l’appel",
    2262:"Le formulaire",
    2263:"Le don commun",
    2264:"Le message de confirmation",
  }],
  "menuVegetarienA2":["Les durées et les repères du service",{
    2271:"Le début du service",
    2272:"La commande",
    2273:"La cuisson terminée",
    2274:"Le carnet du chef",
    2275:"Le client attend",
  }],
  "a2-l11":["Le temps écoulé et le temps restant",{
    2281:"Le ticket d’arrivée",
    2282:"Le repas se fait attendre",
    2283:"Un collègue à prévenir",
    2284:"Le repas terminé",
  }],
  "poterieA2":["Les pronoms le, la, les et l’ en poterie",{
    2291:"L’outil désigné",
    2292:"La table de travail",
    2293:"Le même objet",
    2294:"La démonstration",
  }],
  "a2-l12":["Le pronom devant l’infinitif en peinture",{
    2301:"Les outils à ranger",
    2302:"Maintenant ou plus tard ?",
    2303:"La toile à exposer",
    2304:"Les rappels de fermeture",
  }],
  "saladeA2":["Lui ou leur pour la personne qui reçoit",{
    2311:"La table des invités",
    2312:"Une ou deux personnes ?",
    2313:"La demande du cuisinier",
    2314:"Les deux équipes",
  }],
  "a2-l13":["Proposer et écrire à quelqu’un",{
    2321:"Les préférences",
    2322:"Changement de destinataire",
    2323:"L’invitation à relire",
    2324:"Une idée de sortie",
  }],
  "sentierA2":["Une condition au présent et un projet au futur",{
    2331:"La bifurcation",
    2332:"Les horaires du bateau",
    2333:"Le plan mal recopié",
    2334:"L’itinéraire du groupe",
  }],
  "a2-l14":["S’il pleut et s’il ne pleut pas",{
    2341:"Le bulletin des vacances",
    2342:"La contraction",
    2343:"La sortie maintenue",
    2344:"Le projet en premier",
    2345:"Un plan de repli",
  }],
  "gardeA2":["Les consignes du cabinet avec il faut que vous",{
    2351:"L’appel du cabinet",
    2352:"L’heure d’arrivée",
    2353:"La carte à prendre",
    2354:"Le rappel de rendez-vous",
  }],
  "a2-l15":["Reprendre une consigne avec il faut que je",{
    2361:"Qui parle ?",
    2362:"Le bon rendez-vous",
    2363:"Le changement de rôle",
    2364:"Un message à un proche",
  }],
  "parcoursSanteA2":["L’imparfait de l’habitude et de l’action en cours",{
    2371:"Le carnet du coureur",
    2372:"Le radical de courir",
    2373:"Un ancien rituel",
    2374:"L’incident",
  }],
  "a2-l16":["L’entraînement avant et maintenant",{
    2381:"Deux saisons",
    2382:"Le lieu a changé",
    2383:"Le récit du coach",
    2384:"La nouvelle affiche",
  }],
  "coursesA2":["La conséquence avec « donc » et le but avec « pour »",{
    2391:"Les courses incomplètes",
    2392:"La décision",
    2393:"Le but du déplacement",
    2394:"Le retour au magasin",
  }],
  "a2-l17":["Relier le constat, la décision et le but",{
    2401:"La carte incomplète",
    2402:"Le choix du verbe",
    2403:"Les deux liens",
    2404:"La demande du client",
  }],
  "loyersA2":["Comparer les loyers, les quantités et le chauffage",{
    2411:"Le prix mensuel",
    2412:"Le sens inverse",
    2413:"Les logements",
    2414:"La même surface",
    2415:"Le rapport technique",
    2416:"Le logement retenu",
  }],
  "a2-l18":["Comparer des trajets avec plus, moins et aussi",{
    2421:"Les durées comparées",
    2422:"La comparaison inversée",
    2423:"Le changement d’horaire",
    2424:"Le voyageur pressé",
  }],
  "pauseA2":["Apprendre à et essayer de devant un infinitif",{
    2431:"Le geste de pause",
    2432:"La voix du personnage",
    2433:"Le verbe change",
    2434:"Avant de répondre",
  }],
  "a2-l19":["Exprimer un besoin et demander un changement",{
    2441:"Le plan des salles",
    2442:"Besoin ou demande ?",
    2443:"Changer de place",
    2444:"Le message au responsable",
  }],
  "orientationA2":["En pour une quantité, y pour un lieu, le pour un objet",{
    2451:"Les qualifications",
    2452:"La référence des pronoms",
    2453:"Les répétitions",
    2454:"L’entretien de reconversion",
  }],
  "a2-l20":["Le pronom en avec une quantité et un projet",{
    2461:"Le calendrier des cours",
    2462:"Une seule séance",
    2463:"Le projet du soir",
    2464:"L’inscription",
  }],
  "boulangerieA2":["Ne… pas, ne… plus ou ne… jamais en stage",{
    2471:"Le relevé de stage",
    2472:"Une tâche arrêtée",
    2473:"Le carnet à relire",
    2474:"Une première expérience",
  }],
  "a2-l21":["La négation en entretien d’embauche",{
    2481:"Le profil à lire",
    2482:"Le premier entretien",
    2483:"Une conclusion trop rapide",
    2484:"Le candidat répond",
  }],
  "candidatureA2":["La cause avec parce que ou à cause de",{
    2491:"L’avis d’échec",
    2492:"La cause oubliée",
    2493:"Du verbe au nom",
    2494:"Le second envoi",
  }],
  "a2-l22":["Expliquer sa motivation ou un obstacle",{
    2501:"La raison du message",
    2502:"Le hall d’entrée",
    2503:"Le retard",
    2504:"La candidature",
  }],
  "creationA2":["Les étapes d’une création et après avoir",{
    2511:"Les photos de l’atelier",
    2512:"Les légendes",
    2513:"Une seule personne",
    2514:"Le récit de fabrication",
    2515:"La création présentée",
  }],
  "a2-l23":["Ordonner les vérifications de la fiche de paie",{
    2521:"Le premier contrôle",
    2522:"La procédure",
    2523:"L’étape oubliée",
    2524:"Un collègue débute",
  }],
  "depotA2":["Une limite avec mais et un contraste avec en revanche",{
    2531:"Les accès du badge",
    2532:"Une restriction",
    2533:"Deux droits différents",
    2534:"La nouvelle collègue",
  }],
  "a2-l24":["Refuser un horaire et proposer une autre possibilité",{
    2541:"Les deux agendas",
    2542:"La solution de rechange",
    2543:"Le message en deux phrases",
    2544:"L’échange confirmé",
  }],
}

function quantite(serie:SerieA2) {
  if(serie.quantite) return serie.quantite
  if(serie.ouvert || ['courriel','production'].includes(serie.format)) return 1
  return serie.cas.some(c=>c.image || c.photos || c.lignes || c.paires || c.clock || c.cartes ||
    (c.support?.length ?? 0)>70 || c.reponse.length>60) ? 2 : 3
}

export const parcoursA2:Record<string,Record<number,Etape>>={}
for(const [unit,[notion,modeles]] of Object.entries(titres)) {
  const parcours:Record<number,Etape>={}
  for(const [code,titre] of Object.entries(modeles)) {
    const id=Number(code)
    const serie=seriesA2[id]
    const critere=serie.ouvert ? notion+'. Accepter les formulations équivalentes.' : notion
    parcours[id]=[titre,serie.consigne,quantite(serie),serie.cas.length,critere]
  }
  parcoursA2[unit]=parcours
}
