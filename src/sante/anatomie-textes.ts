import type { AnatomyTopic } from './anatomie'
import { extraAnatomyReadings, originalReadingImages } from './anatomie-lectures'
import type { SanteImage } from './pratique-types'

/** Chaque accolade désigne le mot attendu. Le suffixe :p ou :s impose le nombre. */
const originalTexts: Record<AnatomyTopic, readonly string[]> = {
  visage: [
    'Salut, Katherine. Je te présente ma professeure. Elle a un {visage} rond, de grands {yeux} marron et un petit {nez}. Ses {cheveux} sont longs et bruns. Elle porte du rouge sur les {levres}. Quand elle sourit, on voit bien ses {dents}. Elle ne porte pas de boucles aux {oreilles}.',
    'Noé se regarde dans le miroir. Une mèche de {cheveux} tombe sur son {front}. Il ouvre les {yeux}, lève les {sourcils} et gonfle les {joues}. Puis il essuie son {menton}.',
    'Pour dessiner un portrait, je trace d’abord la {tete} et le {cou}. J’ajoute un {nez} au milieu du {visage}, puis les {oreilles} sur les côtés. Je dessine la {bouche} au-dessous du nez.',
    'Il fait froid dehors. Mila met une écharpe autour du {cou} et un bonnet sur les {cheveux}. Le bonnet couvre le {front} et les {oreilles}. Ses {joues} deviennent roses.',
    'Au café, Sara boit du chocolat. Une goutte reste sur sa {levres:s}. Elle passe la {langue} sur ses lèvres. Puis elle essuie sa {bouche} et son {menton} avec une serviette.',
    'Lina regarde la photo de sa grand-mère. Elle a les {cheveux} gris. On voit ses {sourcils} au-dessus des {yeux} et de fines rides sur son {front}. Elle sourit et montre ses {dents}.',
    'Au spectacle, Amir met du maquillage. Il colore ses {levres} en rouge et trace un trait sous un {oeil}. Il ajoute du rose sur ses {joues}. Sous ses {sourcils}, il recourbe doucement ses {cils}.',
    'Une odeur sort de la cuisine. Inès la sent avec son {nez}. Elle goûte la soupe avec sa {langue}. Elle ouvre la {bouche} et prend un morceau de pain entre ses {dents}.',
    'Pour prendre une photo, le photographe dit de tourner la {tete}. Ana relève le {menton} et dégage ses {cheveux}. Il lui demande d’ouvrir les {yeux} et de sourire. Ses {levres} s’écartent.',
    'En cours, je dessine un personnage surpris. Ses {sourcils} sont levés et ses {yeux} sont grands ouverts. Sa {bouche} forme un rond. Son {front} se plisse et ses {joues} rougissent.',
  ],
  corps: [
    'Samir est grand et sportif. Sa {tete} est ronde. Ses {epaule:p} sont larges. Il lève le {bras} droit et plie le {coude}. Ses {main:p} sont grandes. Son {ventre} est plat et son {dos} est droit. Ses {jambe:p} sont longues. Il plie le {genou} gauche et pose les {pied:p} au sol.',
    'Avant de courir, Moïra s’échauffe. Elle plie les {genou:p} et tend une {jambe}. Elle lève les {bras:p}, puis pose une {main} sur son {epaule}. Elle termine en bougeant ses {orteil:p}.',
    'Au cours de dessin, le modèle est debout. Je trace la {tete} en haut. Sous les {epaule:p}, je dessine les {bras:p}. Au bout de chaque bras, je dessine une {main} avec cinq {doigt:p}.',
    'Adam met son sac sur le {dos}. Il ajuste une bretelle sur chaque {epaule}. Avec un {doigt}, il pousse la fermeture. Il pose un {pied} sur la première marche et plie le {genou}.',
    'Jade est assise à table. Elle pose le {coude} sur la table, puis prend un crayon dans la {main}. Elle tient le crayon entre ses {doigt:p}. Ses {pied:p} reposent sur le sol.',
    'Après la piscine, Noé se sèche. Il commence par la {tete}, descend sur les {epaule:p} et les {bras:p}, puis essuie son {ventre} et son {dos}. Pour finir, il sèche chaque {pied}.',
    'Dans la salle de sport, Inès s’allonge sur le {dos}. Elle pose les {pied:p} au sol et plie les {genou:p}. Elle place les {main:p} sur le {ventre} et respire doucement.',
    'Hugo met une chaussure à son {pied} droit. Il fait bouger ses {orteil:p}. Il se relève, pose une {main} sur la chaise et avance une {jambe}. Son {genou} se plie pour monter la marche.',
    'Nina voit une amie. Elle lève un {bras} et agite la {main}. Son {coude} est plié et ses {doigt:p} sont ouverts. Elle a la {tete} légèrement tournée.',
    'Sur l’image, un enfant porte un chapeau sur la {tete}. Il a un sac sur le {dos}. Il pose les {main:p} sur le {ventre} et garde les {jambe:p} droites. On voit ses {pied:p} sous le pantalon.',
  ],
  organes: [
    'Quand je mange, les aliments arrivent dans l’{estomac}. Ils passent ensuite dans l’{intestin-grele}. Le {foie} produit de la bile. Le {gros-intestin} récupère une partie de l’eau.',
    'Le {cerveau} se trouve dans la tête. Dans la poitrine, le {coeur} bat. Les {poumons} se remplissent d’air quand j’inspire. Les {reins} filtrent le sang et produisent l’urine.',
    'Sur le schéma, je cherche d’abord le {cerveau} en haut. Le {coeur} est entre les {poumons}. En dessous, je montre l’{estomac}.',
    'Pendant la course, les muscles travaillent. Les {poumons} font entrer l’air et le {coeur} bat plus vite. Le {cerveau} coordonne les mouvements. Après l’effort, les {reins} continuent à filtrer le sang.',
    'Sur le dessin de la digestion, je colorie l’{estomac} en rose. Je dessine les boucles de l’{intestin-grele}. Je repasse le bord du {gros-intestin} et je repère le {foie} à droite du corps.',
    'Le médecin lit un schéma du ventre. Il repère les {reins} près du dos. Il montre le {foie} sous les côtes et l’{estomac} dans le haut du ventre. Plus bas, il indique le {gros-intestin}.',
    'Le {coeur} fait circuler le sang. Le sang reçoit de l’oxygène grâce aux {poumons}. Le {cerveau} a besoin d’oxygène pour fonctionner. Les {reins} le filtrent au fil de la journée.',
    'En cours de sciences, je nomme trois organes du ventre. L’{estomac} mélange les aliments. L’{intestin-grele} absorbe des nutriments. Le {foie} fabrique la bile. Le {gros-intestin} récupère encore de l’eau.',
    'Je prends une grande inspiration. Mes {poumons} se remplissent. J’écoute mon {coeur} battre. Mon {cerveau} traite les sons et permet de comprendre ce que j’entends.',
    'Dans l’ordre du trajet des aliments, je place l’{estomac} avant l’{intestin-grele}. Le {gros-intestin} vient ensuite. Le {foie} aide à la digestion en produisant de la bile.',
  ],
}

const readingsFor = (topic: AnatomyTopic): readonly (readonly [string, SanteImage])[] => [
  ...originalTexts[topic].map((text, index) => [text, originalReadingImages[topic][index]!] as const),
  ...extraAnatomyReadings[topic],
]
export const anatomyReadings = {
  corps: readingsFor('corps'), visage: readingsFor('visage'), organes: readingsFor('organes'),
}

export const painContractions = [
  ['J’ai mal', 'yeux'], ['Tu as mal', 'main'], ['Tu as mal', 'poignet'],
  ['Il a mal', 'tete'], ['J’ai mal', 'cou'], ['J’ai mal', 'jambe'],
  ['Elle a mal', 'coude'], ['Tu as mal', 'cheville'], ['Nous avons mal', 'oreilles'], ['Il a mal', 'epaule'],
  ['Vous avez mal', 'dos'], ['Elles ont mal', 'gorge'], ['Elle a mal', 'dents'], ['Nous avons mal', 'nez'],
  ['Il a mal', 'ventre'], ['Elles ont mal', 'pied:p'],
] as const

export const painPronouns = [
  ['Tu', 'ventre'], ['Il', 'dos'], ['Nous', 'pied:p'],
  ['Elle', 'oreilles:s'], ['Vous', 'jambe:p'], ['Elles', 'gorge'],
  ['Je', 'nez'], ['Ils', 'genou:p'], ['Elle', 'menton'], ['Nous', 'levres'],
] as const

export const painNumber = [
  ['Elle', 'jambe', 'Elles', 'jambe:p'], ['Nous', 'dents', 'Je', 'dents:s'],
  ['Tu', 'pied', 'Vous', 'pied:p'], ['Ils', 'oreilles', 'Il', 'oreilles:s'],
  ['Il', 'main', 'Ils', 'main:p'], ['Elles', 'genou:p', 'Elle', 'genou'],
  ['Il', 'coude', 'Ils', 'coude:p'], ['Vous', 'cheville:p', 'Tu', 'cheville'],
] as const

export const painSituations = [
  ['Tu as mangé trop vite.', 'Tu', 'ventre'],
  ['Il a beaucoup crié hier.', 'Il', 'gorge'],
  ['Elles ont couru un marathon.', 'Elles', 'jambe:p'],
  ['J’ai écouté de la musique trop forte.', 'Je', 'oreilles'],
  ['Elle a étudié longtemps et se tient la tête.', 'Elle', 'tete'],
  ['Nous avons mal atterri sur le pied en gymnastique.', 'Nous', 'cheville'],
  ['Il a soulevé une caisse lourde et se tient le dos.', 'Il', 'dos'],
  ['Elle est tombée et se tient le genou.', 'Elle', 'genou'],
] as const

export const painScenes = [
  { clip: 'tete', term: 'tete', alt: 'Une femme se tient les tempes.' },
  { clip: 'dos', term: 'dos', alt: 'Un homme pose la main en bas de son dos.' },
  { clip: 'dents', term: 'dents', alt: 'Une personne tient sa joue près de la mâchoire.' },
  { clip: 'genou', term: 'genou', alt: 'Une femme tient son genou.' },
  { clip: 'ventre', term: 'ventre', alt: 'Une personne tient son ventre avec ses deux mains.' },
  { clip: 'epaule', term: 'epaule', alt: 'Une femme tient son épaule.' },
  { clip: 'cheville', term: 'cheville', alt: 'Une personne assise tient sa cheville.' },
  { clip: 'oreilles', term: 'oreilles', alt: 'Un homme couvre ses oreilles avec ses mains.' },
] as const

export const painComprehension = [
  { id: 'dent', text: 'Aïe ! Ma dent me fait mal !', question: 'Où a-t-il mal ?', person: 'Il', places: ['dents:s', 'nez', 'tete'] },
  { id: 'dentiste', text: 'Paul sort de chez le dentiste. Il dit « Mes dents me font mal. »', question: 'Que dit Paul ?', person: 'Je', places: ['dents', 'genou', 'epaule'] },
  { id: 'marche', text: 'Marie dit « Mes jambes me font mal. Je ne peux pas marcher. »', question: 'Où Marie a-t-elle mal ?', person: 'Elle', places: ['jambe:p', 'dos', 'tete'] },
  { id: 'ecrire', text: 'Marc dit « J’ai très mal au bras. Je ne peux pas écrire. »', question: 'Où Marc a-t-il mal ?', person: 'Il', places: ['bras', 'pied:p', 'oreilles:s'] },
  { id: 'soleil', text: 'Sophie dit « J’ai pris un coup de soleil sur le visage. »', question: 'Où Sophie a-t-elle mal ?', person: 'Elle', places: ['visage', 'gorge', 'ventre'] },
  { id: 'manger', text: 'Oh non, mes dents me font mal quand je mange !', question: 'Où a-t-il mal ?', person: 'Il', places: ['dents', 'pied:p', 'main'] },
  { id: 'concert', text: 'Claire dit « J’ai crié trop fort au concert. Maintenant, ça me fait mal quand j’avale. »', question: 'Où Claire a-t-elle mal ?', person: 'Elle', places: ['gorge', 'coude', 'yeux'] },
  { id: 'pied', text: 'Luc dit « Je me suis cogné le pied contre la table. »', question: 'Où Luc a-t-il mal ?', person: 'Il', places: ['pied', 'ventre', 'main'] },
] as const

export const painVerb: Record<string, string> = {
  Je: 'J’ai', Tu: 'Tu as', Il: 'Il a', Elle: 'Elle a', Nous: 'Nous avons', Vous: 'Vous avez', Ils: 'Ils ont', Elles: 'Elles ont',
}
