import type { GrammarBank } from '@/grammaire/curriculum/types'

// Chaque geste concerne la personne qui remplace le sujet. Un changement
// de nombre exige aussi le passage de « est » à « sont ».
type Row = [indice:string, depart:string, qualite:string, cible:string, accord:string, raison:string]
const situations:Row[] = [
  ['La responsable prépare le matériel la veille.', 'Le stagiaire','organisé','La responsable','organisée','Au féminin, ajoutez un e après é.'],
  ['Les apprenties rangent chaque outil à sa place.', 'La mécanicienne','soigneuse','Les apprenties','soigneuses','Plusieurs apprenties, donc sont et un s à soigneuse.'],
  ['Notre voisin de bureau nous aide à porter les dossiers.', 'Ma collègue','gentille','Notre voisin de bureau','gentil','Au masculin, gardez un seul l et retirez le e.'],
  ['Les caissiers disent bonjour avant chaque vente.', 'Le vendeur','poli','Les caissiers','polis','Ils sont plusieurs. Ajoutez un s.'],
  ['La nouvelle collègue arrive dix minutes avant le premier client.', 'Le directeur','ponctuel','La nouvelle collègue','ponctuelle','Doublez le l avant le e du féminin.'],
  ['Les deux magasiniers vérifient ensemble chaque quantité.', 'Le magasinier','précis','Les deux magasiniers','précis','Précis porte déjà un s. Le verbe seul marque le pluriel.'],
  ['La secrétaire écoute toutes les questions avant de répondre.', 'Le réceptionniste','attentif','La secrétaire','attentive','La fin if devient ive au féminin.'],
  ['Les formatrices expliquent la consigne une deuxième fois sans se fâcher.', 'Le chef','patient','Les formatrices','patientes','Passez au féminin, puis au pluriel. Ajoutez es.'],
  ['Le livreur attend sans faire de bruit.', 'Les clients','calmes','Le livreur','calme','Une personne. Retirez le s du pluriel.'],
  ['Les vendeuses saluent les enfants avec le sourire.', 'Le commerçant','souriant','Les vendeuses','souriantes','Le e marque le féminin et le s marque le pluriel.'],

  ['Ma cheffe propose un nouvel atelier à chaque réunion.', 'Mon collègue','créatif','Ma cheffe','créative','Au féminin, remplacez if par ive.'],
  ['Les chauffeurs passent lentement près de l’école.', 'La conductrice','prudente','Les chauffeurs','prudents','Retirez le e du féminin, puis ajoutez le s du pluriel.'],
  ['Notre apprentie termine ses commandes avant midi.', 'Notre apprenti','rapide','Notre apprentie','rapide','Rapide a déjà un e aux deux genres.'],
  ['Le chef de quai garde le sourire pendant la panne.', 'Les hôtesses','souriantes','Le chef de quai','souriant','Revenez au masculin singulier. Retirez es.'],
  ['Les nouvelles recrues vont facilement vers les collègues.', 'Mon voisin','sociable','Les nouvelles recrues','sociables','Le féminin de sociable ne change pas. Ajoutez un s au pluriel.'],
  ['La responsable du dépôt contrôle les factures une par une.', 'Les comptables','précis','La responsable du dépôt','précise','Gardez le s de précis et ajoutez un e.'],
  ['Mes collègues changent leur horaire pour me remplacer.', 'Mon chef','serviable','Mes collègues','serviables','Serviable prend un s au pluriel.'],
  ['Le stagiaire rend un portefeuille trouvé à l’accueil.', 'Les stagiaires','honnêtes','Le stagiaire','honnête','Le sujet est singulier. Retirez le s.'],
  ['Ma collègue remercie même les personnes très pressées.', 'Mon collègue','poli','Ma collègue','polie','Ajoutez un e au féminin.'],
  ['Les agentes de sécurité savent agir en cas de danger.', 'Le gardien','courageux','Les agentes de sécurité','courageuses','La fin eux devient euse, puis euses au pluriel.'],

  ['Le technicien remet la machine en marche en deux minutes.', 'Les techniciennes','efficaces','Le technicien','efficace','Un seul technicien. Retirez le s final.'],
  ['Les aides de cuisine apportent le repas d’un collègue malade.', 'La serveuse','solidaire','Les aides de cuisine','solidaires','Solidaire garde le e et prend le s du pluriel.'],
  ['La boulangère prépare seule la pâte dès cinq heures.', 'Le pâtissier','travailleur','La boulangère','travailleuse','La fin eur devient euse pour cet adjectif.'],
  ['Les deux chefs suivent chaque dossier jusqu’à la fin.', 'La directrice','sérieuse','Les deux chefs','sérieux','Au masculin, sérieuse devient sérieux. Le x reste au pluriel.'],
  ['Le concierge éteint les lampes des salles vides.', 'Les gardiennes','économes','Le concierge','économe','Le singulier ne prend pas de s.'],
  ['La préparatrice n’oublie jamais une seule étiquette.', 'Le préparateur','rigoureux','La préparatrice','rigoureuse','La fin eux devient euse au féminin.'],
  ['Les infirmières restent près du patient inquiet.', 'L’infirmier','doux','Les infirmières','douces','Le féminin de doux est douce. Ajoutez le s du pluriel.'],
  ['Notre collègue Tom cherche une solution à chaque problème.', 'Notre collègue Ana','positive','Notre collègue Tom','positif','La fin ive devient if au masculin.'],
  ['La dessinatrice attend le silence pour terminer son plan.', 'Les dessinateurs','concentrés','La dessinatrice','concentrée','Passez au singulier, puis ajoutez le e du féminin.'],
  ['Les apprentis font le travail sans demander de l’aide.', 'Le mécanicien','autonome','Les apprentis','autonomes','Plusieurs apprentis, donc sont et autonomes.'],

  ['La vendeuse aide un client à trouver le bon rayon.', 'Le caissier','aimable','La vendeuse','aimable','Le mot se termine déjà par e. Le féminin ne change pas.'],
  ['Les patrons ouvrent la porte aux nouveaux employés.', 'La patronne','accueillante','Les patrons','accueillants','Le sujet est masculin pluriel. Retirez le e et ajoutez un s.'],
  ['Le nouveau collègue parle peu devant l’équipe.', 'Les nouvelles collègues','timides','Le nouveau collègue','timide','Le e reste au masculin. Seul le s du pluriel disparaît.'],
  ['La fleuriste invente une décoration pour la vitrine.', 'Le décorateur','inventif','La fleuriste','inventive','Inventif devient inventive au féminin.'],
  ['Nos voisins de bureau arrivent à l’heure à tous les rendez-vous.', 'Notre voisine','ponctuelle','Nos voisins de bureau','ponctuels','Au masculin, un seul l. Ajoutez s pour plusieurs voisins.'],
  ['La cheffe de service dit clairement ce qui ne va pas.', 'Le chef de service','franc','La cheffe de service','franche','Au féminin, franc devient franche.'],
  ['Le réceptionniste se fait du souci avant la visite du directeur.', 'Les réceptionnistes','nerveuses','Le réceptionniste','nerveux','Au masculin singulier, nerveux se termine par x.'],
  ['Les aide-soignantes se proposent pour le service du dimanche.', 'L’aide-soignant','volontaire','Les aide-soignantes','volontaires','Volontaire prend un s pour plusieurs personnes.'],
  ['La directrice confie des tâches simples à chaque débutant.', 'Les directeurs','attentifs','La directrice','attentive','Retirez le s et changez if en ive.'],
  ['Les deux cuisinières distribuent leurs réserves de nourriture.', 'Le cuisinier','généreux','Les deux cuisinières','généreuses','Au féminin pluriel, remplacez eux par euses.'],

  ['Mon collègue classe les bons de livraison par date.', 'Mes collègues','ordonnés','Mon collègue','ordonné','Au singulier, gardez le é et retirez le s.'],
  ['La monteuse assemble les pièces sans les abîmer.', 'Le monteur','habile','La monteuse','habile','Habile s’écrit de la même façon au féminin.'],
  ['Les deux apprentis posent des questions sur chaque outil.', 'La stagiaire','curieuse','Les deux apprentis','curieux','Au masculin pluriel, gardez le x de curieux, sans s supplémentaire.'],
  ['Ma collègue accepte de tester une autre méthode.', 'Mon collègue','ouvert','Ma collègue','ouverte','Ajoutez un e au féminin.'],
  ['La responsable partage le travail en parts égales.', 'Les chefs','justes','La responsable','juste','Le mot reste identique au féminin. Retirez le s du pluriel.'],
  ['Les animatrices rient avec les visiteurs au début de la visite.', 'L’animateur','joyeux','Les animatrices','joyeuses','Joyeux devient joyeuse, puis joyeuses au pluriel.'],
  ['Le gardien de nuit reste à son poste malgré la fatigue.', 'Les gardiennes','courageuses','Le gardien de nuit','courageux','Revenez au masculin singulier en eux.'],
  ['La collègue du soir laisse un message clair à l’équipe du matin.', 'Le collègue du matin','précis','La collègue du soir','précise','Le s fait partie du mot précis. Ajoutez un e.'],
  ['Les techniciens tiennent toujours leurs promesses.', 'La technicienne','fiable','Les techniciens','fiables','Fiable prend un s au pluriel.'],
  ['Notre nouvelle employée suit un cours après le travail.', 'Notre nouvel employé','motivé','Notre nouvelle employée','motivée','Après le é du masculin, ajoutez un e.'],
]

const activityId='gram-ex-f7-curriculum-collegues'
export const colleagues:GrammarBank={
  schemaVersion:1,revision:'fle-a1-l09-collegues-1',activityId,subthemeId:'f7',topic:'gram-decrire',level:'A1',
  label:'Décrire un collègue ou une équipe',objective:'Accorder être et l’adjectif avec le nouveau sujet dans un portrait professionnel.',
  editorialStatus:'reviewed',review:{reviewer:'Codex',date:'2026-12-30',humanReview:'pending',note:'Contrôle des formes et de la correction. Essai en classe à réaliser.'},
  presentations:['transform'],instructions:{transform:'Lisez la situation. Changez le sujet et accordez le verbe être et l’adjectif.'},
  units:situations.map(([cue,initial,adjective,targetSubject,target,reason],position)=>{
    const verb=(s:string)=>/^(Les |Mes |Nos )/.test(s)?'sont':'est'
    return {
      id:activityId+'-'+(position+1),kind:'transform',cue,
      prompt:initial+' '+verb(initial)+' '+adjective+'.',targetSubject,
      answers:[targetSubject+' '+verb(targetSubject)+' '+target+'.'],
      explanation:reason,source:{path:'src/fle/grammaire/a1/collegues.ts',typeId:activityId,position,partition:'fle'},
    }
  }),
}
