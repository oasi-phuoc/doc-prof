import { makeBank } from '../model'
import { lines, task } from './support'

// Le plan se lit de face. La première étiquette de la consigne indique
// l’objet à retrouver. La seconde désigne le meuble qui sert de repère.
const disposition=lines(`
la lampe/le lit/g/La lampe de lecture est
la montre/la commode/h/J’ai posé ma montre
les chaussures/le fauteuil/b/Tes chaussures de sport restent
la valise/l’armoire/d/Nous rangeons la grande valise
le téléphone/la table de nuit/h/Le téléphone noir vibre
la chaise/le rideau/g/La chaise en bois se trouve
le tapis/la table/b/Le tapis rouge passe
le manteau/le placard/d/Vous laissez votre manteau
le coussin/le canapé/h/Le coussin fleuri repose
la fenêtre/le bureau/r/La fenêtre du balcon se trouve
la clé/la lampe/g/Regarde la petite clé
la couverture/le lit/h/Je plie la couverture bleue
les lunettes/le tiroir/d/Elle retrouve ses lunettes
l’oreiller/la chaise/h/Le personnel a mis un oreiller
la trousse/le meuble de toilette/b/La trousse a glissé
le sac/le fauteuil/r/Il pose son sac à dos
le journal/la table/h/On lit le journal posé
la télécommande/le coussin/b/Vous cherchez la télécommande cachée
le miroir/la porte/g/Nous accrochons le grand miroir
la chemise/la valise/d/Je garde ma chemise blanche
la table de nuit/le lit/r/L’hôtel installe une table de nuit
le réveil/la commode/h/Mon réveil sonne
les chaussons/le tapis/g/Les chaussons de bain sont
les papiers/le coffre/d/Le client met ses papiers
la lampe/le canapé/r/Un employé déplace la lampe jaune
la voiture/la chaise/b/La petite voiture roule
le guide/le sac/d/Mon père emporte son guide
la veste/le fauteuil/h/Ta veste grise sèche
les clés/le meuble d’entrée/r/Nous déposons les clés de chambre
le panier/la fenêtre/b/Le chat dort dans son panier
l’armoire/le placard/g/Une armoire occupe le coin
la photo/la table de nuit/h/Je vois une photo de famille
la prise/le miroir/r/Il y a une prise
le peignoir/le tiroir/d/Tu trouveras ton peignoir
les cartes/le lit/b/Les cartes de jeu tombent
le rideau/la commode/r/Le rideau épais se trouve
les billets/la poche/d/Elle glisse les billets de train
le chargeur/le bureau/h/Je branche mon chargeur
la serviette/le lavabo/g/La serviette propre pend
le stylo/le canapé/b/Vous ramassez un stylo vert
le fauteuil/la bibliothèque/g/Pour lire, on place le fauteuil
le dossier/la sacoche/d/Le directeur oublie le dossier
le vase/la table/h/Le vase de fleurs est
la chaise/le téléphone/g/L’employée avance une chaise
le porte-clés/le tapis/b/Tu découvres le porte-clés
le cintre/l’armoire/d/Il reste un cintre
les bonbons/l’oreiller/h/Deux bonbons sont
la télévision/la valise/r/La télévision se situe
la lampe/la fenêtre/g/Le concierge montre la lampe
le passeport/le tiroir du bureau/d/Nous avons laissé le passeport`)

const positions=['à gauche','à droite','sur','sous','dans']
const interieur=makeBank('chambre',
  'Regardez le plan de face. Utilisez à gauche ou à droite pour les côtés, sur ou sous pour la hauteur et dans pour l’intérieur.',
  'Indiquez où est l’objet recherché.',
  disposition.map(row=>{
    const [sujet,objet,position,debut]=row.split('/')
    const rang='grhbd'.indexOf(position)
    const cible=rang>1?objet:objet.startsWith('le ')?'du '+objet.slice(3):'de '+objet
    const forme=positions[rang]
    const inverse=['à droite','à gauche','sous','sur','sous'][rang]
    const tiers=rang<2?'à côté':rang===4?'sur':'dans'
    const repere=['côté gauche','côté droit','posé dessus','plus bas, dessous','à l’intérieur'][rang]
    const plan=sujet+' • '+objet+' • '+repere
    return task(debut+' ['+forme+'] '+cible+'.',[inverse,tiers],
      debut+' • '+objet+' • '+repere,'Situez « '+sujet+' » par rapport à « '+objet+' ».',
      plan+'. Comment compléter la phrase « '+debut+' … » ?',plan,
      'Le repère « '+repere+' » donne « '+forme+' '+cible+' ».')
  }),2)

const balades=lines(`
Le village se trouve près/la montagne
Nous louons un bateau au bord/le lac
Les biches se cachent près/la forêt
Le pêcheur s’installe au bord/la rivière
Un refuge ouvre près/le glacier
Le car s’arrête près/la colline
Les enfants ramassent des feuilles au bord/le sentier
Vous entrez dans le tunnel près/la grotte
Un petit arbre pousse près/le rocher
Il y a un pont en bois près/la cascade
Nous photographions le château près/la vallée
Les vaches marchent au bord/le champ
Tu cherches ton chien près/la prairie
Nous faisons du vélo au bord/le fleuve
On entend des grenouilles au bord/le ruisseau
La classe observe les insectes près/l’eau
Les chalets sont près/les pistes
J’attends le guide près/l’entrée du parc
Le train passe au bord/les vignes
Mon frère prend des photos près/les cascades
La réception du camping se trouve au bord/la rivière
Des moutons se reposent près/les rochers
La dernière maison est au bord/le chemin
Un promeneur trouve ses clés près/l’abri
Les canards dorment au bord/l’étang
Les touristes pique-niquent près/le château
On voit les Alpes près/la chapelle
Le vent souffle au bord/l’eau
Un grand banc se trouve près/les sapins
Je range ma carte près/la source
Le troupeau traverse la route près/les champs
Une famille déjeune au bord/le canal
Nous garons les vélos près/l’auberge
Un fermier vend son fromage près/le sentier
Le vieux moulin tourne au bord/le ruisseau
Les sportifs arrivent près/l’arrêt du bus
Ma sœur dessine les cygnes au bord/le lac
Des fleurs bleues poussent au bord/les prés
La nouvelle passerelle commence près/les jardins
Le kiosque ouvre en juin près/la plage
La promenade continue au bord/le Rhône
On loue des skis près/l’école du village
La piste rouge descend près/les falaises
Vous trouvez une fontaine au bord/la route
Ils passent les vacances au bord/la mer
Des chèvres regardent les marcheurs près/le pont
Le sentier monte près/les cabanes
Nous écoutons le chant des oiseaux au bord/la forêt
Les bateaux attendent près/l’île
Un panneau indique le chemin près/les lacs`)

const formes=['du','de la','de l’','des']
export const paysages=makeBank('paysages',
  'Après près ou au bord, utilisez du, de la, de l’ ou des. Dites « près du lac » et « au bord de l’eau ».',
  'Précisez le lieu de la promenade.',
  balades.map((row,i)=>{
    const [action,lieu]=row.split('/')
    const article=lieu.match(/^(le |la |l’|les )/)![0]
    const nom=lieu.slice(article.length)
    const forme=formes[['le ','la ','l’','les '].indexOf(article)]
    const autres=formes.filter(t=>t!==forme && t!=='de l’')
    const groupe=forme+(forme.endsWith('’')?'':' ')+nom
    return task(action+' ['+forme+']'+groupe.slice(forme.length)+'.',[autres[i%autres.length],autres[(i+1)%autres.length]],
      action+' • '+lieu,'Reliez le repère de la promenade au nom du lieu.',
      action+' • '+lieu+'. Comment compléter cette légende ?',lieu,
      'Avec « '+lieu+' », écrivez « '+groupe+' ».')
  }),2)
export const positionsHotel=[interieur,paysages]
