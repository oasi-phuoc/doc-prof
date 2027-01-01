import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Les réponses reprennent le point de vue de la personne qui parle.
// L’indice explique le refus ou la correction apportée à l’annonce.
const messages=lines(`
l’invitation/Tu acceptes mon invitation/Je/accepte/ton invitation/Je travaille ce jour-là.
la fête/Vous êtes libres pour la fête/Nous/sommes/libres pour la fête/Nous avons cours.
l’anniversaire/Ta sœur vient à mon anniversaire/Ma sœur/vient/à ton anniversaire/Elle est en vacances.
le pique-nique/On mange dehors dimanche/On/mange/dehors dimanche/Il pleut.
le barbecue/Tu peux allumer le barbecue/Je/peux/allumer le barbecue/Le feu est interdit ici.
le restaurant/Les collègues dînent au restaurant/Les collègues/dînent/au restaurant/Ils mangent au bureau.
la musique/Vous aimez cette musique/Nous/aimons/cette musique/Elle est trop forte.
la boîte de chocolats/Je peux ouvrir les chocolats/Tu/peux/ouvrir les chocolats/C’est un cadeau pour Ali.
le gâteau/La pâtisserie livre le gâteau/La pâtisserie/livre/le gâteau/Il faut aller le chercher.
la bougie/On souffle les bougies maintenant/On/souffle/les bougies maintenant/On attend papa.
la décoration de fête/Tu accroches la décoration au mur/Je/accroche/la décoration au mur/Je la pose sur la table.
la carte postale/Vous avez son adresse pour la carte/Nous/avons/son adresse pour la carte/Elle a déménagé.
le bonbon/Les enfants veulent les bonbons au citron/Les enfants/veulent/les bonbons au citron/Ils préfèrent la fraise.
le jeu de société/Tu connais les règles du jeu/Je/connais/les règles du jeu/C’est ma première partie.
la promenade/La promenade commence ici/La promenade/commence/ici/Le départ est à la gare.
l’invitation/Vous envoyez les invitations par la poste/Nous/envoyons/les invitations par la poste/Nous écrivons un courriel.
la fête/Je dois payer pour la fête/Tu/dois/payer pour la fête/L’entrée est gratuite.
l’anniversaire/Ton fils fête ses dix ans/Mon fils/fête/ses dix ans/Il a neuf ans.
le pique-nique/Tu viens au pique-nique du club/Je/viens/au pique-nique du club/Je garde ma nièce.
le barbecue/Vous organisez le barbecue au parc/Nous/organisons/le barbecue au parc/Nous le faisons au jardin.
le restaurant/La terrasse est ouverte ce soir/La terrasse/est/ouverte ce soir/Il fait trop froid.
la musique/Nous devons apporter les enceintes/Vous/devez/apporter les enceintes/Il y en a déjà deux.
la boîte de chocolats/Nina mange les chocolats aux noix/Nina/mange/les chocolats aux noix/Elle est allergique.
le gâteau/Tu fais le gâteau toi-même/Je/fais/le gâteau moi-même/Je le commande.
la bougie/Les bougies sont dans la cuisine/Les bougies/sont/dans la cuisine/Regarde dans le salon.
la décoration de fête/Vous décorez la salle vendredi/Nous/décorons/la salle vendredi/Elle est disponible samedi.
la carte postale/Tu écris la carte en allemand/Je/écris/la carte en allemand/Je préfère écrire en français.
le bonbon/On donne les bonbons avant le repas/On/donne/les bonbons avant le repas/C’est pour le dessert.
le jeu de société/Vous restez pour la partie de cartes/Nous/restons/pour la partie de cartes/Notre bus arrive.
la promenade/Je peux prendre mon chien au musée/Tu/peux/prendre ton chien au musée/Les animaux restent dehors.
l’invitation/Tes cousins répondent par téléphone/Mes cousins/répondent/par téléphone/Ils envoient un message.
la fête/Tu es disponible samedi soir/Je/suis/disponible samedi soir/Je vais au théâtre.
l’anniversaire/Vous préparez la surprise chez vous/Nous/préparons/la surprise chez nous/On se retrouve au café.
le pique-nique/Tes amis arrivent à vélo/Mes amis/arrivent/à vélo/Ils prennent le train.
le barbecue/On invite tout le quartier/On/invite/tout le quartier/Il y a seulement dix places.
le restaurant/Tu réserves la grande table/Je/réserve/la grande table/Nous sommes trois.
la musique/Le groupe joue après minuit/Le groupe/joue/après minuit/Le concert finit à onze heures.
la boîte de chocolats/Je dois apporter les chocolats/Tu/dois/apporter les chocolats/Ta présence suffit.
le gâteau/Vous servez le gâteau au chocolat/Nous/servons/le gâteau au chocolat/Nous proposons une tarte.
la bougie/Tu as les allumettes pour les bougies/Je/ai/les allumettes pour les bougies/Elles sont chez Luc.
la décoration de fête/Les voisins installent les lampes dehors/Les voisins/installent/les lampes dehors/Ils décorent la salle.
la carte postale/On achète la carte ici/On/achète/la carte ici/La boutique est fermée.
le bonbon/Tu partages tes bonbons avec le bébé/Je/partage/mes bonbons avec le bébé/Il est trop petit.
le jeu de société/Vous apportez les jeux pour la soirée/Nous/apportons/les jeux pour la soirée/Le club les prête.
la promenade/Tes parents participent à la balade/Mes parents/participent/à la balade/Ils rentrent après le repas.
l’invitation/Tu veux venir au bal/Je/veux/venir au bal/Je préfère le cinéma.
la fête/Le dernier train attend les invités/Le dernier train/attend/les invités/Il part à l’heure.
l’anniversaire/Vous pouvez passer à midi/Nous/pouvons/passer à midi/Nous travaillons jusqu’à deux heures.
le pique-nique/Je prends le panier rouge/Tu/prends/le panier rouge/Il est cassé.
le restaurant/Tu sors avec nous ce soir/Je/sors/avec vous ce soir/Je rentre tôt.`)

const refus=makeBank('a1-l03',
  'Répondez non. Ne ou n’ et pas encadrent le verbe conjugué. Dans « Je ne peux pas venir », venir reste à la fin.',
  'Répondez à la question par une phrase négative avec le verbe de départ.',
  messages.map(row=>{
    const [carte,question,sujet,verbe,fin,indice]=row.split('/')
    const voyelle=/^[aeéio]/.test(verbe)
    const ne=voyelle?'n’':'ne '
    const reponse=ne+verbe+' pas'
    const source=(sujet==='Je' && voyelle?'J’':sujet+' ')+verbe+' '+fin+'.'
    return task(sujet+' ['+reponse+'] '+fin+'.',[verbe+' ne pas', 'ne pas '+verbe],
      source,'Répondez non à la question « '+question+' ? »',
      indice+' '+question+' ?',carte+' • '+indice,
      'Placez « '+ne.trim()+' » avant « '+verbe+' » et « pas » juste après.')
  }),2)

// Les cartes précisent ce qui est apporté au buffet ou partagé sur place.
// Un groupe de deux personnes ne se conjugue pas comme un sujet singulier.
const preparatifs=lines(`
le biscuit/Je/p/les biscuits avec ma voisine
la grenadine/Tu/a/une bouteille de grenadine au parc
le plateau/Le serveur/a/le plateau de fruits
le verre/Nous/a/les verres pour la limonade
la fourchette/Vous/p/le paquet de fourchettes entre les deux tables
l’assiette/Léa et Ali/a/des assiettes pour les invités
le couteau/Je/a/un couteau pour couper le pain
la serviette en papier/Les parents/p/les serviettes en papier entre les groupes
le saladier/Nous/a/le grand saladier de pâtes
la nappe/Nora/a/une nappe à fleurs pour la fête
les chips/Vous/p/les chips avec les autres joueurs
la salade de fruits/Nous/p/la salade de fruits en six portions
la pizza/Tu/p/ta pizza avec ton frère
le panier/Mes amis/a/un panier de pommes du jardin
la portion/Il/p/sa portion de riz avec son fils
le biscuit/La classe/a/des biscuits au chocolat
la grenadine/Nous/p/la grenadine entre quatre enfants
le plateau/Vous/a/le plateau de fromages à midi
le verre/Tu/a/un verre pour chaque élève
la fourchette/Je/a/des fourchettes pour le dessert
l’assiette/Mon père et moi/p/une assiette de frites
le couteau/Les cuisiniers/a/leurs couteaux dans une boîte
la serviette en papier/Elle/a/des serviettes rouges pour Noël
le saladier/Tu/p/le contenu du saladier avec tes amis
la nappe/Vous/a/la nappe blanche du restaurant
les chips/Je/p/mon paquet de chips à la pause
la salade de fruits/Les voisins/a/la salade de fruits dans une glacière
la pizza/Les enfants/p/une pizza en huit parts
le panier/Nina et toi/p/le panier de poires avec le groupe
la portion/Nous/a/deux portions de gratin au buffet
le biscuit/Tu/p/le dernier biscuit avec moi
la grenadine/Mon oncle/a/le sirop de grenadine pour la buvette
le plateau/Nous/p/un plateau de petits sandwichs
le verre/Je/a/des verres propres au comptoir
la fourchette/Lina et Zoé/a/les fourchettes et les cuillères
l’assiette/Vous/p/l’assiette de légumes avec vos collègues
le couteau/On/a/le couteau à gâteau de mamie
la serviette en papier/Tu/a/un paquet de serviettes en papier
le saladier/Les deux sœurs/a/un saladier de tomates
la nappe/Je/a/la nappe du pique-nique
les chips/Son frère/p/le bol de chips avec ses cousins
la salade de fruits/Vous/a/le dessert dans un saladier bleu
la pizza/Mon fils et moi/a/les pizzas du four à bois
le panier/Elles/p/le contenu du panier entre les familles
la portion/Tu/a/ta portion de poulet dans une boîte
le biscuit/Nous/p/les biscuits secs avec les visiteurs
la grenadine/Je/p/ma bouteille de sirop avec toi
le plateau/Les collègues/p/un plateau de tartines à la récréation
l’assiette/On/p/la dernière assiette de pâtes
la pizza/Vous/p/les parts de pizza entre les invités`)

const verbes={
  a:['apporte','apportes','apporte','apportons','apportez','apportent'],
  p:['partage','partages','partage','partageons','partagez','partagent'],
}
export const buffet=makeBank('buffet',
  'J’apporte le pain. Nous partageons le gâteau. Avec nous, gardez le e dans « partageons ».',
  'Écrivez la phrase du buffet avec le verbe au présent.',
  preparatifs.map((row,i)=>{
    const [carte,sujet,code,fin]=row.split('/')
    const n=sujet==='Je'?0:sujet==='Tu'?1:sujet==='Nous'||sujet.endsWith(' et moi')?3:
      sujet==='Vous'||sujet.endsWith(' et toi')?4:/^(Les |Mes |Elles|.* et )/.test(sujet)?5:2
    const infinitif=code==='a'?'apporter':'partager'
    const verbe=verbes[code as keyof typeof verbes][n]
    const personne=sujet==='Je' && code==='a'?'J’':sujet+' '
    const source=sujet+' ('+infinitif+') '+fin+'.'
    const autres=[...new Set(verbes[code as keyof typeof verbes])].filter(v=>v!==verbe)
    const erreurs=verbe==='partageons'?['partagons','partagez']:[autres[i%4],autres[(i+1)%4]]
    const raison=verbe==='partageons'?'Avec « nous », gardez e entre g et ons.':
      'Avec « '+sujet+' », écrivez « '+verbe+' ».'
    return task(personne+'['+verbe+'] '+fin+'.',erreurs,source,'Mettez le verbe au présent.',
      'Pour le buffet, comment compléter « '+source+' » ?',carte+' • '+infinitif,raison)
  }),2)

export const invitationsEtBuffet=[refus,buffet]
