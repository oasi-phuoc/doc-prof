import { places, traits } from '../../grammaire/a1/description'
import type { Ecrit } from '../bank'

// Pour chaque lieu, une demande et une action utiles dans le même contexte.
const errands = [
  ['Un voisin nourrit votre canari pendant vos vacances.', 'Écrivez-lui où trouver la cage.', 'Donne des graines au canari.'],
  ['Lina a oublié son sac après le match.', 'Écrivez à Lina pour lui dire où est son sac.', 'Vérifie aussi les vestiaires.'],
  ['Un collègue prépare le café. Il cherche la tasse du client.', 'Indiquez à votre collègue où trouver la tasse.', 'Apporte aussi du lait.'],
  ['Votre sœur arrive en train. Vous lui prêtez votre vélo.', 'Précisez où vous avez laissé le vélo.', 'Prends le casque dans le panier.'],
  ['Il pleut. Amir cherche ses bottes chez vous.', 'Indiquez à Amir où prendre ses bottes.', 'Ferme bien les portes du placard.'],
  ['Le canari de votre voisin est sorti de sa cage. Vous l’avez retrouvé.', 'Prévenez votre voisin. Dites où se cache l’oiseau.', 'Ferme la fenêtre du salon.'],
  ['Une amie vient arroser vos plantes. Elle cherche les clés.', 'Expliquez où vous avez laissé les clés.', 'Range les clés après ta visite.'],
  ['Zoé vous aide à décorer votre chambre. Elle veut accrocher la photo de famille.', 'Écrivez à Zoé. Dites où placer la photo par rapport au lit.', 'Vérifie que la photo est droite.'],
  ['Le taxi attend votre frère. Il ne trouve plus sa valise.', 'Écrivez-lui où chercher sa valise.', 'Descends vite avec tes bagages.'],
  ['Un ami rapporte vos livres à la bibliothèque. Il ne les trouve pas dans votre salon.', 'Dites à votre ami où sont les livres.', 'Rapporte les livres avant midi.'],
  ['Votre équipe va commencer le match. Un joueur cherche le ballon.', 'Dites au joueur où se trouve le ballon.', 'Apporte le ballon sur le terrain.'],
  ['Votre colocataire veut lire ce soir. Vous avez déplacé la lampe.', 'Expliquez où vous avez installé la lampe.', 'Éteins la lumière avant de dormir.'],
  ['Votre frère cherche le savon dans votre salle de bains.', 'Indiquez à votre frère où est le savon.', 'Utilise la serviette blanche.'],
  ['Sara prépare une affiche. Elle a besoin de vos ciseaux.', 'Aidez Sara à trouver les ciseaux.', 'Découpe les photos du journal.'],
  ['Un ami vous aide à ranger la cuisine. Il cherche la poubelle.', 'Indiquez où se trouve la poubelle.', 'Change le sac ce soir.'],
  ['Un ami arrive à la gare. Il cherche le bus pour le centre.', 'Écrivez à votre ami pour lui dire où le bus attend.', 'Montre ton billet au chauffeur.'],
  ['Votre ami cherche une pharmacie. Il est devant la poste.', 'Situez la pharmacie par rapport à la poste.', 'Demande conseil au pharmacien.'],
  ['Une nouvelle élève cherche les toilettes du centre.', 'Expliquez à cette élève où sont les toilettes.', 'Reviens ensuite dans la salle.'],
  ['Un collègue fait les courses pour le bureau. Il ne trouve pas la caisse.', 'Dites à votre collègue où payer.', 'Garde bien le ticket.'],
  ['Vous gardez le chat de votre sœur. Elle s’inquiète car elle ne le voit pas à son retour.', 'Rassurez votre sœur et dites où se cache le chat.', 'Parle doucement pour ne pas lui faire peur.'],
  ['Paul va sortir. Il ne retrouve pas son manteau.', 'Écrivez à Paul où retrouver son manteau.', 'Prends aussi une écharpe.'],
  ['Une amie prépare la table pour le dîner. Elle demande où mettre les verres.', 'Indiquez où placer les verres par rapport aux assiettes.', 'Ajoute une carafe au milieu.'],
  ['Un élève découvre son poste informatique. Il cherche la souris.', 'Aidez-le à repérer la souris près du clavier.', 'Clique sur le dossier bleu.'],
  ['Vous emménagez dans un studio. Un ami installe le miroir.', 'Expliquez à votre ami où accrocher le miroir.', 'Vérifie la hauteur avant de percer.'],
  ['Une amie dort chez vous. Elle a froid et cherche une couverture.', 'Dites à votre amie où prendre la couverture.', 'Referme la fenêtre cette nuit.'],
]
export const descriptionLieu:Ecrit[]=errands.map(([story,task,next],i)=>{
  const [noun,position]=places[i]
  const subject=noun[0].toUpperCase()+noun.slice(1)
  const reply=subject+(noun.startsWith('les ')?' sont ':' est ')+position+'.'
  return [subject+' '+position,story,story+' Vous souhaitez aussi donner un conseil.',
    task,'Bonjour ! '+reply,task+' Ajoutez un conseil.',reply+' '+next]
})

const contexts = [
  'À la caisse du magasin','Avant un exposé','Au restaurant','Pendant les devoirs','Le premier jour de classe',
  'À la fête du quartier','Dans les escaliers','Lors d’une discussion difficile','À la répétition de musique','À la réunion des parents',
  'Dans la salle d’attente','Pendant une sortie de groupe','En préparant son examen','Au café de l’immeuble','En visite au musée',
  'À l’atelier de peinture','Lors d’un désaccord','Pour choisir une activité','Au centre de loisirs','Pendant un exercice compliqué',
  'Au pique-nique','En promenade','À la réception de l’hôtel','Pendant le repas de famille','Au départ de la course',
]
const details = [
  'La file avance lentement.', 'Il doit présenter son projet.', 'Le serveur lui apporte un verre.', 'Le groupe apprend un nouveau mot.', 'Les élèves se présentent.',
  'Tout le monde rit.', 'Le sac est très lourd.', 'Deux amis ne sont pas d’accord.', 'Le concert commence bientôt.', 'Les parents arrivent à tour de rôle.',
  'Le médecin a du retard.', 'Le bus ne passe plus.', 'La date du test approche.', 'La radio ne marche plus.', 'Le guide explique un tableau.',
  'Les enfants choisissent leurs couleurs.', 'Les voisins discutent du bruit.', 'Le club cherche une idée.', 'La monitrice est encore occupée.', 'La première réponse est fausse.',
  'Un ami a oublié son sandwich.', 'Il reste une grande côte à monter.', 'Les clients arrivent de nuit.', 'La famille parle du travail.', 'Le chemin descend vers le lac.',
]
export const caractere:Ecrit[]=contexts.map((where,i)=>{
  const [name,quality,action]=traits[i]
  const easy=where+', '+name+' '+action+'.'
  const first=name+(i%2?' a ':' est ')+quality+'.'
  const task='Décrivez '+name+' avec « '+quality+' ».'
  const challenge='Décrivez '+name+' en deux phrases avec « '+quality+' ».'
  return [where+' avec '+name,easy,details[i]+' '+easy,
    task,first,challenge,easy+' '+first]
})
