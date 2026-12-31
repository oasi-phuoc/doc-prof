// These are explicit alternatives for a new programme draw. The saved-sheet
// path above never changes a response mode to obtain a scored question.
export const activities = {
  ce: 'Compréhension écrite',
  'co-scenes': 'Compréhension orale · Quatre dialogues en images',
  pe: 'Production écrite',
  po: 'Production orale · Cartes de rôles',
  'po-scenes': 'Production orale · Quatre scènes ou indices',
}
export type Activity = keyof typeof activities
export const genres = {
  ce: { dialogue: 'Dialogue', mail: 'Courriel reçu', sent: 'Courriel envoyé', sms: 'Message sur téléphone',
    advert: 'Affiche publicitaire', notice: 'Avis et règlement', news: 'Bulletin d’information',
    announcement: 'Annonce', story: 'Récit et témoignage', situation: 'Situation' },
  pe: { situation: 'Situation de départ', mail: 'Répondre à un courriel', sms: 'Répondre à un message' },
  co: Object.fromEntries(['Dialogue', 'Émission de radio', 'Présentation et récit', 'Annonce', 'Message vocal',
    'Consignes', 'Publicité'].map(label => [label, label])),
}
