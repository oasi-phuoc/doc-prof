import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {etape} from './parcours'
import {lines,lower,vowel} from './support'

// Informations fictives. La première demande vérifie la condition.
// La deuxième porte sur un détail de cette même démarche.
export const guichet=lines(`
Je dois signer le formulaire/Où dois-je signer le formulaire
Je dois payer la carte d’étudiant/Combien coûte la carte d’étudiant
Je peux déjà m’inscrire/Quand est-ce que je peux m’inscrire
Je dois envoyer le dossier/Où dois-je envoyer le dossier
Un parent doit signer/Quand est-ce qu’un parent doit signer
Le guichet est ouvert le mardi/Quand est-ce que le guichet ouvre
Je dois déposer la photocopie/Où dois-je déposer la photocopie
Je peux payer ici/Où est-ce que je peux payer
Ma photo est prête/Quand est-ce que ma photo sera prête
L’attestation est payante/Combien coûte l’attestation
Je peux retirer le badge ici/Où est-ce que je peux retirer le badge
Je dois prendre un numéro/Où dois-je prendre un numéro
Vous ouvrez demain/Quand est-ce que vous ouvrez demain
Je peux faire corriger ma carte/Où est-ce que je peux faire corriger ma carte
Je dois rendre la clé du casier/Quand dois-je rendre la clé du casier
Je dois signer ce document/Où dois-je signer ce document
On vérifie mon adresse/Quand est-ce qu’on vérifie mon adresse
Le nouveau badge est payant/Combien coûte le nouveau badge
Je dois écrire ma date de naissance/Où dois-je écrire ma date de naissance
Il faut un rendez-vous pour la photo/Où dois-je aller pour la photo
Je dois apporter une photo/Quand dois-je apporter la photo
Je peux imprimer le formulaire ici/Où puis-je imprimer le formulaire
Il faut coller la photo/Où faut-il coller la photo
Je dois montrer ma carte à l’entrée/Où dois-je montrer ma carte
Je dois donner mon adresse/Où dois-je noter mon adresse
Je dois faire une copie du dossier/Combien coûte la copie du dossier
Je peux choisir mon cours/Quand est-ce que je peux choisir mon cours
Je dois garder cette feuille/Où dois-je garder cette feuille
La carte est valable dès lundi/Quand est-ce que la carte devient valable
Je dois remplir les deux pages/Où dois-je écrire mon nom
Il faut payer pour le casier/Combien coûte le casier
Le dossier est complet/Quand est-ce que je peux rendre le dossier
Vous prenez la photo sur place/Où est-ce que vous prenez la photo
Je dois présenter mon badge/Où dois-je présenter mon badge
Je peux demander une nouvelle carte/Où puis-je demander une nouvelle carte
Je dois rendre la carte/Quand dois-je rendre la carte
Le porte-documents est payant/Combien coûte le porte-documents
Je dois écrire mon numéro de téléphone/Où dois-je écrire mon numéro de téléphone
Je peux récupérer les photos/Quand puis-je récupérer les photos
On peut acheter un carnet ici/Combien coûte un carnet
Vous donnez un reçu/Où est-ce que je peux prendre mon reçu
Je peux changer de groupe/Quand est-ce que je peux changer de groupe
Je dois signer devant vous/Où dois-je mettre ma signature
Mon dossier reste ici/Où est-ce que vous gardez mon dossier
Vous envoyez l’attestation par courrier/Combien coûte l’envoi de l’attestation
Je dois rapporter le formulaire/Quand dois-je rapporter le formulaire
Je dois ouvrir un compte/Quand dois-je ouvrir un compte
L’inscription est payante/Combien coûte l’inscription
Ma carte est à la bibliothèque/Où est ma carte
Je peux annuler mon inscription/Quand est-ce que je peux annuler mon inscription
`).map((s,i)=>({ref:i+1,mots:s.split('/')}))

// Domaine du guichet. Seuls des objets que l’on peut retirer et dont on
// peut demander le prix figurent sur ces fiches.
export const retraits=[
  'la carte d’étudiant','le badge','la carte de bibliothèque','le porte-documents',
  'la photo de classe','la photocopie','l’attestation','le dossier d’inscription',
  'le carnet de l’école','la carte de sport','le badge de remplacement','la carte de la cantine',
]
export function confirmation(texte:string){
  return (vowel(texte)?'Est-ce qu’':'Est-ce que ')+lower(texte)+' ?'
}
const champs:Record<number,Field[]>={
  351:['Condition à vérifier','Question sur un détail'],
  352:['Document ou objet à retirer'],
  353:['Condition à vérifier'],
  354:['Document ou objet à retirer'],
}
export function pratiqueGuichet(id:number,draw:number,n?:number,start?:number){
  const conditions=id===351||id===353
  const taille=conditions?guichet.length:retraits.length
  const debut=(start??(id===353?etape('inscription',351)![2]:id===354?etape('inscription',352)![2]:0))%taille
  const base=conditions?shuffle(createRng(draw),guichet):shuffle(createRng(draw),retraits.map((s,i)=>({ref:i+1,mots:[s]})))
  const rangs=base.slice(debut).concat(base.slice(0,debut)).map(({ref,mots},i)=>({
    ref,texte:id===351?mots:mots.slice(0,1),inverse:!!((draw+i)%2),
  }))
  const resultat=series('inscription-g'+id,rangs,n??etape('inscription',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b])=>{
      if(/[?.!]$/.test(a)||b&&/[?.!]$/.test(b))return 'Gardez les textes sans ponctuation finale.'
      if(id===351&&!/^(Où |Quand |Combien )/.test(b))return 'Demandez un lieu, un moment ou un prix.'
      if(!conditions&&!/^(le |la |l’)/.test(a))return 'Donnez un nom au singulier avec son article.'
    })
  resultat.pool.preview=([a])=>id===351?confirmation(a):a
  return resultat
}
