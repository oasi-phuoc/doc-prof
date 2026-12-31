import { makeBank } from '../model'
import { lines,task,vowel } from '../a1/support'

// La raison est soit une proposition avec verbe (V), soit un groupe
// nominal (N). Les deux types sont repérés dans chaque situation.
const dossiers=lines(`
Je corrige mon CV/V/il manque la date de mon stage
La candidate recommence sa lettre/N/les fautes de français
Le recruteur appelle Paul/V/une page est vide
Nous retardons notre envoi/N/la panne du site
Tu ajoutes ton permis/V/le poste demande de conduire
Mon courriel revient/N/l’adresse incorrecte
L’agence refuse le fichier/N/le format de la pièce jointe
Vous demandez un certificat/V/votre ancien employeur a oublié de le joindre
J’imprime mon dossier/V/aucun ordinateur ne fonctionne à la maison
Elle recommence la photo/N/une tache sur son pull
Le conseiller propose une seule page/V/mon parcours est court
On lit mal le numéro/N/le pli du papier
Le candidat retire une phrase/V/elle se répète
La cheffe doute de mon expérience/N/les dates contradictoires sur mon CV
Nous traduisons le diplôme/V/la société travaille en allemand
Tu écris ton nouveau numéro/V/il a changé en janvier
La signature disparaît/N/l’encre trop claire
Je joins ma lettre en PDF/V/le formulaire refuse les autres formats
Son dossier reste en attente/N/une référence manquante
La conseillère relit les dates/V/on ne voit pas la fin du stage
Mes coordonnées sont fausses/N/un ancien modèle de CV
Tu précises tes langues/V/les clients parlent aussi italien
Les candidats envoient leurs dossiers par courrier/N/la fermeture du portail
Lina note ses heures de travail/V/elle cherche un emploi du soir
Je cherche une autre annonce/N/le permis exigé
Le CV tient sur une seule page/V/j’ai retiré les détails inutiles
Le bureau retourne ma lettre/N/l’absence de signature
Nous laissons une marge/V/la page va dans un classeur
Une partie du diplôme est cachée/N/les bords de la copie
Vous changez le titre/V/un autre poste vous intéresse
Le fichier reste bloqué/N/sa taille
Je demande le nom du contact/V/aucune personne ne figure dans l’annonce
Le candidat choisit une police simple/V/il veut faciliter la lecture
Elle perd sa lettre/N/un problème de sauvegarde
La société demande un nouvel envoi/N/les pages dans le mauvais ordre
Je garde une copie/V/mon conseiller veut relire le dossier
Mon message est bloqué/N/le lien dans la signature
Nous indiquons les mois du stage/V/il a duré moins d’un an
Les recruteurs confondent deux candidats/N/leurs noms identiques
Tu modifies le nom du document/V/on ne sait pas à qui il appartient
L’envoi prend du retard/N/la file au guichet
Le directeur veut voir mes dessins/V/je postule dans un atelier
Il manque une partie du CV/N/l’erreur de copie
Vous mentionnez le bénévolat/V/cette expérience montre votre sens du contact
Le conseiller me rappelle/N/mes deux adresses sur la lettre
Tu joins une traduction/V/ton certificat est en espagnol
Nous attendons avant de postuler/N/le changement de responsable
Le serveur supprime le courriel/V/il contient trop de photos
Je reviens demain au bureau/N/une coupure de courant
La candidate répond aujourd’hui/V/l’annonce disparaît ce soir
`)

const accueil=lines(`
Je choisis la réception/V/j’aime aider les visiteurs
Tu arrives en retard à l’entretien/N/les travaux devant l’hôtel
Le directeur cherche une personne bilingue/V/il reçoit des touristes de Genève et de Berne
Nous changeons de salle/N/le bruit du hall
La candidate demande le chemin/V/elle ne connaît pas le quartier
Vous parlez plus fort/N/la musique à l’entrée
Je reporte le rendez-vous/N/une forte fièvre
L’hôtesse ouvre la seconde porte/V/un groupe attend dehors
Mon entretien commence plus tard/N/l’arrivée d’un client
La responsable prend des notes/V/elle compare les candidatures
On demande une tenue claire/V/la réception représente la maison
Je refuse le poste de nuit/N/mes cours du soir
Le candidat montre son badge/V/le gardien contrôle les entrées
La cheffe annule la visite/N/une alarme dans le bâtiment
Vous donnez un exemple/V/on vous demande de parler de votre expérience
Je demande une chaise/N/ma jambe blessée
Elle retient le prénom du client/V/il revient souvent
Le responsable ferme le guichet/N/les travaux de peinture
Tu veux faire un essai/V/tu hésites entre deux métiers
La salle manque de lumière/N/un store cassé
Nous restons près du téléphone/V/une réponse doit arriver ce matin
Les candidats patientent dans le hall/N/la réunion du personnel
La réceptionniste cherche un stylo/V/elle veut noter mon numéro
Je quitte mon ancien poste/N/les horaires de nuit
L’entretien se fait en ligne/N/la grève des trains
Le directeur demande mon avis/V/je connais déjà le service
Tu manques le premier appel/N/ton téléphone en mode silencieux
Nous proposons un accueil en anglais/V/un client vient de Londres
Le guichet reste vide/N/l’absence de la collègue
La candidate sourit/V/le recruteur lui propose une journée d’essai
Je demande de répéter/N/le bruit des appels
Les visiteurs passent par la cour/V/une équipe répare la porte
Vous donnez deux exemples/V/le chef veut connaître vos points forts
Mon essai dure moins longtemps/N/une fermeture exceptionnelle
Il précise son horaire de bus/V/il ne conduit pas
La réception refuse mon colis/N/l’étiquette abîmée
Tu choisis un poste assis/N/tes douleurs au dos
Je note les consignes/V/elles sont nombreuses
Le chef raccourcit la visite/N/son prochain rendez-vous
Nous préparons un plan du quartier/V/les visiteurs cherchent souvent la gare
Le candidat reste près du bureau/V/on doit lui rendre sa carte
La responsable déplace la table/N/le manque de place dans le hall
J’apporte mon attestation/V/elle confirme mon niveau de français
La ligne est occupée/N/les appels du matin
L’accueil recrute une remplaçante/V/une collègue part en congé
Je cherche un autre hôtel/N/la distance entre mon domicile et le travail
Vous testez le casque/V/le poste demande de répondre au téléphone
Les clients se trompent de guichet/N/un panneau mal placé
Nous prenons l’escalier/N/la panne de l’ascenseur
L’équipe me présente les locaux/V/je commence mon essai ce matin
`)

function motif(unit:string,rows:string[]){
  return makeBank(unit,'Parce que introduit une raison avec un verbe. À cause de introduit un groupe nominal qui explique une difficulté.',
    'Reliez le fait et sa cause.',rows.map(row=>{
      const [fait,type,raison]=row.split('/')
      const phrase=type==='V'
      const article=raison.match(/^(le |la |les |l’)/)?.[0]
      const lien=phrase?(vowel(raison)?'parce qu’':'parce que'):
        article==='le '?'à cause du':article==='les '?'à cause des':'à cause de'
      const suite=lien==='à cause du'||lien==='à cause des'?raison.slice(article!.length):raison
      const elision=!phrase && vowel(raison)
      const reponse=elision?'à cause d’':lien
      const source=fait+' • '+raison
      const erreurs=phrase?['à cause de',reponse.endsWith('’')?'parce que':'parce qu’']:['parce que',lien==='à cause du'?'à cause des':'à cause du']
      return task(fait+' ['+reponse+']'+(reponse.endsWith('’')?'':' ')+suite+'.',erreurs,
        source,'Expliquez le fait en ajoutant le lien qui convient.',source+'. Comment indiquer la cause ?',
        phrase?'Avec un verbe conjugué':'Avec un groupe nominal',
        phrase?'La raison contient un verbe conjugué.'+(reponse.endsWith('’')?' Devant la voyelle, que devient qu’.':' On emploie parce que.'):
        'La cause est un groupe nominal. '+(lien==='à cause du'?'De + le donne du.':lien==='à cause des'?'De + les donne des.':elision?'Devant la voyelle, de devient d’.':'On garde à cause de.'))
    }),2)
}

export const motifs=[motif('candidatureA2',dossiers),motif('a2-l22',accueil)]
