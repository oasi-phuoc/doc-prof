import { places, traits } from '../../grammaire/a1/description'
import type { Ecrit } from '../bank'

// Pour chaque lieu, une demande et une action utiles dans le même contexte.
const errands = [
  ['Le canari a faim.','Dites où trouver la cage.','Donne des graines au canari.'],
  ['Après le match, Lina a oublié son sac.','Aidez Lina à retrouver ses affaires.','Vérifie aussi les vestiaires.'],
  ['Un client demande une tasse.','Guidez le serveur près de la théière.','Apporte aussi du lait.'],
  ['Votre sœur arrive en train.','Précisez où vous avez laissé le vélo.','Prends le casque dans le panier.'],
  ['Il pleut et Amir va sortir.','Indiquez à Amir où prendre ses bottes.','Ferme bien les portes du placard.'],
  ['Le canari est sorti de sa cage.','Prévenez votre voisin. Où se cache l’oiseau ?','Ferme la fenêtre du salon.'],
  ['Une amie vient arroser les plantes.','Expliquez comment récupérer les clés.','Range les clés après ta visite.'],
  ['Vous prêtez votre chambre à Zoé.','Indiquez la place de la photo de famille.','Laisse la photo à sa place.'],
  ['Le taxi attend déjà votre frère.','Écrivez-lui où chercher sa valise.','Descends vite avec tes bagages.'],
  ['La bibliothèque ferme bientôt.','Aidez un ami à récupérer les livres.','Rapporte les livres avant midi.'],
  ['Le cours de sport commence.','Montrez par écrit où se trouve le ballon.','Apporte le ballon sur le terrain.'],
  ['Votre colocataire veut lire ce soir.','Expliquez où vous avez installé la lampe.','Éteins la lumière avant de dormir.'],
  ['Un invité veut se laver les mains.','Indiquez où vous gardez le savon.','Utilise la serviette blanche.'],
  ['Le groupe prépare une affiche.','Aidez Sara à trouver les ciseaux.','Découpe les photos du journal.'],
  ['La cuisine doit rester propre.','Précisez la position de la poubelle.','Change le sac ce soir.'],
  ['Un voyageur manque son départ.','Envoyez le lieu où attend le bus.','Montre ton billet au chauffeur.'],
  ['Votre ami doit acheter un médicament.','Situez la pharmacie par rapport à la poste.','Demande conseil au pharmacien.'],
  ['Une nouvelle élève visite le centre.','Indiquez le chemin des toilettes.','Reviens ensuite dans la salle.'],
  ['Un collègue termine ses achats.','Dites où payer avant de sortir.','Garde bien le ticket.'],
  ['Le chat se cache pendant la visite.','Rassurez sa propriétaire et situez le chat.','Parle doucement pour ne pas lui faire peur.'],
  ['Il fait froid dehors.','Écrivez à Paul où retrouver son manteau.','Prends aussi une écharpe.'],
  ['Une amie prépare la table.','Donnez la position des verres pour le dîner.','Ajoute une carafe au milieu.'],
  ['Un élève découvre son poste informatique.','Aidez-le à repérer la souris.','Clique sur le dossier bleu.'],
  ['Vous emménagez dans un studio.','Expliquez où accrocher le miroir.','Vérifie la hauteur avant de percer.'],
  ['Une amie dort chez vous.','Dites où prendre la couverture.','Referme la fenêtre cette nuit.'],
]
export const descriptionLieu:Ecrit[]=errands.map(([story,task,next],i)=>{
  const [noun,position]=places[i]
  const subject=noun[0].toUpperCase()+noun.slice(1)
  const reply=subject+(noun.startsWith('les ')?' sont ':' est ')+position+'.'
  const easy=story+' Indice : '+position+'.'
  return [subject+' à retrouver',easy,easy+' Autre information : « '+next+' »',
    task,'Bonjour ! '+reply,task+' Ajoutez la consigne utile.',reply+' '+next]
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
