import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Chaque choix porte sur deux appareils du même nom. Un seul correspond
// au prix souhaité. L’adjectif de taille précède le nom, la couleur le suit.
const offres=lines(`
Pour mon studio, je choisis/un lave-linge/390 petit blanc/620 grand gris/390
Ma voisine commande/une télévision/430 grand noir/285 petit blanc/285
Le couple retient/un frigo/540 grand bleu/360 petit gris/540
Pour la salle de pause, nous achetons/une cafetière/75 petit rouge/98 grand noir/98
Tu réserves/un four/250 petit gris/355 grand blanc/250
La vendeuse conseille/une bouilloire/39 petit vert/62 grand rouge/39
Vous choisissez/un grille-pain/42 grand noir/25 petit bleu/25
Mes parents cherchent/un congélateur/670 grand blanc/490 petit gris/670
Le restaurant commande/un lave-vaisselle/520 petit noir/840 grand gris/840
Je préfère/un mixeur/88 grand vert/54 petit jaune/54
La famille emporte/un aspirateur/130 petit rouge/210 grand noir/130
On offre/un fer à repasser/50 petit blanc/95 grand bleu/95
Pour la chambre, il prend/un ventilateur/38 petit gris/67 grand blanc/38
À la laverie, on installe/un sèche-linge/715 grand noir/565 petit blanc/715
La cliente paie/une machine à café/150 grand gris/79 petit rouge/79
Nous mettons en vitrine/un réfrigérateur/445 petit blanc/785 grand noir/785
Le livreur dépose/un four à micro-ondes/92 petit noir/148 grand blanc/92
Ton frère préfère/une plaque de cuisson/195 grand gris/117 petit noir/195
Le magasin expose/un robot de cuisine/180 petit vert/279 grand rouge/279
Pour ma mère, je commande/une balance/37 grand blanc/21 petit bleu/21
Tu emballes/un batteur/49 petit vert/68 grand jaune/49
Les colocataires choisissent/une hotte/220 grand noir/135 petit gris/135
Le cuisinier achète/une friteuse/175 grand blanc/110 petit rouge/175
La responsable compare puis retient/un appareil à raclette/78 petit noir/105 grand rouge/105
Vous installez/un chauffage/195 grand blanc/92 petit gris/92
Pour son bureau, elle sélectionne/une lampe/29 petit bleu/55 grand vert/55
Nous réservons/une cave à vin/430 grand noir/260 petit blanc/430
Le propriétaire demande/un radiateur/155 grand gris/97 petit blanc/97
La boulangerie remplace son four par/un four électrique/640 petit noir/985 grand gris/985
Pour les vacances, ils louent/une glacière/25 petit vert/41 grand bleu/25
La vendeuse recommande/un sèche-cheveux/45 petit rouge/78 grand noir/78
Je garde pour mes enfants/un réveil/22 petit blanc/36 grand vert/22
Tes amis commandent/une enceinte/67 grand bleu/40 petit noir/67
Pour la cuisine commune, on cherche/une table de cuisson/317 petit gris/472 grand noir/472
Le technicien branche/un humidificateur/128 grand bleu/81 petit blanc/81
Les voisins nous vendent/une machine à pain/60 petit gris/90 grand blanc/60
Ma fille rapporte/un presse-agrumes/35 petit jaune/52 grand vert/52
Pour le chalet, nous prenons/un aspirateur à main/69 petit noir/101 grand bleu/69
Le gérant équipe la salle avec/un climatiseur/560 grand blanc/388 petit gris/560
Le client demande/une minuterie/16 grand rouge/10 petit blanc/10
Tu déballes/une plancha/110 petit noir/180 grand gris/180
Le vendeur met de côté/un ventilateur de table/28 petit bleu/46 grand blanc/28
Notre voisine nous conseille/une yaourtière/56 grand jaune/34 petit vert/56
Nous testons/une crêpière/48 petit gris/74 grand rouge/74
L’apprenti apporte/un hachoir/109 grand noir/60 petit blanc/60
Le camping propose/un réchaud/37 petit vert/65 grand bleu/37
Pour le salon, vous gardez/une radio/74 grand blanc/50 petit gris/74
Le chef remporte/un cuiseur à riz/91 grand blanc/63 petit rouge/63
À la brocante, je trouve/une machine à coudre/220 grand noir/135 petit gris/135
La classe choisit/un gaufrier/48 petit noir/66 grand jaune/66
`)

export const electro=makeBank('a2-l01',
  'Placez la taille avant le nom et la couleur après. Accordez les deux adjectifs avec le nom.',
  'Décrivez le modèle choisi en une phrase avec sa taille et sa couleur.',offres.map(row=>{
    const [qui,objet,a,b,prix]=row.split('/')
    const [det,...reste]=objet.split(' ')
    const nom=reste.join(' ')
    const feminin=det==='une'
    const marque=feminin?'e':''
    const selection=[a,b].map(s=>s.split(' ')).find(([valeur])=>valeur===prix)!
    const [,taille,couleur]=selection
    const accord=(f:boolean)=>couleur==='blanc' && f?'blanche':couleur+(!couleur.endsWith('e') && f?'e':'')
    const position=taille+marque+' '+nom+' '+accord(feminin)
    const autre=taille+(feminin?'':'e')+' '+nom+' '+accord(!feminin)
    const facture=(description:string)=>{
      const [valeur,taille,couleur]=description.split(' ')
      return valeur+' CHF • '+taille+' • '+couleur
    }
    const source=qui+' '+objet+'.'
    const indice=objet+' • '+taille+' • '+couleur
    const contexte=facture(a)+'. '+facture(b)+'.'
    return task(qui+' '+det+' ['+position+'].',[autre,accord(feminin)+' '+nom+' '+taille+marque],
      source,'Ajoutez « '+taille+' » et « '+couleur+' ».',contexte+' '+source.slice(0,-1)+' à '+prix+' CHF. Quel modèle correspond au prix ?',
      indice,'« '+nom+' » est '+(feminin?'féminin':'masculin')+'. Placez « '+taille+marque+' » avant et « '+accord(feminin)+' » après.')
  }),2)
