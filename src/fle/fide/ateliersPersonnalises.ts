import { adresse } from './adresse'
import { logements } from './logements'
import { pieces } from './pieces'
import { appareils } from './appareils'
import { reparateurs } from './reparateurs'
import { pannes } from './pannes'
import { immeuble } from './immeuble'
import { qualites } from './qualites'
import { voisinage } from './voisinage'
import { animaux } from './animaux'
import { vieClasse } from './vieClasse'
import { horaires } from './horaires'
import { campus } from './campus'
import { materiel } from './materiel'
import { devoirs } from './devoirs'
import { inscription } from './inscription'
import { tempsJournee } from './tempsJournee'
import { rituels } from './rituels'
import { hygiene } from './hygiene'
import { troisRepas } from './troisRepas'
import { quotidien } from './quotidien'
import { outilsBureau } from './outilsBureau'
import { collegues } from './collegues'
import { entreprise } from './entreprise'
import { essayage } from './essayage'
import { cadeaux } from './cadeaux'
import { buffet } from './buffet'
import type { Twist } from './imprevus'
import type { Workshop } from './workshop'

// Les scènes et la transcription sont communes au générateur et à la production des pistes.
export type Atelier = Omit<Workshop, 'listen' | 'scenes' | 'firstClue' | 'reuse'> & {
  languageTitle:string
  listen:Pick<Workshop['listen'], 'questions' | 'sounds'> & { scene?:Workshop['listen']['scene'] }
  transfer:[task:string,model:string]
  events:[label:string,second:Twist,third:Twist]
}

export const ateliersPersonnalises = { ...buffet, ...adresse, ...logements, ...pieces, ...appareils, ...reparateurs, ...pannes, ...immeuble, ...qualites, ...voisinage, ...animaux, ...vieClasse, ...horaires, ...campus, ...materiel, ...devoirs, ...inscription, ...tempsJournee, ...rituels, ...hygiene, ...troisRepas, ...quotidien, ...outilsBureau, ...collegues, ...entreprise, ...essayage, ...cadeaux }

export function atelierPour(id: keyof typeof ateliersPersonnalises) {
  return ateliersPersonnalises[id]
}
