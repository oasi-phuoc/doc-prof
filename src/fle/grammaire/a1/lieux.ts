// Le lieu est donné. On choisit entre nommer l’objet pointé et en signaler
// la présence. Les deux énoncés restent possibles devant le même dessin.
export type Objet = [dessin:string, nom:string, pluriel?:string]
export type Vue = { cible:Objet, repere:Objet, cote:'gauche'|'droite', nombre:number, lieu:string }
export const dessin = (o:Objet) => '/lib/images/grammaire/fle/parcours/a2-mot-'+o[0]+'.webp'

export const objets:Record<string,Objet> = {}
for(const l of `
banane|une banane|deux bananes
pomme|une pomme|deux pommes
poire|une poire|deux poires
ananas|un ananas
fraise|une fraise|trois fraises
cerise|une cerise|deux cerises
citron|un citron|deux citrons
tomate|une tomate|deux tomates
carotte|une carotte|deux carottes
courgette|une courgette
aubergine|une aubergine
salade|une salade
oignon|un oignon
tasse|une tasse|deux tasses
bol|un bol|deux bols
livre|un livre|deux livres
stylo|un stylo|trois stylos
crayon|un crayon|deux crayons
gomme|une gomme|deux gommes
calendrier|un calendrier
trousse|une trousse
cahier|un cahier|deux cahiers
enveloppe|une enveloppe|deux enveloppes
ordinateur|un ordinateur
telephone-fixe|un téléphone
sac-a-dos|un sac à dos
chaise|une chaise|deux chaises
banc|un banc
table|une table
lampe|une lampe
agrafeuse|une agrafeuse
colle|un flacon de colle
clavier|un clavier
ecran|un écran
souris-dordinateur|une souris
imprimante|une imprimante
chargeur|un chargeur
appareil-photo|un appareil photo
casque-audio|un casque audio
carnet|un carnet|deux carnets
calculatrice|une calculatrice
ballon|un ballon|deux ballons
coussin|un coussin|deux coussins
lit|un lit
tapis|un tapis
armoire|une armoire
canape|un canapé
cle|une clé
portefeuille|un portefeuille
panier|un panier
assiette|une assiette|trois assiettes
regle|une règle
classeur|un classeur
pinceau|un pinceau|deux pinceaux
biscuit|un biscuit|trois biscuits
tableau-blanc|un tableau
casque|un casque de vélo
smartphone|un téléphone portable
feuille-de-papier|une feuille
badge|un badge
horloge|une horloge
valise|une valise
veste|une veste
bouquet|un bouquet
`.trim().split('\n')) {
  const [id,nom,pluriel]=l.split('|')
  objets[id]=[id,nom,pluriel]
}

// Un seul repère et un seul groupe nouveau par scène. Les clés font partie
// du tirage de la fiche enregistrée. Ajouter les nouvelles scènes à la fin.
export const vues:Vue[] = `
banane pomme G
telephone-fixe ordinateur D
tasse bol G 2
calendrier trousse D
lampe lit G
cerise fraise D 2
clavier ecran G
chaise table D 2
ananas panier D
gomme crayon G 2
ballon banc G
souris-dordinateur clavier D
courgette aubergine G
livre lampe D 2
agrafeuse classeur G
carotte salade D 2
cle portefeuille D
casque-audio smartphone G
biscuit tasse D 3
sac-a-dos chaise G
poire pomme D
cahier trousse G 2
canape tapis G
chargeur appareil-photo D
oignon tomate G
crayon gomme D 2
horloge tableau-blanc G
stylo carnet D 3
coussin canape G 2
bol tasse D
casque sac-a-dos D
regle cahier G
citron panier G 2
calculatrice ordinateur D
veste valise D
enveloppe badge G 2
tapis lit D
feuille-de-papier imprimante G
tomate courgette D 2
classeur feuille-de-papier G
trousse livre D
bouquet table G
assiette bol D 3
table armoire G
carnet stylo G 2
fraise poire D 3
imprimante ecran D
pinceau colle G 2
panier banc G
pomme banane D 2
`.trim().split('\n').map(l=>{
  const [a,b,d,n]=l.split(' ')
  const repere=objets[b], cote=d==='G'?'gauche':'droite'
  const [,article,nom]=repere[1].match(/^(un|une) (.+)$/)!
  const lien=/^[aâeéèêiîoôuûh]/.test(nom)?'de l’':article==='une'?'de la ':'du '
  return {cible:objets[a],repere,cote,nombre:Number(n ?? 1),lieu:'à '+cote+' '+lien+nom}
})

export function supports(v:Vue) {
  const nom=v.cible[1], groupe=v.nombre>1?v.cible[2]!:nom
  return {nom,groupe,designation:'C’est '+nom+'.',inventaire:'Il y a '+groupe+' '+v.lieu+'.'}
}
