import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import lexique from '../../dossier/banques.json'
import {cours} from './ordres'
import {cap,lines} from './support'

// La première action reprend les 50 situations de classe. Les explications
// données à une seule personne gardent un complément fixe pour isoler le verbe.
// La seconde action forme un binôme avec la première et implique le locuteur.
const relais=lines(`
Ouvrons/lire le titre/Lisons le titre.
Lisons/chercher le thème/Cherchons le thème.
Levons/attendre la réponse/Attendons la réponse.
Écrivons/noter le titre/Notons le titre.
Montrons/épeler ce mot/Épelons ce mot.
Écoutons/préparer la réponse/Préparons la réponse.
Attendons/sortir dans le couloir/Sortons dans le couloir.
Remplissons/vérifier le nom/Vérifions le nom.
Soulignons/chercher le sujet/Cherchons le sujet.
Comptons/annoncer le résultat/Annonçons le résultat.
Observons/décrire la scène/Décrivons la scène.
Donnons/inventer une autre phrase/Inventons une autre phrase.
Prenons/dessiner le plan/Dessinons le plan.
Comparons/corriger les erreurs/Corrigeons les erreurs.
Répondons/écouter les autres/Écoutons les autres.
Fermons/ranger le matériel/Rangeons le matériel.
Partageons/lire la première page/Lisons la première page.
Choisissons/raconter la suite/Racontons la suite.
Faisons/vérifier le résultat/Vérifions le résultat.
Tournons/commencer l’exercice/Commençons l’exercice.
Disons/répéter le mot ensemble/Répétons le mot ensemble.
Expliquons/faire un essai/Faisons un essai.
Classons/distribuer les cartes/Distribuons les cartes.
Traçons/relire les deux mots/Relisons les deux mots.
Notons/choisir un jour pour réviser/Choisissons un jour pour réviser.
Mettons/passer à la suite/Passons à la suite.
Lançons/regarder le début/Regardons le début.
Ajoutons/relire le texte entier/Relisons le texte entier.
Rendons/prendre le livre de lecture/Prenons le livre de lecture.
Dessinons/placer les tables/Plaçons les tables.
Corrigeons/recopier la version finale/Recopions la version finale.
Signons/entrer en classe/Entrons en classe.
Nommons/écrire les noms/Écrivons les noms.
Regardons/trouver Genève/Trouvons Genève.
Posons/noter la réponse/Notons la réponse.
Cherchons/entourer le détail/Entourons le détail.
Prêtons/proposer une feuille/Proposons une feuille.
Effaçons/écrire la date/Écrivons la date.
Envoyons/attendre son message/Attendons son message.
Changeons/rapprocher les chaises/Rapprochons les chaises.
Collons/ajouter la date/Ajoutons la date.
Rangeons/fermer le casier/Fermons le casier.
Éteignons/commencer le test/Commençons le test.
Chuchotons/sortir sans bruit/Sortons sans bruit.
Travaillons/terminer la lecture/Terminons la lecture.
Indiquons/reprendre la lecture/Reprenons la lecture.
Finissons/signer en bas/Signons en bas.
Distribuons/plier une feuille/Plions une feuille.
Aidons/lire le texte ensemble/Lisons le texte ensemble.
Relisons/jouer le dialogue/Jouons le dialogue.
`)
const objets:Record<number,string>={
  8:'la ligne avec le nom de l’équipe',14:'les deux réponses',17:'le livre avec Sami',22:'l’exercice à la voisine',
  42:'le téléphone portable dans le casier',45:'en silence',46:'la page à Lina',49:'un camarade à lire',
}
export const groupeClasse=[
  ['Un seul élève',lexique.vieClasse[5].image],
  ['Plusieurs élèves',lexique.vieClasse[1].image],
  ['Les élèves et la personne qui parle',lexique.vieClasse[10].image],
]
export const actionsClasse=cours.cases.map(c=>{
  const ref=Number(c.id.split('/')[2])
  const [nous,action,solution]=relais[ref-1].split('/')
  const objet=objets[ref]??c.gap.slice(2).replace(/ !$/,'')
  const formes=[c.wrong,c.answer,nous].map(m=>cap(m)+' '+objet+'.')
  return {ref,formes,infinitif:c.other.toLowerCase()+' '+objet,action,solution}
})
const champs:Record<number,Field[]>={
  301:['Consigne entendue',{label:'Qui participe ?',choices:groupeClasse.map(t=>t[0])}],
  302:['Pour un élève','Pour le groupe'],
  303:['Pour les autres','Avec la personne qui parle'],
  304:['Action du partenaire','Action à deux','Consigne au partenaire','Proposition pour le duo'],
}
export function pratiqueClasse(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('vieClasse',id))%actionsClasse.length
  const base=shuffle(createRng(draw),actionsClasse)
  const ordre=shuffle(createRng(draw+41),[0,1,2])
  const rangs=base.slice(debut).concat(base.slice(0,debut)).map(({ref,formes,infinitif,action,solution},i)=>{
    const role=ordre[(i+draw)%3]
    const texte=id===301?[formes[role],groupeClasse[role][0]]:id===302?formes.slice(0,2)
      :id===303?formes.slice(1):[infinitif,action,formes[0],solution]
    return {ref,texte}
  })
  const resultat=series('vieClasse-g'+id,rangs,n??etape('vieClasse',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([avant,apres])=>{
      if(id===301&&!groupeClasse.some(([qui])=>qui===apres))return 'Choisissez un des trois groupes.'
      if(avant===apres)return 'Les deux consignes sont identiques.'
    })
  resultat.pool.preview=([a,b])=>id===304?cap(a)+' · '+b:a
  return resultat
}
