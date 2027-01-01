import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Un côté, les deux côtés ou plusieurs doigts. Le nombre est donné en
// toutes lettres, même si la carte de vocabulaire montre un seul membre.
const mouvements=lines(`
le bras/deux/Je lève/au-dessus de la tête
la main/une/La fille pose/sur son cœur
la jambe/deux/Nous plions/pour ramasser le ballon
le pied/un/Le gardien bloque le ballon avec/droit
le coude/deux/Tu gardes/près du corps
le poignet/un/Le joueur protège/gauche avec une bande
le doigt/cinq/L’enfant écarte/de la main droite
l’orteil/un/La danseuse montre/qui lui fait mal
le poing/deux/Vous ouvrez/après le combat
l’ongle/un/Elle coupe/cassé avec des ciseaux
l’index/deux/Le petit rapproche/pour faire un toit
le bras/un/Le maître tend/vers la fenêtre
la main/deux/Ma grand-mère se réchauffe/dans ses poches
la jambe/une/Le cycliste pose/sur le banc
le pied/deux/Je me lave/après la plage
le coude/un/Le garçon pose/sur le bureau
le poignet/deux/Les élèves tournent/pendant la gymnastique
le doigt/un/Le bébé attrape/que sa maman lui tend
l’orteil/dix/Assis dans le sable, je bouge/un par un
le poing/un/Mon frère serre/avant le match
l’ongle/dix/Tu nettoies/des mains après le jardinage
l’index/un/Le musicien place/sur la première touche
le bras/deux/Les nageurs sortent/de l’eau en même temps
la main/une/Je tends/à ma voisine pour la saluer
la jambe/deux/La patineuse garde/bien droites
le pied/un/Le marcheur pose/sur la première marche
le coude/deux/Il plie/pour porter le carton
le poignet/un/Je touche/pour sentir le pouls
le doigt/trois/Tu lèves/pour montrer un nombre
l’orteil/dix/Le médecin examine/de la patiente
le poing/deux/Le boxeur tient/devant son visage
l’ongle/un/La cliente choisit un dessin pour/du pouce
l’index/deux/Le pianiste joue avec/sur les touches noires
le bras/un/La conductrice sort/par la fenêtre
la main/deux/Vous placez/derrière le dos
la jambe/une/Le sportif étire/contre le mur
le pied/deux/Nous nous essuyons/sur le tapis de l’entrée
le coude/un/La fille cache son visage dans/plié
le poignet/deux/Elle montre/au professeur de danse
le doigt/deux/La joueuse protège/avec une bande
l’orteil/un/Le podologue regarde/blessé après la marche
le poing/un/Le capitaine lève/pour fêter la victoire
l’ongle/deux/Mon amie décore/de la main gauche
l’index/un/Tu dessines un cercle avec/dans la farine
le bras/deux/La femme croise/sur sa poitrine
la main/une/Le voisin tient la rampe avec/gauche
la jambe/deux/Je tends/sur le lit du médecin
le pied/deux/Le bébé agite/dans le bain
le doigt/cinq/Nous comptons/de notre main gauche
le poignet/un/Le médecin regarde/du patient`)

export const gestes=makeBank('monCorps',
  'Un bras, les bras. Une main, les mains. Un index, les index. Regardez le nombre et le début du nom.',
  'Écrivez toute la phrase avec la partie du corps indiquée.',
  mouvements.map(geste=>{
    const [carte,nombre,debut,fin]=geste.split('/')
    const nom=carte.replace(/^(le |la |l’)/,'')
    const singulier=nombre==='un'||nombre==='une'
    const pluriel=/[sx]$/.test(nom)?nom:nom+'s'
    const article=carte.slice(0,carte.length-nom.length)
    const forme=singulier?carte:'les '+pluriel
    const raison=singulier?'Une seule partie du corps. On garde « '+carte+' ».':
      nom===pluriel?'« '+nom+' » ne change pas. Le mot « les » indique le pluriel.':
        'Le nom est au pluriel. Ajoutez s à « '+nom+' » et écrivez « les ».'
    const erreur=singulier?'les '+pluriel:carte
    const autre=singulier?(article==='le '?'la ':'le ')+nom:
      nom===pluriel?'les '+nom+'s':'les '+nom
    const modele=nombre+' '+(singulier?nom:pluriel)
    const source=debut+' ('+modele+') '+fin+'.'
    return task(debut+' ['+forme+'] '+fin+'.',[erreur,autre],source,
      'Remplacez le nombre par le, la, l’ ou les.',
      '« '+source+' » Quel groupe écrire avec le, la, l’ ou les ?',nom+' • '+nombre,raison)
  }),2)
