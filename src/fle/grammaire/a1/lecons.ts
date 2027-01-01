import { presentations } from './verbesCourts'
import { activitesEtMenu } from './sportEtMenu'
import {quantitesPain} from './boulangerie'
import { lines, series, task, part, noun, join } from './support'
import { conjugate } from './actions'
import { groceries } from './table'
import { sports } from './culture'

// Ces cinq fiches portent sur une autre opération que celle du parcours
// de leur sous-thème. Elles gardent donc leur propre série.
export const shortSeries = [quantitesPain, ...presentations, ...activitesEtMenu]

// Les quatre séries antérieures conservent les positions déjà enregistrées.
const introductions = lines(`
à Sion pour mon premier cours|dans le groupe du jeudi|nouveau dans la classe|ici pour apprendre à lire|à la bonne adresse
prêtes pour la photo|en stage à la poste|sur la liste des élèves|le frère de la mariée|à la recherche d’un logement
devant le bon guichet|voisines depuis hier|à l’accueil du centre|en avance pour le test|le nouveau délégué
en visite chez des amis|en formation pour adultes|de retour en Suisse|responsable du café|au club de foot
le père des jumeaux|dans la même équipe|à côté de la bibliothèque|absentes ce matin|originaire de Martigny
libre pour un entretien|le fils du concierge|en pause avec les collègues|de passage en Valais|inscrites à la chorale
de langue française|en retard au premier rendez-vous|le guide du groupe|de la même famille|sur la feuille de présence
au travail à midi|près de la fenêtre|à la réception de l’hôtel|le voisin du dessus|en ligne pour la réunion
en vacances à Brigue|ici pour le mariage|en apprentissage dans la vente|sur la photo de classe|le premier candidat
au café des langues|à l’école du soir|bénévoles à la fête|membre du club de lecture|à la journée portes ouvertes`)
const details = lines(`
un prénom court|deux noms de famille|un frère en Suisse|une adresse à Sierre|un rendez-vous pour le permis
la même nationalité|une carte de séjour|une sœur dans le groupe|le numéro du bureau|une fille à la crèche
un nom à écrire ici|un accent différent|vingt ans aujourd’hui|une adresse électronique|un métier dans le bois
un voisin italien|des enfants à l’école|un projet de voyage|une question sur la fiche|une photo récente
un badge de visiteur|des amis à Lausanne|le même anniversaire|un cours le mercredi|un entretien demain
une famille au Brésil|un passeport suisse|des origines différentes|un logement en ville|un diplôme de cuisine
un nouveau téléphone|un compte à la poste|un surnom au travail|des parents au village|une place dans ce cours
des lunettes sur la photo|un exemple de signature|un contact à la commune|une autorisation de travail|un bébé de six mois
un document à présenter|une grande famille|un accent du sud|un deuxième prénom|un emploi à temps partiel
un code pour entrer|un permis de conduire|un atelier en commun|une chambre chez des amis|un ami dans la classe`)
export const olderShortSeries = [
  series(
    'etreA1',
    'Je suis, tu es, il est, nous sommes, vous êtes, elles sont.',
    'Présentez une personne avec être.',
    introductions,
    (s, i) => conjugate('suis es est sommes êtes sont', 'être', s, i),
  ),
  series(
    'avoirA1',
    'J’ai, tu as, il a, nous avons, vous avez, elles ont.',
    'Présentez une personne avec avoir.',
    details,
    (s, i) => conjugate('ai as a avons avez ont', 'avoir', s, i),
  ),
  series(
    'faireA1',
    'Je fais, tu fais, il fait, nous faisons, vous faites, elles font.',
    'Présentez un sport avec faire.',
    sports,
    (s, i) => {
      const [tag, end] = s.split('*')
      const { d, name } = noun(tag)
      return conjugate('fais fais fait faisons faites font', 'faire', join(part[d], name) + ' ' + end, i + 1)
    },
  ),
  series(
    'partitifsA1',
    'Dites du pain, de la farine, de l’eau ou des pommes.',
    'Nommez un aliment sans préciser la quantité.',
    groceries,
    (s, i) => {
      const [tag, , use] = s.split('*')
      const { d, name } = noun(tag)
      const start = [
        'Je veux ',
        'Tu achètes ',
        'On prend ',
        'Nous avons ',
        'Elle cherche ',
        'Vous demandez ',
        'Ils proposent ',
      ][i % 7]
      return task(
        start + '[' + part[d] + ']' + (d === 3 ? '' : ' ') + name + ' ' + use + '.',
        part.filter((w) => w !== part[d]),
        start + '• ' + name + ' ' + use + '.',
        'Ajoutez du, de la, de l’ ou des.',
        start + '• ' + name + ' ' + use + '. Comment parler de ce produit sans préciser la quantité ?',
        undefined,
        'On dit « ' + join(part[d], name) + ' ».',
      )
    },
  ),
]
