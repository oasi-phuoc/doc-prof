import supplements from './supplements.json'

// Chaque liste associe des documents complets et des scènes prioritaires aux sous-thèmes.
const groups=[
  {units:'salutations identite nationalites', documents:[106, 278, 274, 219, 36, 276, 277], scenes:[19, 35, 110, 113]},
  {units:'metiers a1-l09 entreprise outilsBureau', documents:[25, 222, 206, 219], scenes:[19, 110, 138, 52]},
  {units:'a1-l02 parente etatCivil', documents:[209, 210, 158, 16], scenes:[140, 113, 89]},
  {units:'descriptionLieu portrait caractere', documents:[190, 222, 245, 158, 106, 218], scenes:[140, 104, 113, 19]},
  {units:'dateInvitation mois saisons heureInvitation a1-l03', documents:[217, 28, 111, 112, 113, 17, 232], scenes:[134, 11, 56, 125]},
  {units:'buffet troisRepas a1-l11 boissons marche a1-l12 viennoiseries patisseries recette', documents:[29, 41, 228, 255, 256, 257, 3, 4, 221], scenes:[66, 137, 119, 14, 88, 103, 105, 9]},
  {units:'adresse logements a1-l04', documents:[30, 141, 177, 178, 285, 104], scenes:[6, 138, 43]},
  {units:'a1-l05 reparateurs pannes', documents:[233, 234, 249, 319, 205], scenes:[138, 61, 19]},
  {units:'a1-l06 qualites voisinage animaux', documents:[36, 246, 247, 141, 158], scenes:[138, 113, 140]},
  {units:'vieClasse a1-l07 campus materiel devoirs inscription', documents:[37, 75, 311, 312, 278, 217], scenes:[20, 41, 42, 50, 52, 89, 90, 106, 118, 121]},
  {units:'tempsJournee rituels a1-l08 quotidien', documents:[94, 264, 240, 241, 93], scenes:[120, 16, 88, 89, 125]},
  {units:'a1-l10 cadeaux couleurs accessoires matieres tenue', documents:[38, 102, 143, 170, 189, 266, 318], scenes:[65, 130, 104, 133]},
  {units:'monCorps monVisage a1-l13 consultation symptomes soignants centres', documents:[326, 50, 51, 52, 207, 281], scenes:[15, 63, 108, 125, 0]},
  {units:'a1-l14 medicaments soins blessures garde', documents:[9, 27, 35, 7, 8, 281], scenes:[0, 15, 63, 108]},
  {units:'a1-l15 itineraire lieuxVille', documents:[48, 73, 290, 11, 270], scenes:[6, 43, 48, 49, 135]},
  {units:'a1-l16 billets voiture autocar', documents:[55, 253, 5, 6, 11, 18, 19], scenes:[26, 48, 124, 135]},
  {units:'a1-l17 bagages formalites', documents:[39, 0, 1, 110, 18], scenes:[16, 117, 124]},
  {units:'a1-l18 pension chambre paysages meteo', documents:[2, 254, 17, 232, 110], scenes:[117, 122, 16]},
  {units:'a1-l19', documents:[13, 152, 153, 93, 232], scenes:[22, 28, 34, 109, 112, 123]},
  {units:'a1-l20 musees lieuxCulturels artistes', documents:[174, 175, 232, 93, 17], scenes:[17, 25, 115, 129, 136]},
  {units:'a2-l01 achatA2 paiementA2 livraisonA2 savA2 autoA2', documents:[108, 109, 176, 242, 260], scenes:[133, 65, 105]},
  {units:'a2-l02 locationAutoA2 a2-l18', documents:[116, 273, 320, 321], scenes:[26, 124, 135]},
  {units:'a2-l03 visiteA2 demenagementA2 loyersA2', documents:[49, 71, 130, 180, 181, 182], scenes:[138, 6, 140]},
  {units:'a2-l04 sejourA2 banqueA2 forfaitA2', documents:[76, 64, 261, 82], scenes:[52, 110, 133]},
  {units:'reportageA2 a2-l05 piqueNiqueA2 a2-l06 salsaA2 a2-l07', documents:[22, 118, 114, 185, 288], scenes:[134, 116, 129]},
  {units:'preparatifsA2 a2-l08 venteLivresA2 a2-l09 collecteA2 a2-l10', documents:[316, 90, 239, 118, 176], scenes:[90, 134, 121]},
  {units:'menuVegetarienA2 a2-l11 saladeA2 a2-l17 coursesA2', documents:[236, 191, 193, 132, 108], scenes:[66, 88, 105]},
  {units:'poterieA2 a2-l12 a2-l13 sentierA2 a2-l14', documents:[185, 186, 187, 197, 315, 282], scenes:[122, 112, 117]},
  {units:'gardeA2 a2-l15 parcoursSanteA2 a2-l16', documents:[267, 268, 269, 154, 226, 227], scenes:[0, 125, 109]},
  {units:'pauseA2 a2-l19 orientationA2 a2-l20', documents:[283, 313, 314, 163, 263], scenes:[90, 52, 121]},
  {units:'boulangerieA2 a2-l21 candidatureA2 a2-l22 creationA2 a2-l23 depotA2 a2-l24', documents:[45, 46, 47, 20, 42, 100, 252], scenes:[19, 110, 52]},
  {units:'fle-b1-l01', documents:[171, 172, 124, 122], scenes:[140, 113]},
  {units:'fle-b1-l02', documents:[78, 54, 121, 259], scenes:[52, 89]},
  {units:'fle-b1-l03', documents:[81, 84, 201, 229], scenes:[16, 117]},
  {units:'fle-b1-l04', documents:[128, 265, 322, 324], scenes:[115, 129]},
  {units:'fle-b1-l05', documents:[12, 250, 287, 235], scenes:[133, 105]},
  {units:'fle-b1-l06', documents:[10, 99, 140, 259], scenes:[19, 110]},
  {units:'fle-b1-l07', documents:[286, 323, 325, 299], scenes:[138, 140]},
  {units:'fle-b1-l08', documents:[21, 151, 215, 14], scenes:[121, 19]},
  {units:'fle-b1-l09', documents:[160, 294, 155, 284], scenes:[0, 108]},
  {units:'fle-b1-l10', documents:[97, 155, 302, 310], scenes:[109, 112]},
  {units:'fle-b1-l11', documents:[298, 125, 138, 192], scenes:[66, 137]},
  {units:'fle-b1-l12', documents:[24, 156, 173, 250], scenes:[61, 138]},
  {units:'fle-b1-l13', documents:[89, 126, 137, 223], scenes:[129, 61]},
  {units:'fle-b1-l14', documents:[63, 165, 214, 225], scenes:[122, 112]},
  {units:'fle-b1-l15', documents:[139, 123, 134, 214], scenes:[135, 6]},
  {units:'fle-b1-communication', documents:[44, 144, 79, 202], scenes:[19, 113]},
]
// Une feuille enregistrée utilise la position de la piste. Garder la sélection
// historique en tête et ajouter les supports propres à chaque sous-thème à la suite.
const byUnit=new Map(groups.flatMap(group=>group.units.split(' ').map(unit=>[unit,group] as const)))
for (const extra of supplements) {
  for (const unit of extra.units.split(' ')) {
    const group=byUnit.get(unit)!
    byUnit.set(unit,{...group,documents:[...group.documents,...extra.documents]})
  }
}
export const listeningTopics=(unit:string)=>byUnit.get(unit) ?? byUnit.get('salutations')!
