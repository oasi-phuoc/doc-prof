type Atelier=[titre:string,consigne:string]
export const ateliersDescriptions:Record<string,Partial<Record<number,Atelier>>>={
  descriptionLieu:{
    4:['Choisir le début de la réponse','Lisez la question. Entourez le bon début de réponse, puis recopiez la phrase.'],
    6:['Reconstituer les légendes','Remettez les groupes dans l’ordre. Écrivez la légende avec c’est ou il y a.'],
    7:['Compléter les réponses','Complétez avec c’est pour identifier ou il y a pour dire ce que vous voyez.'],
    8:['Rectifier une réponse','Le début en gras ne répond pas à la question. Corrigez-le et recopiez la réponse.'],
    11:['Passer des notes à une phrase','Lisez la question et les notes. Écrivez une réponse complète avec c’est ou il y a.'],
    16:['Décrire une scène','Imaginez une réponse à chaque question. Utilisez c’est ou il y a et précisez le lieu si nécessaire.'],
  },
  portrait:{
    4:['Être ou avoir dans un portrait','Entourez le groupe qui convient. Recopiez le portrait en vérifiant l’accord.'],
    6:['Reconstituer les portraits','Remettez les groupes dans l’ordre. Écrivez une phrase pour chaque portrait.'],
    7:['Accorder les adjectifs du portrait','Écrivez l’adjectif à la bonne forme. Regardez si vous décrivez la personne, les cheveux ou les yeux.'],
    8:['Corriger les légendes des photos','Le groupe en gras contient une erreur de verbe ou d’accord. Corrigez-la et recopiez la phrase.'],
    11:['Changer la personne du portrait','Remplacez le sujet. Accordez le verbe et vérifiez l’adjectif. Gardez le même détail physique.'],
    16:['Faire reconnaître une personne','À partir de chaque fiche, écrivez une phrase complète. Donnez tous les détails indiqués.'],
  },
  caractere:{
    4:['Choisir la bonne forme de l’adjectif','Lisez ce que fait la personne. Entourez la bonne forme dans la phrase, puis recopiez-la.'],
    6:['Remettre les portraits dans l’ordre','Formez une phrase avec être et un adjectif de caractère. Recopiez-la.'],
    7:['Accorder une qualité','Complétez avec l’adjectif indiqué. Vérifiez le masculin ou le féminin, puis le singulier ou le pluriel.'],
    8:['Corriger un portrait de caractère','Corrigez le groupe en gras et recopiez la phrase. Vérifiez l’accord avec la personne ou le groupe.'],
    11:['Changer la personne décrite','Décrivez la nouvelle personne ou le nouveau groupe. Gardez la même qualité et accordez l’adjectif.'],
    16:['Présenter un personnage','Lisez la situation. Utilisez être et l’adjectif indiqué pour décrire le caractère du personnage ou du groupe.'],
  },
}
