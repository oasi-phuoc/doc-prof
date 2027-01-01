import { lecon, liste, modele, distincts } from './modele'

export const gestes=['Levez le bras','Levez la main','Levez le poing','Pliez le coude','Pliez la jambe','Tendez le bras','Écartez le bras','Levez le pied']
export const double=(geste:string)=>geste.replace(/ (le|la) /,' les ')+(geste.endsWith('bras')?'':'s')
export const consignes=gestes.flatMap(g=>[g,double(g)])
const levez=consignes.filter(g=>g.startsWith('Levez'))
const pliez=consignes.filter(g=>g.startsWith('Pliez'))
const parties=['l’épaule','le coude','le poignet','la main','la hanche','la jambe','le pied']
export const plusieurs=(partie:string)=>'les '+partie.replace(/^(le |la |l’)/,'')+'s'
const etiquettes=parties.flatMap(n=>[n,plusieurs(n)])
const legendes=parties.flatMap((a,i)=>parties.slice(i+1).flatMap(b=>[[a,plusieurs(b)],[plusieurs(a),b]]))
const mots=['un œil','une oreille','une bouche','un nez','une joue','un sourcil','une dent','une lèvre','un menton','une narine','un cil','un front','une langue','une paupière']
export const reprise=(mot:string)=>mot.replace(/^une? (?=[aoœe])/,'l’').replace(/^une /,'la ').replace(/^un /,'le ')
export const visages=['une oreille','un œil','un sourcil','une bouche','un nez','une joue']
const profils=['œil','oreille','sourcil','joue']
const dessins=mots.flatMap((a,i)=>[1,2,4].map(k=>[a,mots[(i+k)%mots.length]]))
const compare=(v:string[])=>distincts(v.map(n=>n.replace(/^(les |le |la |l’)/,'').replace(/s$/,'')))

export const corps={
  monCorps:lecon('monCorps',0,{
    id:'nombre-corps',title:'Le nombre des parties du corps',
    scene:['Levez [le bras].','Un seul ?','Oui. Maintenant, levez [les bras].'],
    rule:'L’article indique si je parle d’une partie du corps ou de plusieurs.',
    head:['Une seule partie','Plusieurs parties'],
    rows:[['[La] main','[Les] main[s]'],['[Le] poignet','[Les] poignet[s]'],['[L’]épaule','[Les] épaule[s]']],
    change:'Quand le nom ne change pas',why:'Les mots bras et index ont déjà un s ou un x à la fin. Je regarde leur article.',
    pairs:[['Levez [le] bras.','Levez [les] bras.'],['Montrez [l’]index.','Montrez [les] index.']],
    remember:'Je lis « le », « la » ou « l’ » pour une seule partie. Au pluriel, j’utilise « les ».',
  },{
    601:modele('Lire un geste','Cochez l’image de la consigne.',2,'L’article indique le nombre de membres à bouger. Les bras, ce sont les deux bras.',
      [liste('Consigne',consignes)],consignes.map(g=>[g])),
    602:modele('Annoter la silhouette','Ajoutez l’article défini et le nom pour chaque repère.',2,'Suivez les flèches. Un numéro peut montrer deux parties du corps.',
      [liste('Repère 1',etiquettes),liste('Repère 2',etiquettes)],legendes,compare),
    603:modele('Changer le mouvement','Passez d’un seul côté aux deux. Réécrivez la consigne.',2,'Le verbe reste le même. Au pluriel, utilisez « les ». Ne rajoutez pas de s à « bras ».',
      [liste('Mouvement de départ',gestes)],gestes.map(g=>[g])),
    604:modele('Dicter deux gestes','Donnez deux consignes à la classe avec « lever » puis « plier ». Nommez la partie signalée.',2,'Réponse possible. Adressez-vous à la classe avec « Levez » et « Pliez ». Respectez le nombre de repères sur les deux dessins.',
      [liste('Premier geste',levez),liste('Deuxième geste',pliez)],levez.flatMap(g=>pliez.map(h=>[g,h]))),
  }),
  monVisage:lecon('monVisage',0,{
    id:'reprise-visage',title:'Reprendre les parties du visage avec le, la, l’ et les',
    scene:['Dessinez [une oreille].','Je colorie [l’oreille] ?','Oui. Puis dessinez [un œil].'],
    rule:'Pour parler de la même partie du visage une deuxième fois, j’utilise un article défini.',
    head:['Je dessine','Je colorie'],
    rows:[['[Un] nez','[Le] nez'],['[Une] bouche','[La] bouche'],['[Une] oreille','[L’]oreille']],
    change:'Un œil, deux yeux',why:'Au pluriel, le nom œil change. Je dis « les yeux ».',
    pairs:[['Je dessine [un œil].','Je colorie [l’œil].'],['Je dessine [deux yeux].','Je colorie [les yeux].']],
    remember:'Au singulier, devant une voyelle, « le » et « la » deviennent « l’ ». Au pluriel, « les » garde sa forme.',
  },{
    611:modele('Repérer un ajout','Nommez l’élément ajouté avec « un » ou « une ».',2,'Comparez les dessins de gauche à droite. Vous nommez le détail ajouté pour la première fois.',
      [liste('Détail ajouté',visages)],visages.map(v=>[v])),
    612:modele('Poursuivre le dessin','Complétez avec « le », « la » ou « l’ ».',4,'Le mot est déjà connu. Devant une voyelle, écrivez l’article avec une apostrophe.',
      [liste('Premier détail',mots),liste('Deuxième détail',mots)],dessins,distincts),
    613:modele('Comparer les vues','Écrivez les deux légendes avec l’article défini.',2,'Une flèche, un seul élément. Deux flèches, deux éléments. On écrit « l’œil », puis « les yeux ».',
      [liste('Partie à comparer',profils)],profils.map(v=>[v])),
    614:modele('Guider un partenaire','Dictez deux consignes pour finir le portrait. Dites quoi dessiner puis quoi colorier. Répétez le nom.',2,'Réponse possible. Pour dessiner, présentez le détail avec « un » ou « une ». Pour le colorier, reprenez-le avec « le », « la » ou « l’ ».',
      [liste('Élément manquant',visages)],visages.map(v=>[v])),
  }),
}
