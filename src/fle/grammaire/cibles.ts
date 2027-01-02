// Objet grammatical isolé dans les phrases des ateliers. L’entrée de menu
// utilise ce même repère, y compris quand une tâche est imprimée seule.
const targets:[string,string,string][]=[
  ['nationalites','l’adjectif de nationalité','La nationalité s’accorde avec la personne présentée.'],
  ['metiers','le nom du métier','Le métier et la personne ont le même genre.'],
  ['a1-l02','les déterminants possessifs','Le déterminant correspond à la personne et au nom qui suit.'],
  ['parente','le possessif devant le nom de chaque invité','Devant une voyelle au singulier, utilisez mon, même devant amie. Au pluriel, utilisez mes.'],
  ['a1-l09','la qualité du collègue','L’adjectif décrit la personne qui fait le geste.'],
  ['qualites','la qualité conseillée','L’adjectif après sois s’accorde avec la personne à qui on parle.'],
  ['portrait','être ou avoir dans le portrait','Être introduit une qualité, avoir une partie du corps.'],
  ['etatCivil','être et la situation familiale','Le verbe et l’adjectif suivent le sujet. « En couple » reste identique.'],
  ['descriptionLieu','la forme qui présente ou situe','La réponse nomme un objet, indique sa présence ou le situe.'],
  ['caractere','l’adjectif de caractère','L’adjectif s’accorde avec la personne ou le groupe décrit.'],
  ['logements','l’article indéfini du logement','Un, une ou des présente le logement pour la première fois.'],
  ['a1-l04 adresse','l’article du nom déjà connu','Le, la, l’ ou les reprend un nom connu et s’accorde avec lui.'],
  ['outilsBureau','la forme après besoin','La demande indique le matériel avec d’un, d’une ou de.'],
  ['entreprise','aller devant la tâche à faire','Le sujet commande la forme du verbe aller. L’action reste à l’infinitif.'],
  ['materiel','qui ou quoi','Qui demande une personne et quoi demande une chose.'],
  ['rituels','le verbe de l’habitude et son pronom','Le pronom et le verbe s’accordent avec le sujet.'],
  ['a1-l08','le pronom devant la voyelle','Le pronom perd son e devant la voyelle du verbe.'],
  ['tempsJournee','le mot qui situe l’étape du repas','Le mot choisi indique le début, la suite ou la fin.'],
  ['quotidien','la négation avec jamais','Ne ou n’ et jamais encadrent le verbe.'],
  ['troisRepas','la forme de se mettre à table','Le pronom et la forme de mettre correspondent au sujet.'],
  ['a1-l07','la question sur le jour ou l’heure','La question demande le repère indiqué dans la situation.'],
  ['campus','la question sur la salle ou l’étage','On demande dans quelle salle ou à quel étage.'],
  ['devoirs','la question sur la durée ou le délai','Combien de temps demande une durée, pour quand une date limite.'],
  ['inscription','le mot interrogatif','Le mot choisi demande le lieu, le moment ou la manière.'],
  ['dateInvitation','le jour avec ou sans le','Une habitude ou une date précise prend le. Un jour seul pour une fois se dit sans article.'],
  ['mois','le repère du calendrier','En introduit le mois seul. Le précède le jour d’une date précise.'],
  ['saisons','la saison et le mot au ou en','Le repère de temps permet de choisir au printemps, en été, en automne ou en hiver.'],
  ['heureInvitation','le groupe qui indique l’heure du rendez-vous','L’heure annoncée correspond aux deux aiguilles. Utilisez à, puis heure ou heures si nécessaire.'],
  ['meteo','la forme du bulletin météo','Le phénomène annoncé détermine le choix entre il fait et il y a.'],
  ['a1-l10','la demande polie au magasin','Je voudrais et nous voudrions indiquent qui fait la demande.'],
  ['cadeaux','le verbe qui annonce le prix','Coûte ou coûtent dépend du nombre de cadeaux.'],
  ['couleurs','l’adjectif de couleur','La couleur s’accorde avec le nom du vêtement.'],
  ['accessoires','le mot qui montre un accessoire','Ce, cet, cette ou ces correspond à l’objet montré.'],
  ['matieres','la forme qui introduit la matière','Être s’accorde avec le nom de l’objet. En introduit la matière.'],
  ['tenue','la tenue avec le verbe porter','Porter s’accorde avec la personne et la couleur avec le vêtement.'],
  ['buffet','le verbe du partage','La terminaison du verbe apporter ou partager correspond au sujet.'],
  ['a1-l11','le mot après la négation','Après la négation, on emploie de ou d’ selon le mot suivant.'],
  ['boissons','l’ingrédient à retirer','Sans introduit l’ingrédient refusé.'],
  ['marche recette','le mot après la quantité','De ou d’ relie la quantité au produit.'],
  ['a1-l12','le mot qui introduit le goût','Le nom de l’ingrédient détermine au, à la ou aux.'],
  ['viennoiseries','le pronom et la quantité','En remplace le produit. Le nombre reste après le verbe.'],
  ['patisseries','le verbe préférer','La forme de préférer correspond à la personne qui choisit.'],
  ['monCorps','la partie du corps au pluriel','Le nom et son déterminant indiquent plusieurs parties du corps.'],
  ['monVisage','le nom et son article','L’article correspond au nom indiqué. Vérifiez en particulier l’œil et les yeux.'],
  ['a1-l13','la forme après avoir mal','La partie du corps détermine au, à la, à l’ ou aux.'],
  ['blessures','le participe de tomber','Avec être, le participe de tomber s’accorde avec le sujet.'],
  ['consultation','la question sur le rendez-vous','Avec qui demande une personne. À quelle heure demande un horaire.'],
  ['symptomes','avoir pour parler d’un symptôme','La forme du verbe avoir correspond à la personne malade.'],
  ['soignants','le mot devant le soignant ou le lieu','On va chez une personne ou dans un lieu de soins.'],
  ['centres','le mot devant le lieu de soins','La préposition à se combine avec le déterminant du lieu.'],
  ['a1-l14','l’obligation devant l’action','Devoir s’accorde avec le sujet. Il faut reste fixe.'],
  ['medicaments','la forme de quel devant le médicament','Quel prend le genre et le nombre du nom qui suit.'],
  ['soins','la présence ou l’absence du produit','Il y a annonce le produit. Il n’y a pas de indique son absence.'],
  ['garde','devoir devant le soin','Devoir est conjugué et le second verbe reste à l’infinitif.'],
  ['a1-l17','la préposition de destination','La destination détermine en, au ou aux.'],
  ['bagages','la préposition de provenance','Le pays de départ détermine de, du, d’ ou des.'],
  ['formalites','la préposition devant le pays','La préposition indique le départ ou la destination.'],
  ['a1-l18','la question sur la position des objets','Où porte sur le lieu et sont reprend plusieurs objets.'],
  ['pension','le mot qui demande un lieu ou un moment','Où demande un lieu et quand demande un moment.'],
  ['chambre','le mot qui situe l’objet','La position correspond au repère donné dans la chambre.'],
  ['paysages','la forme après près ou au bord','Le déterminant du lieu détermine du, de la ou des.'],
  ['a1-l15','la forme du verbe aller','Aller s’accorde avec la personne qui se déplace.'],
  ['lieuxVille','la forme devant le lieu en ville','Le genre du lieu détermine au ou à la.'],
  ['a1-l16 billets voiture autocar','la forme de quel pour le trajet','L’interrogatif s’accorde avec le nom du transport ou du billet.'],
  ['a1-l19','la forme après faire','Le nom de l’activité détermine du, de la ou de l’.'],
  ['a1-l20 musees lieuxCulturels artistes','le déterminant démonstratif','Le nom, son nombre et son premier son déterminent le démonstratif.'],
  ['a1-l06 animaux vieClasse itineraire','le verbe de la consigne','La consigne commence par un impératif adapté au destinataire.'],
  ['voisinage','l’interdiction à l’impératif','Ne ou n’ et pas encadrent le verbe de l’interdiction.'],
  ['a1-l05','la forme de pouvoir','Pouvoir s’accorde avec la personne qui peut intervenir.'],
  ['reparateurs','la forme de venir','Venir s’accorde avec la personne qui fait la réparation.'],
  ['pannes','la forme de prendre','Prendre s’accorde avec la personne qui intervient.'],
  ['identite','la forme qui présente une personne','La réponse donne le renseignement demandé sur la personne.'],
  ['a1-l03','la négation du refus','Ne ou n’ et pas encadrent le verbe.'],

  ['a2-l04 sejourA2 forfaitA2','le passé composé avec avoir','Avoir est au présent et le participe suit l’auxiliaire.'],
  ['banqueA2','la négation au passé composé','La négation encadre l’auxiliaire avant le participe passé.'],
  ['poterieA2 a2-l12','le pronom qui remplace l’objet','Le pronom reprend l’objet et se place avant le verbe.'],
  ['autoA2 a2-l02','la forme de venir de','Venir de suivi de l’infinitif exprime une action toute récente.'],
  ['locationAutoA2','le moment du déplacement','Venir de indique une action récente, aller une action à venir.'],
  ['a2-l03 visiteA2','le futur proche','Aller au présent précède l’infinitif du projet.'],
  ['demenagementA2','le projet affirmé ou refusé','La négation éventuelle encadre aller et précède l’infinitif.'],
  ['reportageA2 a2-l05','le participe passé avec être','Le participe passé s’accorde avec le sujet.'],
  ['preparatifsA2 a2-l08','la forme du futur simple','Le verbe du projet porte la terminaison du futur qui correspond au sujet.'],
  ['parcoursSanteA2 a2-l16','l’imparfait de l’habitude','L’ancienne habitude est à l’imparfait, à la personne indiquée.'],
  ['piqueNiqueA2 a2-l06','la question avec tu ou vous','La personne et la forme de la demande conviennent au destinataire.'],
  ['salsaA2 a2-l07','le groupe verbal avec y','Le lieu disparaît. Y précède le verbe, l’auxiliaire ou l’infinitif qui correspond au lieu.'],
  ['venteLivresA2 a2-l09','le pronom relatif','Qui est sujet. Que ou qu’ reprend le complément direct.'],
  ['collecteA2 a2-l10','le verbe pronominal au passé composé','Le pronom et l’auxiliaire correspondent à la personne qui agit.'],
  ['menuVegetarienA2 a2-l11','le repère de temps','La durée et le moment de l’action correspondent au mot choisi.'],
  ['saladeA2 a2-l13','le pronom du destinataire','Lui reprend une personne et leur plusieurs personnes.'],
  ['orientationA2 a2-l20','le groupe verbal avec en et la quantité','Le nom disparaît. En précède le verbe, l’auxiliaire ou l’infinitif. La quantité reste après le verbe.'],
  ['gardeA2 a2-l15','le verbe après il faut que','Après il faut que, le verbe au subjonctif correspond au sujet.'],
  ['pauseA2 a2-l19','la préposition devant l’infinitif','Le premier verbe impose à ou de. De devient d’ devant une voyelle.'],
  ['a2-l01','la place des deux adjectifs','La taille précède le nom. La couleur le suit. Les deux adjectifs s’accordent.'],
  ['achatA2 paiementA2 livraisonA2','l’accord du dernier adjectif','Le genre et le nombre du nom déterminent la fin de l’adjectif.'],
  ['savA2','la forme de nouveau','Le choix dépend du genre et du premier son du nom.'],
  ['sentierA2 a2-l14','le verbe qui annonce le résultat','Après une condition avec si au présent, le projet est au futur.'],
  ['coursesA2 a2-l17','le lien de but ou de conséquence','Pour annonce le but. Donc introduit la conséquence.'],
  ['boulangerieA2 a2-l21','le mot de négation','Pas, plus ou jamais garde le sens de la réponse attendue.'],
  ['candidatureA2 a2-l22','le mot qui annonce la cause','Parce que introduit une phrase et à cause de un groupe nominal.'],
  ['loyersA2 a2-l18','le mot de comparaison','L’ordre des deux éléments et la différence annoncée sont respectés.'],
  ['creationA2 a2-l23','le repère de chaque étape','D’abord, ensuite et enfin placent les étapes dans l’ordre.'],
  ['depotA2 a2-l24','le lien d’opposition','Mais relie les deux idées. En revanche ouvre une seconde phrase.'],
]

const byUnit = new Map(targets.flatMap(([units,focus,criterion])=>
  units.split(' ').map(unit=>[unit,{focus,criterion}] as const)))
export function grammarTarget(unit:string,revision=2) {
  if (unit==='heureInvitation' && revision===3) return {focus:'il est ou à',criterion:'Il est indique l’heure actuelle. À précise l’heure d’une action.'}
  if (unit==='saisons' && revision===3) return {focus:'la préposition de temps',criterion:'Je dis au printemps, en été, en automne, en hiver et à Noël.'}
  if (unit==='descriptionLieu' && revision===3) return {focus:'c’est, ce sont ou il y a',criterion:'Présentez avec « c’est » au singulier et « ce sont » au pluriel. Indiquez une présence avec « il y a ».'}
  if (unit==='portrait' && revision===3) return {focus:'l’accord dans le portrait',criterion:'Avec être, accordez l’adjectif avec la personne. Avec avoir, regardez le nom décrit, par exemple les cheveux ou les yeux.'}
  if (unit==='caractere' && revision===3) return {focus:'l’accord de l’adjectif de caractère',criterion:'Repérez le genre et le nombre du sujet. Vérifiez la terminaison de l’adjectif.'}
  if (unit==='paysages' && revision===2) return {focus:'le mot après près ou au bord',criterion:'Dites « près du glacier », « près de la grotte », « au bord de l’eau » et « au bord des vignes ».'}
  if (unit==='a1-l18' && revision===2) return {focus:'la question à la réception',criterion:'Où demande le lieu. Utilisez est pour une chose et sont pour plusieurs.'}
  if (unit==='lieuxVille' && revision===2) return {focus:'le mot devant la destination',criterion:'Pour aller en ville, dites « au marché », « à la poste », « à l’épicerie » ou « aux boutiques du musée ».'}
  if (unit==='garde' && revision===2) return {focus:'devoir pour demander ou indiquer le chemin',criterion:'Dites « je dois » ou « nous devons » pour demander le chemin. Pour guider une personne, dites « tu dois » ou « vous devez », puis un verbe à l’infinitif.'}
  if (unit==='soins' && revision===2) return {focus:'il y a ou il manque',criterion:'Pour la quantité disponible, dites « il y a ». Pour ce qu’il reste à ajouter, dites « il manque ».'}
  if (unit==='consultation' && revision===2) return {focus:'les questions au cabinet',criterion:'Pour changer un rendez-vous, demandez un jour, une heure ou un service. Voici une demande polie. « Pouvez-vous avancer ma visite ? »'}
  if (unit==='symptomes' && revision===2) return {focus:'être ou avoir pour décrire un symptôme',criterion:'Accordez le verbe avec le sujet. On dit « je suis malade » et « j’ai mal ».'}
  if (unit==='monCorps' && revision===2) return {focus:'la partie du corps au singulier ou au pluriel',criterion:'Le nombre détermine l’article. Bras et index ne changent pas au pluriel.'}
  if (unit==='a1-l08' && revision===2) return {focus:'l’apostrophe dans les gestes de la toilette',criterion:'Écrivez me, te, se devant une consonne et m’, t’, s’ devant une voyelle ou un h muet.'}
  if (unit==='quotidien' && revision===2) return {focus:'la fréquence des activités',criterion:'Toujours, souvent et parfois suivent le verbe. Pour zéro fois, écrivez ne ou n’ avant le verbe, puis jamais.'}
  if (unit==='tempsJournee' && revision===2) return {focus:'le mot qui situe chaque action',criterion:'Rangez les heures du matin au soir. Pour la deuxième action, « puis » et « ensuite » conviennent.'}
  if (unit==='troisRepas' && revision===2) return {focus:'les repas et les rendez-vous à table',criterion:'Le pronom et le verbe correspondent au sujet. En Suisse romande, le dîner se prend à midi.'}
  if (unit==='materiel' && revision===2) return {focus:'la question sur le matériel',criterion:'Distinguez la personne, la chose, l’outil utilisé, le nombre et le lieu de rangement.'}
  if (unit==='devoirs' && revision===2) return {focus:'la question sur le travail à préparer',criterion:'La question permet de retrouver la réponse donnée. Distinguez la quantité, le délai et le temps nécessaire.'}
  if (unit==='a1-l07' && revision===2) return {focus:'la question sur l’horaire',criterion:'La question porte sur le jour, l’heure, la durée ou un autre moment.'}
  if (unit==='campus' && revision===2) return {focus:'la question pour trouver son chemin',criterion:'Distinguez le lieu du chemin à suivre. Pour une salle, dites « quelle ». Pour un étage, dites « quel ».'}
  if (unit==='inscription' && revision===2) return {focus:'la question à poser au guichet',criterion:'La question correspond au renseignement demandé. Pour un tarif en francs, utilisez combien.'}
  if (unit==='a2-l04' && revision===2) return {
    focus:'le passé composé des démarches à la commune',
    criterion:'Le sujet des notes reste le même. La démarche terminée est au passé composé avec avoir.',
  }
  if (unit==='forfaitA2' && revision===2) return {
    focus:'le mot de liaison et le passé composé',
    criterion:'Le mot de liaison situe l’action. Le passé composé avec avoir indique ce que la personne a fait.',
  }
  if (unit==='sejourA2' && revision===2) return {
    focus:'l’auxiliaire avoir et le participe reçu, fait ou envoyé',
    criterion:'Vérifiez la personne de l’auxiliaire et le sens de la démarche. Pour une lettre, identifiez qui écrit et qui la reçoit.',
  }
  if (revision===1 && ['salsaA2','a2-l07'].includes(unit)) return {focus:'le pronom de lieu',criterion:'Y remplace le lieu et se place devant le verbe.'}
  if (revision===1 && ['orientationA2','a2-l20'].includes(unit)) return {focus:'le pronom qui reprend la quantité',criterion:'En remplace le nom et le nombre est conservé.'}
  if (unit==='a1-l19' && revision===2) return {focus:'la forme du nom de sport après faire',criterion:'Le sport reste après faire avec du, de la ou de l’. Vérifiez le genre et la première lettre du nom du sport.'}
  if (unit==='a1-l17' && revision===2) return {focus:'la destination du vol',criterion:'Pour le pays d’arrivée, écrivez au devant un pays masculin qui commence par une consonne, aux devant un pluriel et en dans les autres cas de la série.'}
  if (unit==='bagages' && revision===2) return {focus:'le pays de départ du bagage',criterion:'Indiquez la provenance du bagage avec de, d’, du ou des, puis le nom du pays.'}
  if (unit==='formalites' && revision===2) return {focus:'le sens du trajet sur le document',criterion:'La provenance se dit avec de, d’, du ou des. La destination se dit avec en, au ou aux selon le pays.'}
  if (unit==='soignants' && revision===2) return {focus:'la personne ou le lieu du rendez-vous',criterion:'Conservez l’article après chez devant une personne. Pour un lieu, employez au, à la, à l’ ou aux.'}
  if (unit==='centres' && revision===2) return {focus:'la préposition du lieu de soins',criterion:'Vérifiez l’article du lieu indiqué. Avec à, le devient au et les devient aux. On conserve la et l’.'}
  if (unit==='a1-l12' && revision===2) return {focus:'la garniture du sandwich ou le goût du pain',criterion:'Le nom de la garniture détermine au, à la ou aux. Respectez le genre et le nombre de ce nom.'}
  if (unit==='viennoiseries' && revision===2) return {focus:'la reprise du produit par en',criterion:'En remplace le nom du produit avant le verbe. Le nombre reste après le verbe, y compris un et une.'}
  if (unit==='patisseries' && revision===2) return {focus:'la personne et les accents du verbe préférer',criterion:'La personne qui choisit détermine le verbe. Nous et vous gardent le deuxième é. Les autres personnes prennent un è.'}
  if (unit==='marche' && revision===2) return {focus:'la mesure et le produit du marché',criterion:'La commande reprend la quantité demandée et relie le fruit ou le légume à cette mesure avec de ou d’.'}
  if (unit==='recette' && revision===2) return {focus:'le lien entre la mesure et l’ingrédient',criterion:'L’élève conserve la mesure et place de devant une consonne ou d’ devant une voyelle ou un h muet.'}
  if (unit==='a1-l11' && revision===2) return {focus:'le refus d’un aliment au restaurant',criterion:'Le sujet ne change pas. Le verbe est encadré par ne ou n’ et pas. L’article devient de ou d’ devant le produit refusé.'}
  if (unit==='boissons' && revision===2) return {focus:'le supplément à ajouter ou à retirer',criterion:'Pour ajouter, utilisez avec et un article adapté à l’ingrédient. Pour retirer, utilisez sans suivi du nom seul.'}
  if (unit==='a1-l10' && revision===2) return {focus:'la demande polie en cabine',criterion:'Acceptez une demande polie qui respecte la personne indiquée. Avec je, dites voudrais ou pourrais. Avec nous, dites voudrions ou pourrions.'}
  if (unit==='tenue' && revision===2) return {focus:'le verbe porter et la couleur du vêtement',criterion:'Le verbe porter dépend de la personne. La couleur s’accorde avec le vêtement ou l’accessoire.'}
  if (unit==='accessoires' && revision===2) return {focus:'le démonstratif aux objets trouvés',criterion:'Vérifiez le nombre puis le genre. Devant un nom masculin singulier, dites ce sac et cet étui.'}
  if (unit==='couleurs' && revision===2) return {focus:'la couleur qui décrit le vêtement',criterion:'La couleur suit le nom et s’accorde avec lui. Au féminin, écrivez verte, blanche ou bleue.'}
  if (unit==='cadeaux' && revision===2) return {focus:'le verbe coûter dans la boutique',criterion:'Le cadeau commande coûte ou coûtent. Dans la question, cherchez le sujet après le verbe.'}
  if (unit==='matieres' && revision===2) return {focus:'le groupe avec être et la matière',criterion:'Choisissez est ou sont selon le nombre d’articles. N’ajoutez aucun article entre en et la matière.'}
  if (unit==='meteo' && revision===2) return {focus:'la formule du bulletin météo',criterion:'Distinguez il fait beau, il y a du soleil, le ciel est couvert et les verbes il neige ou il pleut.'}
  if (unit==='portrait' && revision===2) return {focus:'le verbe du portrait',criterion:'Vérifiez le sujet. Employez être avec grand ou jeune et avoir avec les cheveux, une barbe ou une moustache.'}
  if (unit==='dateInvitation' && revision===1) return {focus:'le mot devant la date',criterion:'On emploie le pour une date précise et en pour le mois ou l’année.'}
  if (unit==='heureInvitation' && revision===1) return {focus:'le mot heure au bon nombre',criterion:'Heure reste au singulier après une et prend un s à partir de deux.'}
  if (unit==='monVisage' && revision===1) return {focus:'le groupe avec yeux',criterion:'Le nom œil devient yeux au pluriel.'}
  if (unit==='saisons' && revision===1) return {focus:'le mot devant la saison',criterion:'On dit au printemps, en été, en automne et en hiver.'}
  if (unit==='etatCivil' && revision===1) return {focus:'la situation de famille',criterion:'Le mot qui indique l’état civil s’accorde avec la personne.'}
  if (unit==='mois' && revision===1) return {focus:'le mot devant le mois',criterion:'En introduit le mois de l’événement.'}
  if (unit==='caractere' && revision===1) return {
    focus:'être ou avoir pour décrire la personne',
    criterion:'Être introduit un adjectif et avoir un nom de qualité.',
  }
  return byUnit.get(unit)
}
