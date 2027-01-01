import { cap, lines, lower } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Le genre et le nombre se rapportent au nouveau sujet de la notice.
// Toutes les actions ont un objet direct, y compris dans le second schéma.
const notices=lines(`
Un capteur/détecte/les mouvements/détecté/mp
Le bouton rouge/commande/la lampe/commandé/fs
Une minuterie/limite/la durée de l’éclairage/limité/fs
Un voyant/indique/le niveau de charge/indiqué/ms
Le cache blanc/diffuse/la lumière/diffusé/fs
Le technicien/règle/les deux capteurs/réglé/mp
Les élèves/testent/le prototype/testé/ms
Une bague en métal/maintient/les fils de la lampe/maintenu/mp
Une pédale/active/la veilleuse/activé/fs
Le panneau solaire/recharge/les piles/rechargé/fp
Le boîtier étanche/protège/les connexions/protégé/fp
Les inventeurs/comparent/les deux ampoules/comparé/fp
Une pince/fixe/le câble de la lampe/fixé/ms
Un miroir mobile/dirige/le faisceau lumineux/dirigé/ms
Une grille/arrête/les insectes/arrêté/mp
Le support mural/porte/le projecteur/porté/ms
Deux vis/bloquent/la tige de la lampe/bloqué/fs
Une base lourde/stabilise/le pied/stabilisé/ms
Le variateur/modifie/la puissance/modifié/fs
Une batterie/alimente/les lampes du couloir/alimenté/fp
Le laboratoire/vérifie/la résistance du verre/vérifié/fs
Un interrupteur/coupe/le courant du circuit/coupé/ms
Le détecteur extérieur/communique/les mesures/communiqué/fp
Un moteur/oriente/les panneaux mobiles/orienté/mp
Une étiquette/précise/les limites du modèle/précisé/fp
Une caméra/enregistre/les images du test/enregistré/fp
La tablette/affiche/le résultat de l’essai/affiché/ms
Un câble court/relie/les deux appareils/relié/mp
Le microphone/capte/les voix du public/capté/fp
Une lentille/agrandit/les détails de la maquette/agrandi/mp
La télécommande/déclenche/la prise de vue/déclenché/fs
Le logiciel/classe/les vidéos de la journée/classé/fp
Un assistant/change/la carte mémoire/changé/fs
Le moniteur/reproduit/les couleurs du dessin/reproduit/fp
Le programme/efface/les fichiers inutiles/effacé/mp
Les bandes latérales/absorbent/les chocs/absorbé/mp
Le bureau d’études/dessine/le nouveau boîtier/dessiné/ms
Un atelier local/fabrique/les pièces du trépied/fabriqué/fp
La conceptrice/présente/les dernières modifications/présenté/fp
Un petit haut-parleur/diffuse/le commentaire du guide/diffusé/ms
Les utilisateurs/sélectionnent/la langue des menus/sélectionné/fs
Une sonnerie/annonce/la fin du tournage/annoncé/fs
Le photographe/choisit/le cadrage/choisi/ms
La station de montage/assemble/les séquences/assemblé/fp
Un volet coulissant/recouvre/la caméra/recouvert/fs
Les visiteurs/manipulent/les écrans tactiles/manipulé/mp
Le jury/examine/le dossier technique/examiné/ms
Une équipe de bénévoles/répare/les tablettes cassées/réparé/fp
Le musée/expose/les premiers modèles/exposé/mp
Une imprimante/produit/la légende de chaque photo/produit/fs
`).map((row):ExerciseCase=>{
  const [agent,verb,object,stem,features]=row.split('/')
  const plural=features[1]==='p'
  const feminine=features[0]==='f'
  const noun=cap(object)
  const source=agent+' '+verb+' '+object+'.'
  const agreement=(feminine?'féminin':'masculin')+(plural?' pluriel':' singulier')
  const form=(f:boolean,p:boolean)=>stem+(f?'e':'')+(p?'s':'')
  const aux=plural?'sont ':'est '
  const marked=noun+' ['+aux+form(feminine,plural)+'] par '+lower(agent)+'.'
  return [source+' Comment mettre en avant '+object+' ?',marked,
    aux+form(!feminine,plural),(plural?'est ':'sont ')+form(feminine,!plural),
    source,'Passez au passif. Placez « '+object+' » en tête.',verb,
    'Le nouveau sujet « '+object+' » est '+agreement+'. Le participe s’accorde avec lui.']
})
const instructions=makeBank('b1-l12-1','Au passif, l’objet devient sujet. Accordez être et le participe avec lui.',
  'Écrivez une légende au passif.',notices,2)
export const prototype={
  ...instructions,
  cases:instructions.cases.map(c=>({...c,production:c.source+' Légendez le schéma au passif en indiquant qui fait l’action.'})),
}
