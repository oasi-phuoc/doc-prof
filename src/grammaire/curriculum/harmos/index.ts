import { classes5, classes6 } from './classes'
import { classes7, pronoun8, relativeAndNoun8 } from './classes-avancees'
import { functions5, functions6 } from './fonctions'
import { functions7, functions8 } from './fonctions-avancees'
import { phrase5, phrase6, phrase7, phrase8 } from './phrase'
import { determinants8, determinants9 } from './determinants'
import { adverbs8, adverbs9 } from './adverbs'
import { classes9 } from './classes9'
import { verbs9 } from './verbs'
import { functions9 } from './fonctions9'
import { circumstances9 } from './circumstances9'
import { complex9, phraseAndVoice9 } from './complexe9'
import { discourse9 } from './discours9'

export const harmosBanks = [
  ...phrase5, ...functions5, ...classes5,
  ...phrase6, ...functions6, ...classes6,
  ...phrase7, ...functions7, ...classes7,
  ...phrase8, ...functions8, ...determinants8, ...relativeAndNoun8, ...pronoun8, ...adverbs8,
  ...phraseAndVoice9, ...complex9, ...discourse9, ...classes9, ...determinants9, ...verbs9, ...adverbs9,
  ...functions9, ...circumstances9,
]
