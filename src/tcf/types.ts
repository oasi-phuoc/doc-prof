/**
 * Banque TPF / TCF — Test de placement (TPF) et tests de connaissance (TCF CSC / CFR).
 * Types des exercices saisis par l’admin et stockés en JSON
 * (`src/tcf/content/{a0-a1,a1-a2,a2-b1}/{ce,co,pe,po}.json`).
 * Unions discriminées sur `competence`, `type_exercice` et `type_reponse`.
 */

export type TcfNiveau = 'A0-A1' | 'A1-A2' | 'A2-B1'
export type TcfCompetence = 'CE' | 'CO' | 'PE' | 'PO'
export type TcfTypeReponse = 'qcm_texte' | 'qcm_image' | 'lignes'
export type TcfCeFormat = 'texte' | 'image' | 'falc'
export type TcfReadingSkill = 'reperer' | 'reformuler' | 'relier' | 'inferer'
export type TcfListeningImageKind = 'objet' | 'scène' | 'quantité' | 'horloge' | 'couleur' | 'position'

// —— Questions (CE / CO) ——

export type TcfChoixTexte = { id: string; texte: string; correct?: boolean; fixe?: boolean }
export type TcfChoixImage = { id: string; image: string; alt?: string; correct?: boolean; fixe?: boolean }

/** Variante QCM texte stockée hors de la forme active. */
export type TcfFormeQcmTexte = { melanger?: boolean; choix: TcfChoixTexte[] }
/** Variante QCM image stockée hors de la forme active. */
export type TcfFormeQcmImage = { melanger?: boolean; choix: TcfChoixImage[] }
/** Variante « phrase / lignes » stockée hors de la forme active. */
export type TcfFormeLignes = {
  nb_lignes?: number
  reponse_modele?: string
  tableau?: TcfLigneTableau[]
}

export type TcfQuestionFormes = {
  qcm_texte?: TcfFormeQcmTexte
  qcm_image?: TcfFormeQcmImage
  lignes?: TcfFormeLignes
}

export type TcfQuestionBase = {
  /** Identité dans la banque, conservée lors d’une reformulation éditoriale. */
  sourceKey?: string
  /** Occurrence locale de la question dans une fiche en édition. */
  libreId?: string
  libreSourceKey?: string
  libreLocked?: boolean
  correctionARevoir?: boolean
  /** Métadonnées de la banque CE. Une illustration est décrite si elle se prête à la question. */
  lecture?: { competence?: TcfReadingSkill; illustration: string | null }
  /** Repère du corrigé et nature des trois choix à illustrer, avant attribution d’images. */
  ecoute?: { preuve?: string; qcmImage: TcfListeningImageKind | null }
  /** Énoncé affiché au-dessus de la réponse. */
  enonce: string
  /** CO multi-pistes (six_courts / trois_moyens / complet découpé) : n° d’audio 1-based. */
  audio?: number
  /** Barème de la question (sinon « points par question » de la page). */
  points?: number
  /** Image affichée sous l’énoncé (plan à compléter, document…). */
  image?: string
  /** Plusieurs images à côté de la question (ex. personne + pays). */
  images?: string[]
  /** Libellé de numérotation (ex. « a ») à la place du numéro. */
  numero_label?: string
  /**
   * Autres formes de réponse (Texte / Image / Phrase) en plus de `type_reponse`.
   * Sur la fiche, les 3 icônes sont en marge gauche ; seules les formes remplies sont actives.
   */
  formes?: TcfQuestionFormes
}

export type TcfQuestionQcmTexte = TcfQuestionBase & {
  type_reponse: 'qcm_texte'
  /** Défaut true ; false = ordre fixe. */
  melanger?: boolean
  choix: TcfChoixTexte[]
}

export type TcfQuestionQcmImage = TcfQuestionBase & {
  type_reponse: 'qcm_image'
  melanger?: boolean
  choix: TcfChoixImage[]
}

export type TcfQuestionLignes = TcfQuestionBase & {
  type_reponse: 'lignes'
  /** Traits pleine largeur (défaut 2 ; 0 si image, tableau, ou blanc `___` dans l’énoncé). */
  nb_lignes?: number
  reponse_modele?: string
  /** Tableau à compléter : libellé à gauche, case vide à droite (réponse au corrigé). */
  tableau?: TcfLigneTableau[]
}

export type TcfLigneTableau = { label: string; reponse: string }

export type TcfQuestion = TcfQuestionQcmTexte | TcfQuestionQcmImage | TcfQuestionLignes

/** Sélecteur de forme sur la fiche (marge Texte / Image / Phrase). */
export type TcfFormSelect = {
  active: TcfTypeReponse
  filled: TcfTypeReponse[]
  imagePossible?: boolean
  variants: Partial<
    Record<
      TcfTypeReponse,
      {
        kind: 'qcm' | 'lignes'
        mode?: 'texte' | 'image'
        choix?: TcfChoixRendu[]
        nbLignes?: number
        reponseModele?: string
        tableau?: TcfLigneTableau[]
        answer: string
      }
    >
  >
}

/** Bornes de mots (production écrite). 0 = non précisé. */
export type TcfNbMots = { min?: number; max?: number }

// —— Enveloppe commune ——

type TcfBase<C extends TcfCompetence, T extends string, S> = {
  id: string
  niveau: TcfNiveau
  competence: C
  type_exercice: T
  theme?: string
  /** Id de `TCF_SCENARIOS` (loisirs, école…). */
  scenario?: string
  /** Scène affichée dans le sélecteur (« À la plage ») ; numérotée si elle se répète. */
  scene?: string
  /** Consigne affichée sous le titre (sinon consigne du type). */
  consigne?: string
  /**
   * Tags audio additionnels (CO), fusionnés avec les tags dérivés
   * (`scenario`, `court`, `moyen`, `long`). Une piste peut en cumuler plusieurs.
   */
  tags?: string[]
  /** Pastilles de mots / verbes au-dessus des questions. */
  mots_banque?: string[]
  support: S
  /** Le support ou la consigne a été modifié dans la fiche locale. */
  libreSupportEdited?: true
  libreSupportReview?: boolean
  questions: TcfQuestion[]
  /** PE sms / email / question : petit bloc sous le texte. */
  consigne_supplementaire?: string | null
  /** Barème des exercices sans questions (formulaire, écriture, oral, images). */
  points?: number
}

// —— CE ——

export type TcfCeSms = TcfBase<'CE', 'sms', { expediteur: string; texte: string }>
export type TcfCeEmail = TcfBase<'CE', 'email', { de: string; a: string; objet: string; texte: string }>
export type TcfCeAnnonce = TcfBase<
  'CE',
  'annonce',
  {
    titre: string
    texte: string
    image: string | null
    tableau_vrai_faux?: boolean
    presentation?: 'image-bullets' | 'portrait' | 'portraits'
    /** Faire-part : identité à droite du portrait. */
    fiche?: { nom: string; lignes: Array<{ label: string; valeur: string }> }
    /** Photo de famille : portraits en réserve (légende = image à produire plus tard). */
    portraits?: Array<{ nom: string; legende: string }>
  }
>
export type TcfCeExercise = TcfCeSms | TcfCeEmail | TcfCeAnnonce

// —— CO ——

export type TcfImageACocher = { id: string; image: string; correct: boolean; fixe?: boolean }

export type TcfCoImages = TcfBase<'CO', 'images_a_reconnaitre', { audio: string; transcription?: string }> & {
  melanger?: boolean
  /** par_image : 1 point par image juste ; tout_ou_rien : les 5 justes. */
  score?: 'par_image' | 'tout_ou_rien'
  /** Exactement 5 images. */
  images: TcfImageACocher[]
}
export type TcfCoSixCourts = TcfBase<'CO', 'six_courts', { audios: string[] }>
export type TcfCoTroisMoyens = TcfBase<'CO', 'trois_moyens', { audios: string[] }>
/**
 * CO complet : une piste (`audio`) ou plusieurs documents découpés (`audios`).
 * `transcription` est une string (mono) ou un tableau aligné sur `audios` (une par piste).
 * `image` / `images` : scène de l’audio (courts / moyens) — une piste = une image.
 */
export type TcfCoComplet = TcfBase<
  'CO',
  'complet',
  {
    audio?: string
    audios?: string[]
    /** Scène illustrant l’audio unique (courts / moyens mono). */
    image?: string
    /** Scènes alignées sur `audios` (une par piste). */
    images?: string[]
    /** Brief de génération pour `image` (scénario de l’écoute). */
    image_description?: string
    /** Briefs alignés sur `images` / `audios`. */
    images_descriptions?: string[]
    transcription: string | string[]
  }
>

/** Une situation illustrée ; `dialogue` = n° du dialogue qui correspond (null = aucun). */
export type TcfSituation = {
  id: string
  image: string
  dialogue: number | null
  /** Illustration absente ou retirée après relecture ; exclue des tirages. */
  image_pending?: boolean
}
/**
 * Association : une piste unique (`audio`) ou une piste par dialogue (`audios`),
 * alignée sur `nb_dialogues` / `situations[].dialogue`.
 */
export type TcfCoAssociation = TcfBase<
  'CO',
  'association_images',
  {
    audio?: string
    audios?: string[]
    nb_dialogues: number
    transcription?: string | string[]
  }
> & {
  situations: TcfSituation[]
}
export type TcfCoExercise = TcfCoImages | TcfCoSixCourts | TcfCoTroisMoyens | TcfCoComplet | TcfCoAssociation

// —— PE ——

export type TcfChampType = 'texte' | 'date' | 'choix' | 'case'
export type TcfChampFormulaire = {
  label: string
  type: TcfChampType
  /** Type « choix » : options proposées (cases à cocher). */
  options?: string[]
  /** Réponse attendue (corrigé). */
  corrige: string
}

export type TcfPeFormulaire = TcfBase<'PE', 'formulaire', { titre?: string; champs: TcfChampFormulaire[] }>
/** Mot à trouver + image associée (texte à compléter). */
export type TcfMotImage = { mot: string; image: string }
/**
 * Texte à trous continu (histoire) : 5 blancs `_____ (n)` reliés à 5 images numérotées.
 * Tag PE : `mots-cles`.
 */
export type TcfPeTexteImages = TcfBase<
  'PE',
  'texte_images',
  {
    /** Texte avec blancs `_____ (1)` … `_____ (5)`. */
    texte: string
    /** Exactement 5 mots + images (index = n − 1). */
    mots: TcfMotImage[]
  }
>
export type TcfPeImageQuestion = TcfBase<
  'PE',
  'image_question',
  {
    image: string
    /** Photos vocabulaire numérotées (à la place d’une planche illustrée). */
    images?: string[]
    /** Affiche accompagnée de questions à cocher. */
    qcm_seul?: boolean
    tableau_vrai_faux?: boolean
    consigne: string
    nb_mots: TcfNbMots
    reponse_modele?: string
    /** Carte d’identité sous le portrait. */
    fiche?: { nom: string; lignes: Array<{ label: string; valeur: string }> }
  }
>
export type TcfPeSmsReponse = TcfBase<
  'PE',
  'sms_reponse',
  { expediteur?: string; sms_recu: string; consigne: string; nb_mots: TcfNbMots; reponse_modele?: string }
>
export type TcfPeEmailReponse = TcfBase<
  'PE',
  'email_reponse',
  {
    email_recu: { de: string; objet: string; texte: string }
    consigne: string
    nb_mots: TcfNbMots
    reponse_modele?: string
  }
>
export type TcfPeQuestionTexte = TcfBase<
  'PE',
  'question_texte',
  {
    consigne: string
    nb_mots: TcfNbMots
    reponse_modele?: string
    /** Message à écrire présenté comme un e-mail (destinataire et objet imposés). */
    email?: { a: string; objet: string }
    /** Lignes numérotées : le numéro et le trait sont sur la même ligne. */
    numeroter_lignes?: boolean
  }
>
/** Dialogue écrit : répliques de l’interlocuteur données, l’élève écrit les siennes. */
export type TcfPeDialogue = TcfBase<
  'PE',
  'dialogue_a_completer',
  { situation?: string; interlocuteur?: string; repliques: TcfReplique[] }
>
export type TcfPeExercise =
  | TcfPeFormulaire
  | TcfPeTexteImages
  | TcfPeImageQuestion
  | TcfPeSmsReponse
  | TcfPeEmailReponse
  | TcfPeQuestionTexte
  | TcfPeDialogue

export type TcfRepliqueLocuteur = 'examinateur' | 'eleve'
export type TcfReplique = { locuteur: TcfRepliqueLocuteur; texte: string; variantes?: string[] }

// —— PO ——

/** Grille de l’oral notée à part (ex. lexique, morphosyntaxe, phonologie). */
export type TcfGrille = { points: number; criteres: string[] }

export type TcfPoMotsTheme = TcfBase<
  'PO',
  'mots_theme',
  { theme: string; mots: string[]; exemples_questions: string[]; audio?: string }
>
/** Entretien dirigé : questions possibles affichées au corrigé. */
export type TcfPoEntretien = TcfBase<
  'PO',
  'entretien',
  { questions: string[]; echanges?: { question: string; reponse: string }[] }
>
export type TcfPoLecture = TcfBase<'PO', 'lecture_progressive', { titre: string; texte: string; description?: string[] }>
export type TcfPoTheme = { theme: string; images: string[]; exemples_questions: string[] }
/** Trois thèmes tirés au hasard (graine), 4 images chacun : l’élève pose des questions. */
export type TcfPoTroisThemes = TcfBase<'PO', 'trois_themes', { themes: TcfPoTheme[] }>
/**
 * Image à décrire, puis jeu de rôle sur le sujet de l’image (déroulement au corrigé).
 * A0-A1 : 4 images séquentielles (chronologie) ; A1-A2 : une seule image.
 */
export type TcfPoImageInteraction = TcfBase<
  'PO',
  'image_interaction',
  {
    images: string[]
    questions: string[]
    description_modele: string
    /** Légendes relues, dans l’ordre des images. */
    descriptions_images?: string[]
    je_suis: string
    vous_etes: string
    lieu: string
    vous_voulez: string
    repliques: TcfReplique[]
  }
>
export type TcfPoSequence = TcfBase<'PO', 'sequence_4_images', { images: string[]; reponse_modele: string }>
export type TcfPoImageUnique = TcfBase<
  'PO',
  'image_unique',
  { image: string; reponse_modele: string; questions?: string[] }
>
export type TcfPoDialogue = TcfBase<
  'PO',
  'dialogue',
  {
    situation: string
    repliques: TcfReplique[]
    audio?: string
    images?: string[]
    grille?: TcfGrille
    descriptions_images?: string[]
    /** Dialogue simulé : répliques affichées au corrigé seulement (fiche élève = situation). */
    repliques_au_corrige?: boolean
  }
>
export type TcfPoExercise =
  | TcfPoMotsTheme
  | TcfPoEntretien
  | TcfPoLecture
  | TcfPoTroisThemes
  | TcfPoImageInteraction
  | TcfPoSequence
  | TcfPoImageUnique
  | TcfPoDialogue

export type TcfExercise = TcfCeExercise | TcfCoExercise | TcfPeExercise | TcfPoExercise
export type TcfTypeExercice = TcfExercise['type_exercice']

// —— Items rendus sur la fiche A4 (après tirage / mélange) ——

export type TcfChoixRendu = { lettre: string; texte?: string; image?: string; alt?: string; correct: boolean }

/** Une question à l’intérieur d’un cadre Audio (trois moyens). */
export type TcfCadreQuestion =
  | {
      kind: 'qcm'
      numero: number
      numeroLabel?: string
      enonce: string
      mode: 'texte' | 'image'
      choix: TcfChoixRendu[]
      image?: string
      images?: string[]
      formSelect?: TcfFormSelect
      /** Index dans `tcfFormModes` (question globale, 1-based). */
      formModeIndex?: number
      points?: number
      answer: string
    }
  | {
      kind: 'lignes'
      numero: number
      numeroLabel?: string
      enonce: string
      nbLignes: number
      reponseModele?: string
      image?: string
      images?: string[]
      tableau?: TcfLigneTableau[]
      formSelect?: TcfFormSelect
      /** Index dans `tcfFormModes` (question globale, 1-based). */
      formModeIndex?: number
      points?: number
      answer: string
    }

export type TcfSheetItem =
  | { kind: 'ce_reglement'; signs: import('./ce-reglement').ReglementPair[]; descriptions: import('./ce-reglement').ReglementPair[]; reversed: boolean }
  | { kind: 'ce_association_answers'; exercise: TcfCeAnnonce }
  | { kind: 'support'; exercise: TcfExercise; ceFormat?: TcfCeFormat; ceCfr?: boolean; ceCfrDocument?: number; ceCfrMatchingPart?: 'documents' | 'table'; ceTextFont?: import('@/typography/font-families').CeTextFontId }
  | {
      kind: 'qcm'
      numero: number
      /** Remplace `numero.` (ex. « a ») quand présent. */
      numeroLabel?: string
      enonce: string
      mode: 'texte' | 'image'
      choix: TcfChoixRendu[]
      audioLabel?: string
      /** Cadre autour de la question avec pastille Audio N (six courts). */
      audioFrame?: boolean
      /** Piste du bandeau, lue dans le corrigé. */
      audioSrc?: string
      /** Forcer l’affichage du n° dans un cadre Audio (ex. 2 : 2 Q / audio). */
      showNumero?: boolean
      image?: string
      images?: string[]
      /** Sélecteur Texte / Image / Phrase (marge). */
      formSelect?: TcfFormSelect
    }
  | {
      kind: 'lignes'
      numero: number
      /** Remplace `numero.` (ex. « a ») quand présent. */
      numeroLabel?: string
      enonce: string
      nbLignes: number
      reponseModele?: string
      audioLabel?: string
      /** Cadre autour de la question avec pastille Audio N (six courts). */
      audioFrame?: boolean
      /** Piste du bandeau, lue dans le corrigé. */
      audioSrc?: string
      /** Forcer l’affichage du n° dans un cadre Audio (ex. 2 : 2 Q / audio). */
      showNumero?: boolean
      image?: string
      images?: string[]
      tableau?: TcfLigneTableau[]
      formSelect?: TcfFormSelect
    }
  | {
      /** Cadre Audio N : plusieurs questions sous le même bandeau (trois moyens, audio complet). */
      kind: 'audio_cadre'
      /** Fragment débutant à l’intérieur d’un cadre audio, après une coupure de question. */
      startsInsideAudio?: boolean
      audioLabel: string
      /** Piste du bandeau, lue dans le corrigé par défaut. */
      audioSrc?: string
      showAudioInStudent?: boolean
      santeListening?: 'phrases' | 'document'
      questions: TcfCadreQuestion[]
    }
  | {
      kind: 'association'
      nbDialogues: number
      situations: Array<{ lettre: string; image: string; dialogue: number | null; audioSrc?: string }>
    }
  | { kind: 'grille'; grille: TcfGrille }
  | {
      kind: 'images_a_cocher'
      numero: number
      consigne: string
      score: 'par_image' | 'tout_ou_rien'
      images: Array<{ id: string; image: string; correct: boolean }>
    }
  | { kind: 'formulaire'; titre?: string; champs: TcfChampFormulaire[] }
  | {
      kind: 'texte_images'
      texte: string
      mots: TcfMotImage[]
    }
  | {
      kind: 'ecriture'
      /** Cadre autour des traits : téléphone (message) ou e-mail (en-tête À / Objet). */
      cadre?: 'message' | 'email'
      email?: { a: string; objet: string }
      consigneSupplementaire?: string
      nbMots: TcfNbMots
      nbLignes: number
      reponseModele?: string
      /** Numéro et trait sur la même ligne. */
      lignesNumerotees?: boolean
    }
  | {
      kind: 'dialogue'
      situation: string
      repliques: TcfReplique[]
      auCorrige?: boolean
      oralExercise?: TcfPoDialogue
      interlocuteur?: string
      /** Échange de messages en bulles (PE). */
      bulles?: boolean
    }
  | { kind: 'vide'; message: string }
  | { kind: 'informations'; niveau: TcfNiveau; placement?: boolean; pointsByCompetence?: Record<TcfCompetence, number>
      customParts?: Array<{ id: TcfCompetence; count: number }>
      descriptions?: Partial<Record<TcfCompetence, string>> }
