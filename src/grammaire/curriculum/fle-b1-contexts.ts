import { reprises } from '@/fle/grammaire/b1/reprises'
import { programme } from '@/fle/b1/programme'
import paths from '@/fle/grammar-paths.json'
import { b1Banks, secondB1, updatedB1 } from '@/fle/grammaire/b1'
import type { Situation, SituationBank } from '@/fle/grammaire/model'
import type { GrammarBank, GrammarUnit } from './types'

// La leçon et la bibliothèque utilisent les mêmes identifiants d’activité.
const activities = new Map<string, SituationBank>()
const grammar = paths['fle-b1-communication'].Grammaire
for (const [topic, lesson] of Object.entries(programme)) {
  lesson.points.forEach(([name], index) => {
    const unit = topic.slice(4) + '-' + (index + 1)
    const story = b1Banks.find((b) => b.unit === unit)
    if (!story) throw Error('Notion B1 absente ' + unit)
    for (const id of grammar[name]) activities.set(id, story)
  })
}

function practice(typeId: string, kind: GrammarUnit['kind'], c: Situation, position: number): GrammarUnit {
  const id = typeId + '-' + c.id.replaceAll('/', '-')
  const source = { typeId, position, path: 'src/fle/grammaire/b1/index.ts', partition: c.id }
  const base = { id, source, answers: [c.full], explanation: c.reason }
  const album = c.id.startsWith('b1-l01-') && c.id.includes('/3/')
  const formation = c.id.startsWith('b1-l02-1/2/')
  const repair = c.id.startsWith('b1-l05-1/2/')
  const visit = c.id.startsWith('b1-l04-2/2/')
  const travel = c.id.startsWith('b1-l03-') && c.id.includes('/2/')
  switch (kind) {
    case 'transform':
      return {
        ...base,
        kind,
        prompt: c.source,
        directive: c.change,
        responseLines: 2,
        ...(c.id.startsWith('b1-l01-1/') ? { cue: c.cue } : {}),
      }
    case 'correct': {
      const start = c.gap.indexOf('…')
      // Une réponse élidée peut être remplacée par un mot sans apostrophe.
      const space = c.answer.endsWith('’') && !c.wrong.endsWith('’') ? ' ' : ''
      return {
        ...base,
        kind,
        prompt: c.gap.replace('…', c.wrong + space),
        cue: c.cue,
        responseLines: 2,
        error: { segmentId: 'prompt', start, end: start + c.wrong.length, text: c.wrong },
      }
    }
    case 'order': {
      // Seul l’exercice des doubles pronoms utilise ces étiquettes.
      const [subject, rest] = c.gap.split('…')
      const tokens = [subject.trim(), ...c.answer.split(' '), rest.trim()].map((text, i) => ({
        id: 'element-' + (i + 1),
        text,
        category: i === 1 || i === 2 ? ('pronom' as const) : ('verbe' as const),
      }))
      return { ...base, kind, tokenUnit: 'clause', showTokenCategories: false, prompt: c.source, tokens }
    }
    case 'completion': {
      let prompt = c.gap.replace('…', '___')
      let cue = c.cue
      let choices = [c.answer, c.wrong, c.other]
      if (c.id.startsWith('b1-l13-1/2/')) {
        cue = c.cue+' Utilisez « '+c.hint+' ».'
      } else if (typeId === 'gram-ex-k12-qcm-conj') {
        cue = c.source + (c.id.startsWith('b1-l14-1/2/') ? ' Réagissez au subjonctif passé.' : ' Réagis avec le subjonctif passé.')
      } else if (typeId === 'gram-ex-pqp-qcm-conj') {
        cue = c.cue + (album ? ' Mettez « ' : ' Mets « ') + c.hint + ' » au plus-que-parfait.'
      } else if (typeId === 'gram-ex-accord-pp-qcm-verbe') {
        cue = c.cue + (album ? ' Écrivez' : ' Écris') + ' le participe de « ' + c.hint + ' ».'
      } else if (typeId === 'gram-ex-j8-qcm-conj') {
        cue = repair
          ? c.cue + ' Utilisez le conditionnel de pouvoir.'
          : c.source + ' Reformule avec « ' + c.hint + ' » au conditionnel présent.'
      } else if (typeId === 'gram-ex-double-aux-qcm-verbe') {
        const direct = c.answer.startsWith('a ')
        prompt = 'Dans « ' + c.full + ' », la construction est ___.'
        cue = 'Le verbe a-t-il un objet direct ?'
        choices = direct
          ? ['transitive directe', 'intransitive', 'pronominale']
          : ['intransitive', 'transitive directe', 'pronominale']
      } else if (visit) {
        cue = c.cue + ' Gardez « ' + c.hint + ' ».'
      } else if (typeId === 'gram-ex-i8-qcm-verbe') {
        // La réponse attendue dans cette banque est toute la proposition relative.
        if (c.id.startsWith('b1-l04-1/1/')) {
          const [first, end] = prompt.split('___')
          prompt = first + '___.'
          choices = choices.map((v) => v + end.slice(0, -1))
        }
        cue = c.source
      } else if (typeId === 'gram-ex-k6-qcm-verbe') {
        cue =
          (c.id.startsWith('b1-l07-1/2/')
            ? 'Opposez les faits. Commencez le lien par « '
            : 'Oppose les deux faits. Commence le lien par « ') +
          (c.answer.startsWith('alors') ? 'alors' : 'tandis') +
          ' ».'
      } else if (typeId === 'gram-ex-k2-qcm-verbe') {
        cue = c.id.startsWith('b1-l11-1/2/')
          ? 'Marquez la ' + c.hint + ' avec un connecteur.'
          : 'Indique ' + c.hint + '. Le mot commence par « ' + c.answer[0] + ' ».'
      } else if (typeId === 'gram-ex-j6-qcm-verbe') {
        cue = c.id.startsWith('b1-l12-1/2/') ? c.source : 'Utilise le passif au présent. ' + c.source
      } else if (typeId === 'gram-ex-j10-qcm-conj') {
        cue = c.id.startsWith('b1-l10-2/2/')
          ? c.cue+' Employez « '+c.hint+' » au conditionnel passé.'
          : 'Exprime un regret avec « devoir » au conditionnel passé.'
      } else if (typeId === 'gram-ex-futur-anterieur-qcm-conj') {
        cue = (travel ? 'Mettez « ' : 'Mets « ') + c.hint + ' » au futur antérieur.'
      } else if (travel && typeId === 'gram-ex-j9-qcm-verbe') {
        cue = 'Utilisez « ' + c.hint + ' » pour une condition possible.'
      } else if (typeId === 'gram-ex-k11-qcm-verbe') {
        cue = formation ? c.cue : 'Utilise « à », « de » ou « d’ ».'
      } else if (typeId === 'gram-ex-k7-qcm-verbe') {
        cue = c.id.startsWith('b1-l15-1/2/')
          ? 'Employez « '+c.hint+' » après « même si ».'
          : 'Choisis entre « bien que », « même si » et « malgré ».'
      }
      return {
        ...base,
        kind,
        cue,
        prompt,
        answers: [choices[0]],
        options: choices.map((text, i) => ({ id: id + '-choix-' + (i + 1), text })),
      }
    }
    default:
      throw Error('Format B1 inconnu ' + typeId)
  }
}

export function contextualB1(bank: GrammarBank): GrammarBank {
  const original = bank.level === 'B1' && activities.get(bank.activityId)
  if (!original) return bank
  return withStory(bank, updatedB1.get(original.unit) ?? original)
}

// Une ancienne fiche enregistre la révision ou les identifiants des cas choisis.
export function archivedB1(bank: GrammarBank): GrammarBank[] {
  const original = bank.level === 'B1' && activities.get(bank.activityId)
  if (!original || !updatedB1.has(original.unit)) return []
  const second = secondB1.get(original.unit)
  return second && second !== updatedB1.get(original.unit)
    ? [withStory(bank,second), withStory(bank,original)]
    : [withStory(bank,original)]
}

function withStory(bank: GrammarBank, story: SituationBank): GrammarBank {
  const kind = bank.units[0].kind
  const additions: GrammarUnit[] =
    story.revision === 1 && bank.activityId === 'gram-ex-k11-curriculum-t'
      ? reprises.map(({ prompt, answer, explanation }, position) => ({
          id: bank.activityId + '-b1-reprise-1-' + (position + 1),
          kind: 'transform',
          prompt,
          answers: [answer],
          explanation,
          responseLines: 2,
          directive:
            'Remplace le groupe avec « à » ou « de » par « y » ou « en ». Garde le reste de la phrase.',
          source: {
            typeId: bank.activityId,
            position,
            path: 'src/fle/grammaire/b1/reprises.ts',
            partition: 'b1-reprises-1',
          },
        }))
      : story.cases.map((c, i) => practice(bank.activityId, kind, c, i))
  // Les trois séries « ce qui / ce que / ce dont » reprenaient les mêmes
  // amorces, avec plusieurs élisions fautives. Les anciens tirages restent lisibles.
  const workshop = updatedB1.get(story.unit) === story
  const replace = story.unit === 'b1-l13-2' || workshop
  const instructions = { ...bank.instructions }
  if (kind === 'transform' && !bank.activityId.includes('-progressive-'))
    instructions.transform = 'Lis la phrase et la consigne. Réécris la phrase. Garde le sens.'
  if (kind === 'correct' && story.unit !== 'b1-l02-2')
    instructions.correct = 'Trouve l’erreur. Corrige-la. Écris la phrase complète.'
  if (
    kind === 'completion' &&
    !['b1-l02-2', 'b1-l04-1', 'b1-l01-1', 'b1-l01-2', 'b1-l03-1'].includes(story.unit)
  ) {
    instructions.choice = 'Lis la situation. Choisis la bonne réponse.'
    instructions.gap = 'Lis la situation. Complète la phrase.'
  }
  if (workshop) {
    if (kind === 'transform') instructions.transform = 'Lisez la consigne. Réécrivez la phrase en gardant les faits.'
    if (kind === 'correct') instructions.correct = 'Corrigez la partie indiquée. Réécrivez la phrase.'
    if (kind === 'completion' && story.unit === 'b1-l07-1') {
      instructions.choice = 'Choisissez le lien qui permet de comparer les deux logements.'
      instructions.gap = 'Opposez les deux faits. Complétez avec le lien demandé.'
    }
    if (kind === 'completion' && story.unit === 'b1-l08-1') {
      instructions.choice = 'Choisissez la forme du subjonctif qui convient au sujet.'
      instructions.gap = 'Complétez la phrase avec le subjonctif présent.'
    }
    if (kind === 'completion' && story.unit === 'b1-l09-1') {
      instructions.choice = 'Relisez le message. Choisissez le groupe qui rapporte les paroles.'
      instructions.gap = 'Rapportez le message. Vérifiez les personnes et les possessifs.'
    }
    if (kind === 'completion' && story.unit === 'b1-l10-2') {
      instructions.choice = 'Choisissez le conditionnel passé de devoir ou pouvoir selon la situation.'
      instructions.gap = 'Complétez le regret ou la possibilité non réalisée au conditionnel passé.'
    }
    if (kind === 'completion' && story.unit === 'b1-l11-1') {
      instructions.choice = 'Lisez les deux faits. Choisissez le lien qui explique leur relation.'
      instructions.gap = 'Reliez les faits avec « parce que » ou « donc ».'
    }
    if (kind === 'completion' && story.unit === 'b1-l12-1') {
      instructions.choice = 'Choisissez le groupe verbal qui convient au nouveau sujet de la notice.'
      instructions.gap = 'Passez au passif au présent. Accordez le participe avec le nouveau sujet.'
    }
    if (kind === 'completion' && story.unit === 'b1-l13-1') {
      instructions.choice = 'Lisez la source. Choisissez le mode du verbe après la certitude ou le doute.'
      instructions.gap = 'Conjuguez le verbe à l’indicatif ou au subjonctif présent.'
    }
    if (kind === 'completion' && story.unit === 'b1-l13-2') {
      instructions.choice = 'Choisissez le début de la chronique. Vérifiez la fonction du pronom.'
      instructions.gap = 'Commencez par « ce qui » ou « ce que ». Reprenez le premier mot du groupe. Faites les élisions nécessaires.'
    }
    if (kind === 'completion' && story.unit === 'b1-l14-1') {
      instructions.choice = 'Choisissez le groupe verbal qui exprime le fait terminé au subjonctif passé.'
      instructions.gap = 'Complétez la réaction. Mettez le fait terminé au subjonctif passé.'
    }
    if (kind === 'completion' && story.unit === 'b1-l15-1') {
      instructions.choice = 'Choisissez la forme verbale après « même si ». Gardez la décision annoncée.'
      instructions.gap = 'Conjuguez le verbe après « même si » pour présenter l’obstacle.'
    }
    if (kind === 'completion' && story.unit === 'b1-l05-1') {
      instructions.choice = 'Choisissez la demande ou la proposition au conditionnel.'
      instructions.gap = 'Faites une demande avec « vous » ou une suggestion avec « on » au conditionnel.'
    }
    if (kind === 'completion' && story.unit === 'b1-l05-2') {
      instructions.choice = 'Choisissez les deux pronoms qui reprennent la chose et le destinataire.'
      instructions.gap = 'Remplacez la chose et le destinataire par deux pronoms.'
    }
    if (kind === 'order' && story.unit === 'b1-l05-2')
      instructions.order = 'Reconstituez le message en plaçant les deux pronoms avant le verbe.'
    if (kind === 'completion' && story.unit === 'b1-l04-1') {
      instructions.choice = 'Choisissez la proposition qui relie les deux faits sans répéter le complément.'
      instructions.gap = 'Reliez les faits avec « dont ». Complétez la phrase.'
    }
    if (kind === 'completion' && story.unit === 'b1-l04-2') {
      instructions.choice = 'Choisissez le groupe qui convient au nom du lieu ou de l’objet.'
      instructions.gap = 'Gardez la préposition et ajoutez la forme de « lequel » qui convient.'
    }
    if (kind === 'completion' && story.unit === 'b1-l03-2') {
      instructions.choice = 'Choisissez le verbe pour une condition possible.'
      instructions.gap = 'Complétez la condition. Gardez la conséquence au futur.'
    }
    if (kind === 'completion' && story.unit === 'b1-l02-1') {
      instructions.choice = 'Choisissez la préposition. Vérifiez si elle se combine avec un article.'
      instructions.gap = 'Complétez avec la préposition et l’article nécessaires.'
    }
  }
  const objectives: Record<string, string> = {
    'b1-l03-2': 'Relier une condition possible au présent à une solution de voyage au futur.',
    'b1-l10-1': 'Réunir deux gestes simultanés de la même personne avec un gérondif.',
    'b1-l10-2': 'Exprimer un regret ou une possibilité non réalisée après une pause.',
    'b1-l11-1': 'Justifier un choix au restaurant avec parce que ou en déduire une conséquence avec donc.',
    'b1-l12-1': 'Passer de la phrase active à une légende au passif en conservant le présent et en accordant le participe.',
    'b1-l13-1': 'Choisir le mode après il est certain que et je doute que dans un bulletin d’information.',
    'b1-l13-2': 'Distinguer le sujet et le complément direct avec ce qui, ce que et ce qu’.',
    'b1-l14-1': 'Exprimer sa satisfaction au sujet d’un fait terminé avec le subjonctif passé.',
    'b1-l15-1': 'Reconnaître un obstacle avec même si suivi de l’indicatif, sans renoncer à sa proposition.',
    'b1-l07-1': 'Opposer le même aspect de deux logements avec alors que ou tandis que.',
    'b1-l05-1': 'Formuler une demande polie ou proposer une solution au conditionnel de pouvoir.',
    'b1-l05-2': 'Remplacer la chose et le destinataire par le, la ou les puis lui ou leur, avant le verbe.',
  }
  return {
    ...bank,
    revision: bank.revision + '-situations-b1-' + story.revision,
    objective: workshop ? objectives[story.unit] ?? bank.objective : bank.objective,
    instructions,
    units: replace ? additions : [...bank.units, ...additions],
  }
}
