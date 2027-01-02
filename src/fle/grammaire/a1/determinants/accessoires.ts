import lexique from '../../../dossier/banques.json'
import { article, photo } from '../travail/rayon'
import { parcours } from './modele'

// L’anneau de la théorie donne le masculin devant une voyelle.
const noms=[...new Set([...lexique.accessoires.map(c=>c.word.replace(/^(le |la |les |l’)/,'')),'anneau'])]
const mots=noms.map(nom=>{
  const {dem,f,p}=article(nom)
  return {nom,forme:dem,feminin:f||p,pluriel:p,image:photo(nom)}
})
const debuts=['Je cherche','Tu préfères','Elle choisit','Nous regardons','Vous prenez','Il achète']
const simples=noms.filter(n=>!article(n).p)
export const accessoires=parcours(1101,{
  formes:['ce','cet','cette','ces'],mots,debuts,
  consignes:{
    relier:'Reliez chaque démonstratif à un accessoire.',
    indice:['Montrer un accessoire','Lisez l’indice. Complétez avec ce, cet, cette ou ces.'],
    genre:'Cochez le genre et le nombre. Ajoutez le démonstratif.',
    classer:'Classez les accessoires sous ce, cet, cette ou ces.',
    aller:['Du singulier au pluriel','Mettez les accessoires au pluriel.'],
    retour:['Du pluriel au singulier','Mettez les accessoires au singulier.'],
    changer:['Changer d’accessoire','Réécrivez la phrase avec le nouvel accessoire.','Je cherche ce chapeau. → une broche → Je cherche cette broche.'],
    remplacer:['Remplacez l’article par un démonstratif.','Je prends le sac. → Je prends ce sac.'],
    images:['Reconnaître les accessoires','Observez les images. Complétez avec ce, cet, cette ou ces.'],
    tableau:['Complétez avec le démonstratif et le nom.','À la boutique','Je montre'],
    repondre:'Répondez avec ce, cet, cette ou ces. Reprenez le nom.',
    demander:'Posez la question avec « vous » et un démonstratif.',
  },
  indice:m=>article(m.nom).un,
  transformations:simples.flatMap(n=>['','Je prends ','Tu préfères ','Elle cherche '].map(d=>{
    const a=article(n),fin=d?'.':''
    return [d+a.ce+fin,d+'ces '+a.plusieurs+fin]
  })),
  changer:(m,n)=>['Je cherche '+article(m.nom).ce+'.','Je cherche '+article(n.nom).ce+'.',article(n.nom).un],
  remplacer:m=>debuts.map(d=>[d+' …'+m.nom+'.',article(m.nom).le.slice(0,-m.nom.length).trim(),d+' …'+m.nom+'.',m.forme]),
  tableau:m=>[article(m.nom).un,article(m.nom).ce],
  dialogues:m=>{
    const objet=article(m.nom).ce
    return [
      ['Vous cherchez '+objet+' ?','Oui, je cherche '+objet+'.'],
      ['Vous voulez voir '+objet+' ?','Oui, je veux voir '+objet+'.'],
      ['Vous prenez '+objet+' ?','Oui, je prends '+objet+'.'],
      ['Vous préférez '+objet+' ?','Oui, je préfère '+objet+'.'],
    ]
  },
})
