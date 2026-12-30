import { makeBank, type ExerciseCase } from '../model'

// La personne est fictive. Les mots de corpulence concernent seulement les dessins.
// Le détail fourni par la consigne suffit sans support couleur ni photo d’un élève.
const formes = {
  suis:['sommes','est'], es:['as','sont'], est:['a','sont'],
  sommes:['avons','sont'], êtes:['avez','est'], sont:['ont','est'],
  ai:['as','ont'], as:['es','a'], a:['est','ont'], avons:['sommes','ont'],
  avez:['êtes','a'], ont:['sont','a'],
} as const

type Portrait = [
  verbe: keyof typeof formes, phrase: string, situation: string, avant: string, consigne: string,
]
const portraits:Portrait[]=[
  ['est','Ma sœur … grande et mince.','On cherche votre sœur à la gare. Taille haute, silhouette fine. Comment la décrire ?','Mon frère est grand et mince.','Présentez votre sœur à la place de votre frère.'],
  ['ont','Les jumelles … les cheveux roux.','Dans la cour, deux jumelles se ressemblent. Couleur des cheveux • roux. Quel détail donner au professeur ?','La jumelle de Léa a les cheveux roux.','Commencez par « Les jumelles ».'],
  ['suis','Je … petit sur cette photo.','Noé montre une photo de son enfance. Il explique sa petite taille. Que dit-il avec « je » ?','Tu es petit sur cette photo.','Noé parle de lui. Employez « je ».'],
  ['avez','Vous … une barbe blanche.','Le coiffeur regarde la barbe de son client. Couleur • blanc. Comment la décrire en disant « vous » ?','Le client a une barbe blanche.','Adressez-vous au client avec « vous ».'],
  ['sont','Les guides … jeunes.','Au départ de la visite, on vous demande l’âge des guides. Ils ont vingt ans. Comment répondre avec « jeune » ?','Le guide est jeune.','Parlez de plusieurs guides.'],
  ['as','Tu … les cheveux courts maintenant.','Votre amie revient du salon avec les cheveux courts. Quel changement remarquez-vous chez elle ?','Elle a les cheveux courts maintenant.','Parlez à votre amie en la tutoyant.'],
  ['est','Dans la BD, le roi … gros.','Sur le dessin, le roi a une silhouette large. Comment le décrire avec « gros » ?','Dans la BD, la reine est grosse.','Remplacez la reine par le roi.'],
  ['avons','Nous … les cheveux bruns comme maman.','Votre frère et vous ressemblez à votre mère. Vos cheveux sont bruns comme les siens. Que dites-vous avec « nous » ?','Vous avez les cheveux bruns comme maman.','Les enfants répondent avec « nous ».'],
  ['êtes','Vous … la plus grande du groupe.','Une joueuse dépasse toutes ses partenaires. Comment lui dire poliment qu’elle est la plus grande du groupe ?','Tu es la plus grande du groupe.','Vouvoyez la joueuse.'],
  ['a','Le garçon au ballon … les cheveux blonds.','Sur le terrain, un garçon tient le ballon. Ses cheveux sont blonds. Comment le reconnaître ?','Les garçons au ballon ont les cheveux blonds.','Parlez d’un seul garçon au ballon.'],
  ['sommes','Nous … petites toutes les deux.','Deux amies cherchent une veste à leur taille. Elles sont petites. Comment parlent-elles de leur taille ensemble ?','Elles sont petites toutes les deux.','Les amies parlent en leur nom. Utilisez « nous ».'],
  ['est','Notre voisine … âgée.','Vous présentez une voisine de quatre-vingt-dix ans. Quel adjectif choisir pour son âge ?','Notre voisin est âgé.','Présentez la voisine.'],
  ['ont','Les acteurs … une fausse moustache.','Pour la pièce de théâtre, chaque acteur colle une moustache sous son nez. Quel accessoire ont-ils en commun ?','Cet acteur a une fausse moustache.','Commencez par « Les acteurs ».'],
  ['es','Tu … plus grand que papa.','Votre frère vient de dépasser votre père en taille. Comment le lui dire avec « tu » ?','Il est plus grand que papa.','Dites-le directement à votre frère.'],
  ['a','La danseuse … les cheveux longs et bruns.','On prépare le costume de la danseuse. Cheveux • longs, bruns. Quels détails donner à la costumière ?','Les danseuses ont les cheveux longs et bruns.','Décrivez une seule danseuse.'],
  ['sont','Ces deux cousins … minces.','On dessine les deux cousins de Mila. Leur silhouette est fine. Comment les décrire ensemble ?','Ce cousin est mince.','Commencez par « Ces deux cousins ».'],
  ['avez','Au soleil, vous … les cheveux très blonds.','Deux enfants rentrent des vacances. Le soleil a éclairci leurs cheveux blonds. Quel détail leur faites-vous remarquer ?','Au soleil, tu as les cheveux très blonds.','Adressez-vous aux deux enfants.'],
  ['suis','Sur le dessin, je … la plus jeune.','Lina montre le dessin de sa famille. Elle est la plus jeune. Comment le dit-elle ?','Sur le dessin, Lina est la plus jeune.','Lina prend la parole avec « je ».'],
  ['a','Mon oncle … une barbe courte.','Votre tante demande si la barbe de votre oncle est longue ou courte. Il vient de la couper. Que répondez-vous ?','Mes oncles ont une barbe courte.','Parlez de votre oncle au singulier.'],
  ['est','La petite fille au piano … rousse.','Au concert, vos amis cherchent une petite fille aux cheveux roux. Elle joue du piano. Comment la présenter avec « rousse » ?','Le petit garçon au piano est roux.','Décrivez une petite fille au piano.'],
  ['sommes','Dans cette équipe, nous … les plus âgés.','Vous et votre ami avez trente ans. Le reste de l’équipe a vingt ans. Comment vous situez-vous avec « nous » et « âgé » ?','Dans cette équipe, ils sont les plus âgés.','Les deux amis parlent ensemble à la première personne.'],
  ['as','Sous ton bonnet, tu … de longs cheveux.','Votre ami enlève son bonnet. Ses cheveux tombent sur ses épaules. Que lui dites-vous avec « de longs cheveux » ?','Sous mon bonnet, j’ai de longs cheveux.','Parlez à votre ami avec « tu » et « ton ».'],
  ['sont','Les enfants du premier rang … petits.','Pour la photo de classe, on met les petits devant. Comment décrire la taille des enfants du premier rang ?','L’enfant du premier rang est petit.','Parlez de tous les enfants du premier rang.'],
  ['ont','Mes tantes … les cheveux courts et blonds.','On confond souvent vos deux tantes. Elles ont la même coupe courte et la même couleur blonde. Quels indices donner ?','Ma tante a les cheveux courts et blonds.','Présentez vos tantes ensemble.'],
  ['êtes','Avec cette coiffure, vous … plus jeune.','Une cliente demande l’effet de sa nouvelle coiffure. Elle paraît plus jeune. Que lui dites-vous avec « vous » ?','Avec cette coiffure, elle est plus jeune.','Adressez-vous poliment à la cliente.'],
  ['est','Le géant du conte … très grand.','Vous racontez une histoire. Le géant peut toucher le toit de la maison. Comment décrire sa taille avec « très » ?','Les géants du conte sont très grands.','Il reste un seul géant dans le conte.'],
  ['avons','Mon père et moi, nous … une moustache.','Vous comparez votre visage à celui de votre père. Vous portez chacun une moustache. Quelle ressemblance expliquez-vous ?','Ton père et toi, vous avez une moustache.','Répondez avec « Mon père et moi, nous ».'],
  ['a','La médecin de garde … les cheveux roux.','Une patiente attend la médecin de garde. La médecin est rousse. Comment indiquer la couleur de ses cheveux avec « avoir » ?','La médecin de garde est rousse.','Utilisez « avoir les cheveux » au lieu de « être ».'],
  ['es','Comme ta mère, tu … grande.','Une fille ressemble à sa mère par la taille. Toutes les deux sont grandes. Comment le dites-vous à la fille ?','Comme sa mère, elle est grande.','Parlez à la fille avec « ta » et « tu ».'],
  ['sont','Les personnages du jeu … gros et petits.','Dans un jeu, les personnages ont un ventre rond et une petite taille. Comment les décrire avec « gros » et « petit » ?','Le personnage du jeu est gros et petit.','Décrivez plusieurs personnages du jeu.'],
  ['a','Le bébé … déjà des cheveux bruns.','Le bébé vient de naître. Sa mère est surprise de voir ses cheveux bruns. Qu’annonce-t-elle à la famille ?','Les bébés ont déjà des cheveux bruns.','Parlez d’un seul bébé.'],
  ['suis','Je … mince et plutôt grande.','Une actrice se décrit pour un rôle. Silhouette fine, taille assez haute. Que dit-elle à propos de sa silhouette et de sa taille ?','Il est mince et plutôt grand.','L’actrice se décrit avec « je ». Accordez les adjectifs.'],
  ['avez','Sur votre ancienne carte, vous … les cheveux longs.','Un agent regarde la carte d’un voyageur aux cheveux courts. Sur la photo, ses cheveux sont longs. Quelle différence lui signale-t-il ?','Sur sa vieille carte, le voyageur a les cheveux longs.','Vouvoyez le voyageur et remplacez « vieille » par « ancienne ».'],
  ['est','Mon grand-père … encore très mince.','Votre grand-père conserve la même silhouette fine depuis vingt ans. Comment le décrire avec « encore » et « mince » ?','Mes grands-parents sont encore très minces.','Parlez seulement de votre grand-père.'],
  ['ont','À la piscine, les nageuses … les cheveux attachés.','Avant de nager, les filles attachent leurs cheveux. Comment sont leurs cheveux à la piscine ?','À la piscine, la nageuse a les cheveux attachés.','Décrivez les nageuses ensemble.'],
  ['sommes','Nous … grands pour notre âge.','Deux garçons demandent des vélos pour adultes. Ils sont grands pour leur âge. Comment expliquent-ils leur demande ?','Ils sont grands pour leur âge.','Les garçons prennent la parole avec « nous » et « notre ».'],
  ['as','Sur la photo de classe, tu … une petite moustache.','Votre ami cherche un détail sur sa photo de classe. Vous voyez une petite moustache. Que lui dites-vous ?','Sur la photo de classe, Paul a une petite moustache.','Adressez-vous à Paul avec « tu ».'],
  ['sont','Les deux musiciennes … âgées.','Au festival, deux musiciennes de quatre-vingts ans jouent du violon. Comment donner une idée de leur âge ?','Les deux musiciens sont âgés.','Parlez des deux musiciennes.'],
  ['a','L’homme près du guichet … les cheveux courts et roux.','Votre ami travaille au guichet. Coupe • courte. Couleur • roux. Comment le décrire à un visiteur ?','Les hommes près du guichet ont les cheveux courts et roux.','Décrivez une seule personne. Commencez par « L’homme ».'],
  ['est','La souris de mon dessin … grosse.','Une souris imaginaire mange tout le fromage. Sur votre dessin elle a un gros ventre. Comment la décrire avec « gros » ?','Le chat de mon dessin est gros.','Remplacez le chat par la souris.'],
  ['êtes','Vous … tous les deux très minces.','Deux frères essaient des costumes. Ils ont tous les deux une silhouette fine. Comment leur parler avec « très mince » ?','Les frères sont tous les deux très minces.','Parlez aux deux frères avec « vous ».'],
  ['avons','Nous … des cheveux roux dans ma famille.','Vous parlez de votre famille au coiffeur. Tout le monde est roux. Comment le dire avec « nous » et « des cheveux » ?','Nous sommes roux dans ma famille.','Remplacez « être roux » par « avoir des cheveux roux ».'],
  ['es','Tu … encore jeune pour ce rôle.','On cherche un adulte pour jouer un grand-père. Votre ami a vingt ans. Que lui dites-vous avec « encore jeune » ?','Vous êtes encore jeune pour ce rôle.','Tutoyez le candidat.'],
  ['a','Le facteur … une barbe et une moustache.','Un voisin veut reconnaître le facteur. Il porte une barbe et une moustache. Quelle phrase dire avec « avoir » ?','Le facteur porte une barbe et une moustache.','Remplacez « porter » par « avoir ».'],
  ['suis','Je … la plus petite de la classe.','Aucune élève de la classe n’est plus petite que Nora. Comment se présente-t-elle avec « je » ?','Tu es la plus petite de la classe.','Nora parle de sa propre taille.'],
  ['ont','Les frères de Sara … les cheveux noirs et courts.','Sara décrit ses frères au photographe. Cheveux • noirs, courts. Quels détails donnez-vous sur les frères de Sara ?','Le frère de Sara a les cheveux noirs et courts.','Sara a plusieurs frères. Mettez le sujet au pluriel.'],
  ['est','Ma professeure de danse … très âgée.','Votre professeure de danse fête ses quatre-vingt-dix ans. Comment la présenter avec « très âgé » ?','Mon professeur de danse est très âgé.','Présentez une professeure de danse.'],
  ['avez','Pour le spectacle, vous … une longue barbe.','Deux magiciens préparent le spectacle. La barbe descend sur leur veste. Quel détail leur indiquez-vous avec « vous » ?','Pour le spectacle, les magiciens ont une longue barbe.','Parlez aux magiciens avec « vous ».'],
  ['sont','Les filles près du lac … blondes.','Une personne cherche des filles aux cheveux blonds au bord du lac. Comment les décrire avec « être » ?','Les filles près du lac ont les cheveux blonds.','Remplacez « avoir les cheveux blonds » par un adjectif avec « être ».'],
  ['ai','Comme mon père, j’… les cheveux bruns.','Un garçon a la même couleur de cheveux que son père. Tous deux sont bruns. Comment le garçon se décrit-il ?','Comme ton père, tu as les cheveux bruns.','Le garçon parle de lui avec « mon » et « je ».'],
]

function decrire([verbe,phrase,situation,avant,consigne]:Portrait):ExerciseCase {
  const [wrong,other]=formes[verbe]
  const avoir=['ai','a','as','ont','avez','avons'].includes(verbe)
  const sujet=phrase.split('…')[0]
  const rule=avoir?'Avec les cheveux, une barbe ou une moustache, utilisez avoir.':'Devant l’adjectif qui décrit la personne, utilisez être.'
  return [situation,phrase.replace('…','['+verbe+']'),wrong,other,avant,consigne,undefined,
    rule+' Ici, on écrit « '+sujet+verbe+' ».']
}

export const portraitsPhysiques=makeBank('portrait',
  'Je suis grande. Ils sont minces. Elle a les cheveux longs. Nous avons les cheveux bruns. Observez le sujet et le mot après le verbe.',
  'Écrivez une phrase avec être ou avoir au présent.',portraits.map(decrire),2)
