import {accord,pronoms,type Groupe} from './album'

// Chaque ligne associe une personne, un adjectif de personne, un groupe
// qui garde son accord, puis un nouveau sujet pour le changement de nombre.
const profils=`
Le client|Il|grand|cheveux bruns|Elles
La fleuriste|Elle|petit|yeux bleus|Ils
Les jumeaux|Ils|jeune|cheveux courts|Elle
Les nageuses|Elles|musclé|cheveux longs|Il
Ma voisine|Elle|mince|cheveux roux|Elles
Mon oncle|Il|âgé|yeux noirs|Ils
Nos cousines|Elles|grand|cheveux bouclés|Elle
Les danseurs|Ils|mince|yeux verts|Il
Lina|Elle|grand|yeux verts|Ils
Le facteur|Il|petit|cheveux blonds|Elles
Les mécaniciens|Ils|musclé|yeux bleus|Elle
Mes tantes|Elles|âgé|cheveux courts|Il
Mon frère|Il|jeune|yeux verts|Ils
Les passagères|Elles|petit|cheveux bruns|Elle
Les gardiens|Ils|grand|yeux noirs|Il
La conductrice|Elle|âgé|cheveux bouclés|Elles
Le musicien|Il|mince|cheveux longs|Ils
Les deux sœurs|Elles|jeune|cheveux blonds|Il
Les vendeurs|Ils|petit|cheveux roux|Elle
La sportive|Elle|musclé|yeux noirs|Elles
Les coiffeuses|Elles|mince|yeux bleus|Il
Le déménageur|Il|musclé|cheveux courts|Elles
Les grands-pères|Ils|âgé|yeux verts|Il
Notre fille|Elle|jeune|cheveux bruns|Elles
Les gardiennes|Elles|grand|cheveux roux|Elle
Les livreurs|Ils|grand|cheveux longs|Elle
La pharmacienne|Elle|petit|cheveux blonds|Ils
Le pâtissier|Il|grand|yeux bleus|Elles
Les actrices|Elles|âgé|yeux verts|Elle
Mes voisins|Ils|jeune|cheveux bouclés|Il
Ma nièce|Elle|jeune|yeux noirs|Elles
Le pianiste|Il|âgé|cheveux courts|Ils
Nos monitrices|Elles|musclé|cheveux bruns|Elle
Les réceptionnistes|Ils|mince|cheveux blonds|Elle
Le gardien|Il|petit|yeux noirs|Elles
La professeure|Elle|grand|cheveux longs|Ils
Les vendeuses|Elles|petit|cheveux bouclés|Il
Mes cousins|Ils|musclé|cheveux roux|Il
La photographe|Elle|mince|yeux verts|Elles
Le chauffeur|Il|mince|cheveux bouclés|Ils
Les visiteurs|Ils|âgé|cheveux bruns|Elle
Les danseuses|Elles|jeune|yeux bleus|Il
La joueuse|Elle|musclé|cheveux courts|Ils
Le cuisinier|Il|jeune|cheveux roux|Elles
Les infirmières|Elles|mince|cheveux longs|Elle
Les guides|Ils|petit|yeux bleus|Il
Le cycliste|Il|musclé|cheveux blonds|Elles
La cliente|Elle|âgé|cheveux bruns|Ils
Les serveurs|Ils|mince|yeux noirs|Elle
Les musiciennes|Elles|grand|yeux verts|Il
`.trim().split('\n')

export const fiches=profils.map((profil,index)=>{
  const [nom,qui,mot,detail,autre]=profil.split('|') as [string,Groupe,string,string,Groupe]
  const [etre,avoir]=pronoms(qui)
  const [nouvelEtre,nouvelAvoir]=pronoms(autre)
  const [support,qualite]=detail.split(' ')
  const personne=accord(mot,qui)
  const est=nom+' '+etre+' '+personne+'.'
  const a=nom+' '+avoir+' les '+detail+'.'
  const depart=qui+' '+etre+' '+personne+'. '+qui+' '+avoir+' les '+detail+'.'
  const apres=autre+' '+nouvelEtre+' '+accord(mot,autre)+'. '+autre+' '+nouvelAvoir+' les '+detail+'.'
  const adjectifFaux:Record<string,string>={
    roux:'rousses',blonds:'blondes',bruns:'brunes',courts:'courtes',longs:'longues',bouclés:'bouclées',
    verts:'vertes',noirs:'noires',bleus:'bleues',
  }
  const faux=index%2?adjectifFaux[qualite]:qualite==='roux'?'rousse':qualite.slice(0,-1)
  const accordFaux=qui.endsWith('s')?personne.slice(0,-1):personne+'s'
  const erreur=index%4===1 || index%4===2
  const fautive=erreur?nom+' '+avoir+' les '+support+' '+faux+'.':nom+' '+etre+' '+accordFaux+'.'
  return {index,nom,etre,avoir,detail,personne,est,a,support,qualite,depart,autre,apres,fautive,juste:erreur?a:est}
})
