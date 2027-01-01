import type { FleOption } from '../../activity-menu'
import { exerciseTitle } from '../../entrainement/titles'
import { grammarVersion } from '../banks'

// Un ancien atelier choisi selon la notion et le support de chaque unité.
// 4 choix, 6 ordre, 7 complétion, 8 correction, 11 transformation,
// 13 réponse en situation, 16 réemploi sans modèle.
const exercices:Record<string,number>={
  'descriptionLieu':11,'portrait':7,'caractere':16,'dateInvitation':11,'mois':11,
  'saisons':8,'heureInvitation':7,'a1-l03':8,'buffet':4,'adresse':8,
  'logements':7,'a1-l04':16,'a1-l05':8,'reparateurs':7,'pannes':4,
  'a1-l06':8,'qualites':7,'voisinage':7,'animaux':8,'vieClasse':8,
  'a1-l07':8,'campus':16,'materiel':4,'devoirs':16,'inscription':4,
  'tempsJournee':8,'rituels':4,'a1-l08':7,'troisRepas':7,'quotidien':8,
  'outilsBureau':16,'a1-l09':8,'entreprise':8,'a1-l10':13,'cadeaux':13,
  'couleurs':7,'accessoires':13,'matieres':16,'tenue':7,'a1-l11':7,
  'boissons':7,'marche':16,'a1-l12':13,'viennoiseries':7,'patisseries':16,
  'recette':7,'monCorps':8,'monVisage':6,'a1-l13':16,'consultation':8,
  'symptomes':8,'soignants':7,'centres':7,'a1-l14':8,'medicaments':4,
  'soins':7,'blessures':8,'garde':7,'a1-l15':8,'itineraire':8,
  'lieuxVille':16,'a1-l16':16,'billets':8,'voiture':7,'autocar':8,
  'a1-l17':7,'bagages':4,'formalites':7,'a1-l18':8,'pension':16,
  'chambre':7,'paysages':8,'meteo':16,'a1-l19':7,'a1-l20':8,
  'musees':7,'lieuxCulturels':8,'artistes':4,
}

export function complementA1(unit:string,items:FleOption[]):FleOption[] {
  const id=exercices[unit]
  if(!id)return []
  const support=items.find(i=>i.options?.training?.subject==='grammaire' && (unit!=='a1-l03'||i.id==='grammaire-173'))
  if(!support)return []
  const version=grammarVersion(unit)
  return [{type:support.type,section:support.section,category:'Grammaire',
    id:'grammaire-'+id,label:exerciseTitle('grammaire',id,unit,version.grammarRevision),
    options:{part:'grammaire',...version,training:{subject:'grammaire',ids:[id]}}}]
}
