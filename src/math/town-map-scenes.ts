import type { TownMapRelief } from './town-map-relief'

// Coordinates follow the photo from its upper left corner, on a 450 × 300 board.
export const townMapSize = { width: 450, height: 300 }
export const townMapGrid = { columns: 9, rows: 6 }
export const townMapImageDirectory = '/lib/images/maths/reperage-vallee/'

export type TownMapPoint = readonly [x: number, y: number]
export type TownMapScene = {
  id: string
  label: string
  description: string
  bridges: readonly [TownMapPoint, TownMapPoint]
  stream: readonly TownMapPoint[]
  road: readonly TownMapPoint[]
  trail: readonly TownMapPoint[]
  forest: readonly TownMapPoint[]
  markerCells: readonly [TownMapPoint, TownMapPoint, TownMapPoint, TownMapPoint, TownMapPoint]
  relief: TownMapRelief
}

export const townMapScenes: readonly TownMapScene[] = [
  {
    id: "amazonie", label: "Village d’Amazonie", description: "Village aux toits verts, forêt tropicale dense et deux ponts en bois.",
    bridges: [[220, 77], [218, 234]],
    stream: [[222, 0], [219, 55], [214, 96], [222, 140], [230, 181], [218, 234], [196, 300]],
    road: [[99, 140], [133, 121], [140, 91], [178, 75], [220, 77], [271, 87], [313, 103], [450, 109]],
    trail: [[0, 294], [65, 260], [109, 235], [157, 225], [218, 234], [293, 217], [353, 198], [417, 213]],
    forest: [[0, 0], [193, 0], [173, 57], [137, 74], [123, 117], [93, 131], [88, 191], [52, 247], [0, 269]],
    markerCells: [[1, 0], [2, 2], [7, 1], [7, 3], [6, 5]],
    relief: [46, 73, 117, 96, 90, 20],
  },
  {
    id: "vietnam", label: "Rizières du nord du Vietnam", description: "Rizières en terrasses et village aux toits rouges entre des collines boisées.",
    bridges: [[220, 81], [224, 240]],
    stream: [[231, 0], [215, 48], [220, 81], [214, 142], [229, 187], [224, 240], [228, 300]],
    road: [[106, 104], [142, 77], [169, 70], [220, 81], [257, 89], [335, 65], [422, 65], [450, 43]],
    trail: [[136, 287], [152, 261], [193, 240], [224, 240], [285, 234], [336, 239], [375, 220], [399, 190]],
    forest: [[0, 0], [139, 0], [162, 53], [128, 80], [100, 112], [100, 157], [61, 188], [0, 178]],
    markerCells: [[1, 1], [7, 1], [6, 2], [7, 3], [6, 4]],
    relief: [44, 42, 112, 81, 320, 40],
  },
  {
    id: "equateur", label: "Vallée de l’Équateur", description: "Village des Andes, petites terrasses et forêt humide sur le versant.",
    bridges: [[219, 71], [229, 235]],
    stream: [[225, 0], [213, 45], [219, 71], [229, 112], [231, 161], [216, 201], [229, 235], [233, 300]],
    road: [[0, 145], [47, 127], [114, 118], [141, 99], [158, 77], [182, 71], [219, 71], [260, 57], [303, 71]],
    trail: [[78, 253], [116, 228], [159, 219], [186, 229], [229, 235], [264, 235], [335, 271]],
    forest: [[251, 0], [450, 0], [450, 189], [408, 176], [369, 157], [341, 171], [315, 143], [305, 84], [260, 54]],
    markerCells: [[7, 1], [1, 2], [2, 3], [1, 4], [7, 4]],
    relief: [370, 45, 105, 84, 830, 50],
  },
  {
    id: "congo", label: "Village du bassin du Congo", description: "Pistes de terre rouge et maisons au bord d’un cours d’eau entouré de forêt dense.",
    bridges: [[220, 84], [218, 240]],
    stream: [[215, 0], [220, 84], [232, 132], [224, 190], [218, 240], [196, 300]],
    road: [[88, 154], [128, 113], [168, 86], [189, 74], [220, 84], [279, 96], [320, 124], [332, 158], [351, 183]],
    trail: [[111, 214], [148, 232], [189, 241], [218, 240], [270, 242], [300, 226], [307, 188]],
    forest: [[0, 0], [188, 0], [177, 71], [136, 105], [100, 148], [119, 202], [143, 242], [118, 300], [0, 300]],
    markerCells: [[1, 1], [7, 2], [6, 3], [2, 3], [7, 4]],
    relief: [58, 71, 100, 96, 260, 20],
  },
  {
    id: "utah", label: "Canyon de l’Utah", description: "Falaises de grès rouge, petites maisons et route traversant un ruisseau.",
    bridges: [[224, 86], [234, 235]],
    stream: [[215, 0], [219, 45], [224, 86], [218, 138], [234, 180], [234, 235], [204, 300]],
    road: [[0, 148], [61, 134], [113, 107], [163, 85], [224, 86], [308, 91], [366, 93], [415, 72], [450, 54]],
    trail: [[0, 246], [57, 239], [103, 216], [152, 219], [184, 233], [234, 235], [268, 240], [310, 255], [369, 259]],
    forest: [[201, 0], [242, 0], [238, 48], [250, 75], [238, 112], [255, 161], [263, 210], [239, 231], [199, 222], [186, 167], [193, 111], [199, 75]],
    markerCells: [[1, 0], [7, 0], [6, 2], [7, 3], [1, 4]],
    relief: [35, 30, 148, 102, 1220, 80],
  },
  {
    id: "maroc", label: "Oasis du Maroc", description: "Palmeraie irriguée, bâtiments en terre et pentes ocres.",
    bridges: [[225, 84], [224, 240]],
    stream: [[219, 0], [222, 53], [225, 84], [214, 130], [225, 175], [233, 211], [224, 240], [210, 300]],
    road: [[0, 215], [53, 183], [91, 133], [132, 98], [178, 83], [225, 84], [262, 82], [321, 112], [352, 142], [425, 166]],
    trail: [[56, 236], [106, 214], [146, 219], [181, 241], [224, 240], [261, 244], [318, 215], [354, 188]],
    forest: [[174, 0], [310, 0], [286, 52], [247, 81], [261, 114], [241, 170], [265, 210], [245, 252], [223, 292], [147, 300], [132, 264], [141, 230], [168, 191], [159, 149], [179, 92], [164, 57]],
    markerCells: [[2, 2], [7, 1], [7, 2], [8, 3], [2, 4]],
    relief: [60, 49, 136, 102, 480, 40],
  },
  {
    id: "namibie", label: "Dunes de Namibie", description: "Dunes rousses, hameau clairsemé et bande d’arbres le long de l’eau.",
    bridges: [[223, 84], [229, 238]],
    stream: [[222, 0], [213, 53], [223, 84], [232, 135], [227, 185], [229, 238], [220, 300]],
    road: [[0, 78], [39, 100], [82, 91], [132, 85], [182, 82], [223, 84], [272, 83], [334, 96], [394, 105], [450, 104]],
    trail: [[0, 229], [51, 215], [102, 214], [143, 239], [185, 240], [229, 238], [274, 236], [323, 229], [379, 238], [450, 242]],
    forest: [[187, 0], [248, 0], [246, 54], [254, 86], [270, 131], [270, 188], [252, 225], [253, 258], [244, 300], [179, 300], [174, 251], [161, 215], [166, 154], [185, 106], [181, 61]],
    markerCells: [[3, 3], [2, 1], [2, 2], [2, 4], [7, 2]],
    relief: [407, 27, 125, 85, 820, 40],
  },
  {
    id: "jordanie", label: "Wadi de Jordanie", description: "Ruisseau avec vasques bleues, rochers clairs et oliviers plantés.",
    bridges: [[220, 73], [226, 239]],
    stream: [[226, 0], [226, 49], [220, 73], [226, 115], [224, 141], [209, 159], [221, 211], [226, 239], [257, 300]],
    road: [[0, 164], [60, 129], [102, 111], [144, 99], [168, 78], [220, 73], [280, 72], [330, 53], [345, 0]],
    trail: [[58, 232], [113, 224], [153, 240], [189, 244], [226, 239], [259, 233], [309, 235], [365, 242], [450, 237]],
    forest: [[70, 140], [156, 115], [184, 135], [179, 161], [135, 168], [79, 184], [60, 164]],
    markerCells: [[1, 2], [7, 1], [7, 2], [6, 3], [2, 4]],
    relief: [52, 54, 133, 89, 570, 40],
  },
  {
    id: "acores", label: "Vallée des Açores", description: "Prairies vertes, maisons à toits orange, falaises de basalte et écume près du rivage.",
    bridges: [[226, 62], [221, 221]],
    stream: [[226, 0], [224, 61], [228, 119], [226, 171], [221, 221], [222, 300]],
    road: [[65, 132], [120, 109], [161, 93], [190, 67], [226, 62], [254, 64], [283, 94], [326, 123], [397, 139]],
    trail: [[50, 141], [84, 160], [129, 168], [172, 182], [195, 211], [221, 221], [249, 221], [297, 215], [330, 202], [328, 171]],
    forest: [[0, 0], [118, 0], [118, 30], [102, 68], [97, 91], [55, 122], [0, 135]],
    markerCells: [[1, 2], [2, 3], [7, 2], [7, 3], [6, 4]],
    relief: [26, 47, 113, 84, 60, 30],
  },
  {
    id: "madere", label: "Vallée de Madère", description: "Bourg en terrasses sur une île escarpée, forêt sombre et océan au pied de la vallée.",
    bridges: [[225, 72], [225, 230]],
    stream: [[223, 0], [225, 72], [215, 114], [222, 170], [225, 230], [217, 300]],
    road: [[107, 68], [135, 62], [164, 76], [194, 81], [225, 72], [257, 71], [262, 95], [278, 112], [322, 128], [368, 150], [450, 115]],
    trail: [[72, 160], [115, 176], [132, 205], [157, 209], [188, 222], [225, 230], [264, 225], [291, 209], [316, 200], [382, 199]],
    forest: [[291, 0], [450, 0], [450, 74], [399, 93], [337, 111], [298, 96], [269, 63], [277, 26]],
    markerCells: [[7, 0], [2, 2], [2, 3], [6, 3], [6, 4]],
    relief: [368, 40, 125, 93, 150, 60],
  },
  {
    id: "polynesie", label: "Vallée de Polynésie", description: "Cocotiers, maisons éparses et lagon turquoise au débouché du ruisseau.",
    bridges: [[224, 66], [223, 228]],
    stream: [[224, 0], [225, 64], [220, 111], [224, 167], [223, 228], [222, 300]],
    road: [[149, 66], [167, 73], [190, 69], [224, 66], [250, 73], [277, 97], [303, 126], [344, 150], [386, 154], [450, 180]],
    trail: [[0, 235], [83, 210], [120, 215], [148, 222], [190, 230], [223, 228], [261, 228], [303, 216], [361, 202], [412, 199], [450, 179]],
    forest: [[0, 0], [155, 0], [155, 45], [174, 87], [140, 116], [117, 158], [110, 197], [87, 210], [0, 218]],
    markerCells: [[1, 1], [2, 3], [6, 3], [7, 3], [6, 4]],
    relief: [43, 46, 130, 86, 40, 30],
  },
  {
    id: "islande", label: "Vallée glaciaire d’Islande", description: "Petites maisons colorées, pente de gravier et traces de neige bordant un ruisseau glaciaire.",
    bridges: [[211, 67], [220, 224]],
    stream: [[216, 0], [209, 67], [206, 116], [213, 165], [220, 224], [226, 300]],
    road: [[178, 38], [179, 65], [190, 68], [211, 67], [246, 67], [266, 80], [267, 138], [299, 157], [356, 175], [450, 165]],
    trail: [[147, 300], [169, 253], [180, 222], [220, 224], [264, 224], [306, 216], [348, 206], [403, 189], [450, 200]],
    forest: [[0, 65], [60, 80], [123, 91], [143, 114], [136, 140], [160, 172], [134, 192], [89, 182], [55, 171], [0, 181]],
    markerCells: [[2, 3], [6, 2], [7, 2], [6, 3], [7, 4]],
    relief: [403, 29, 133, 84, 140, 60],
  },
  {
    id: "suisse", label: "Vallée alpine suisse", description: "Chalets, prairies, conifères et eau de fonte entre deux versants alpins.",
    bridges: [[225, 82], [222, 230]],
    stream: [[236, 0], [215, 44], [225, 82], [227, 130], [215, 174], [222, 230], [208, 277], [212, 300]],
    road: [[0, 118], [53, 108], [105, 86], [158, 72], [194, 74], [225, 82], [266, 91], [312, 88], [357, 103], [409, 107], [450, 96]],
    trail: [[105, 254], [138, 238], [167, 225], [190, 232], [222, 230], [251, 214], [279, 208], [301, 187], [330, 162]],
    forest: [[0, 153], [54, 157], [75, 184], [71, 212], [104, 245], [121, 280], [103, 300], [0, 300]],
    markerCells: [[1, 4], [2, 1], [2, 3], [6, 3], [7, 2]],
    relief: [39, 30, 136, 102, 1100, 100],
  },
  {
    id: "perou", label: "Terrasses andines du Pérou", description: "Versants rocheux, cultures en terrasses et hameaux de pierre de chaque côté du torrent.",
    bridges: [[226, 81], [223, 232]],
    stream: [[221, 0], [225, 44], [226, 81], [224, 133], [229, 177], [223, 232], [225, 300]],
    road: [[114, 94], [144, 79], [177, 73], [226, 81], [266, 78], [300, 82], [347, 103], [401, 111], [450, 126]],
    trail: [[50, 202], [82, 215], [127, 236], [160, 237], [196, 230], [223, 232], [261, 227], [309, 246], [361, 262], [412, 250]],
    forest: [[270, 0], [318, 0], [306, 53], [288, 80], [311, 108], [344, 114], [339, 154], [318, 185], [305, 207], [264, 207], [252, 164], [267, 110], [253, 58]],
    markerCells: [[6, 1], [2, 3], [7, 2], [3, 4], [6, 4]],
    relief: [39, 64, 131, 114, 2450, 100],
  },
  {
    id: "nepal", label: "Vallée du Népal", description: "Maisons aux toits d’ardoise, forêt de pins et champs en gradins près d’un torrent.",
    bridges: [[226, 71], [216, 225]],
    stream: [[218, 0], [210, 40], [226, 71], [233, 120], [218, 165], [216, 225], [227, 300]],
    road: [[33, 110], [78, 89], [122, 75], [168, 64], [199, 67], [226, 71], [263, 77], [294, 74], [333, 60]],
    trail: [[104, 290], [146, 252], [175, 244], [193, 226], [216, 225], [244, 224], [276, 222], [314, 220], [347, 230]],
    forest: [[265, 0], [450, 0], [450, 204], [412, 180], [373, 174], [339, 139], [331, 107], [303, 71], [277, 69]],
    markerCells: [[7, 1], [1, 1], [2, 2], [1, 3], [6, 3]],
    relief: [395, 52, 125, 94, 1720, 80],
  },
  {
    id: "canada", label: "Forêts des Rocheuses", description: "Conifères et chalets isolés entre un torrent clair et des pentes de granite.",
    bridges: [[223, 80], [226, 224]],
    stream: [[237, 0], [241, 47], [223, 80], [235, 134], [224, 193], [226, 224], [237, 300]],
    road: [[0, 128], [63, 110], [112, 96], [157, 77], [194, 79], [223, 80], [274, 73], [318, 63], [367, 52], [399, 27], [388, 0]],
    trail: [[40, 200], [94, 185], [127, 186], [166, 198], [193, 216], [226, 224], [277, 224], [301, 212], [344, 218], [370, 243], [408, 280]],
    forest: [[0, 136], [49, 117], [71, 139], [67, 177], [125, 187], [170, 219], [167, 261], [145, 300], [0, 300]],
    markerCells: [[1, 3], [7, 2], [7, 4], [3, 3], [6, 4]],
    relief: [42, 31, 145, 99, 1010, 70],
  },
  {
    id: "japon", label: "Vallée rurale du Japon", description: "Cerisiers fleuris, parcelles cultivées, bambous et maisons aux toits gris.",
    bridges: [[223, 72], [226, 229]],
    stream: [[230, 0], [213, 49], [223, 72], [230, 130], [234, 181], [226, 229], [224, 300]],
    road: [[84, 42], [112, 37], [144, 50], [175, 66], [223, 72], [261, 71], [294, 57], [326, 72]],
    trail: [[0, 276], [59, 254], [117, 251], [163, 230], [188, 228], [226, 229], [271, 233], [304, 222], [353, 234], [382, 245]],
    forest: [[262, 0], [450, 0], [450, 178], [415, 164], [395, 133], [356, 96], [326, 71], [300, 83], [275, 61]],
    markerCells: [[1, 1], [2, 3], [7, 2], [6, 3], [7, 5]],
    relief: [381, 39, 125, 91, 180, 40],
  },
  {
    id: "italie", label: "Vallée de Toscane", description: "Bourg en pierre, vignes, cyprès et oliveraies au bord d’un ruisseau.",
    bridges: [[220, 77], [225, 239]],
    stream: [[229, 0], [219, 47], [220, 77], [233, 139], [225, 186], [225, 239], [233, 300]],
    road: [[0, 139], [62, 117], [108, 95], [132, 73], [168, 79], [220, 77], [252, 75], [304, 58], [350, 47]],
    trail: [[55, 213], [102, 228], [157, 238], [190, 238], [225, 239], [269, 239], [318, 246], [378, 247], [450, 236]],
    forest: [[1, 24], [56, 31], [87, 55], [112, 78], [83, 103], [33, 113], [0, 111]],
    markerCells: [[1, 2], [7, 1], [7, 2], [2, 4], [6, 4]],
    relief: [397, 82, 114, 95, 140, 30],
  },
  {
    id: "ecosse", label: "Vallée des Highlands", description: "Bruyère, maisons de pierre, conifères et ruisseau rapide.",
    bridges: [[218, 70], [221, 237]],
    stream: [[227, 0], [213, 42], [218, 70], [216, 132], [213, 187], [221, 237], [230, 300]],
    road: [[0, 61], [47, 55], [92, 54], [135, 70], [173, 77], [218, 70], [267, 73], [310, 82], [377, 101], [450, 117]],
    trail: [[35, 181], [67, 202], [122, 221], [154, 236], [184, 239], [221, 237], [276, 239], [338, 247], [397, 242], [450, 241]],
    forest: [[286, 0], [450, 0], [450, 115], [396, 103], [347, 86], [307, 78], [281, 55], [277, 26]],
    markerCells: [[7, 0], [2, 1], [2, 3], [6, 2], [7, 4]],
    relief: [392, 66, 129, 100, 170, 40],
  },
  {
    id: "finlande", label: "Vallée forestière de Finlande", description: "Conifères, clairières et maisons rouges de chaque côté d’un cours d’eau calme.",
    bridges: [[217, 77], [231, 234]],
    stream: [[235, 0], [215, 53], [217, 77], [223, 114], [225, 162], [235, 200], [231, 234], [227, 300]],
    road: [[130, 48], [158, 65], [192, 74], [217, 77], [260, 72], [310, 69], [355, 57]],
    trail: [[74, 262], [115, 251], [150, 242], [187, 234], [231, 234], [269, 235], [312, 231], [346, 220], [410, 204]],
    forest: [[0, 0], [136, 0], [126, 40], [140, 65], [118, 84], [94, 89], [95, 121], [79, 160], [43, 170], [0, 165]],
    markerCells: [[1, 1], [1, 3], [7, 1], [6, 2], [7, 3]],
    relief: [48, 62, 114, 85, 105, 15],
  },
  {
    id: "mars", label: "Colonie sur Mars", description: "Serres sous dôme et habitations claires dans un canyon rouge, près d’un cours d’eau turquoise.",
    bridges: [[219, 78], [207, 231]],
    stream: [[231, 0], [226, 37], [219, 78], [224, 119], [231, 138], [218, 177], [210, 212], [207, 231], [226, 300]],
    road: [[43, 98], [84, 85], [136, 84], [175, 75], [219, 78], [267, 82], [314, 89], [367, 103], [398, 128], [414, 172], [395, 200]],
    trail: [[71, 182], [102, 204], [151, 227], [179, 231], [207, 231], [256, 228], [297, 219], [347, 216], [395, 200]],
    forest: [[262, 31], [304, 21], [351, 38], [370, 80], [352, 112], [303, 119], [270, 103], [251, 70]],
    markerCells: [[2, 1], [1, 2], [7, 0], [7, 3], [6, 4]],
    relief: [39, 35, 126, 88, 720, 80],
  },
  {
    id: "ecocite", label: "Écocité du futur", description: "Immeubles végétalisés et passerelles aériennes au-dessus d’un ruisseau au milieu des arbres.",
    bridges: [[226, 67], [225, 230]],
    stream: [[241, 0], [226, 67], [227, 106], [238, 135], [230, 178], [219, 201], [225, 230], [233, 300]],
    road: [[48, 81], [97, 77], [140, 77], [177, 63], [226, 67], [253, 71], [282, 57], [324, 41], [338, 17], [352, 0]],
    trail: [[69, 238], [108, 219], [145, 222], [176, 230], [225, 230], [268, 229], [296, 214], [336, 202], [359, 206], [398, 226], [450, 245]],
    forest: [[95, 88], [149, 77], [180, 86], [191, 121], [183, 163], [151, 190], [118, 195], [81, 183], [77, 150]],
    markerCells: [[1, 2], [1, 0], [1, 3], [7, 2], [7, 4]],
    relief: [387, 58, 129, 88, 230, 30],
  },
  {
    id: "exoplanete", label: "Vallée d’une exoplanète", description: "Forêts mauves, couches minérales claires et modules d’observation au bord de l’eau.",
    bridges: [[231, 74], [209, 221]],
    stream: [[269, 0], [253, 29], [231, 74], [231, 113], [247, 147], [228, 189], [209, 221], [218, 266], [238, 300]],
    road: [[87, 188], [124, 167], [168, 134], [174, 102], [192, 78], [231, 74], [262, 73], [280, 111], [307, 122], [339, 131], [372, 126]],
    trail: [[91, 185], [106, 196], [150, 209], [178, 220], [209, 221], [243, 222], [267, 239], [283, 267], [287, 300]],
    forest: [[10, 0], [192, 0], [248, 27], [222, 57], [172, 61], [126, 46], [80, 53], [32, 39], [0, 34]],
    markerCells: [[1, 0], [2, 1], [6, 2], [7, 2], [2, 3]],
    relief: [390, 43, 134, 94, 910, 80],
  },
  {
    id: "polaire", label: "Station de recherche polaire", description: "Bâtiments orange et panneaux solaires entre rochers enneigés, conifères et torrent de fonte.",
    bridges: [[223, 74], [218, 224]],
    stream: [[228, 0], [224, 74], [218, 126], [220, 172], [218, 224], [219, 300]],
    road: [[54, 133], [81, 110], [132, 108], [164, 89], [193, 74], [223, 74], [281, 76], [313, 95], [322, 144], [352, 155]],
    trail: [[51, 171], [98, 188], [124, 190], [149, 209], [184, 223], [218, 224], [268, 222], [303, 228], [336, 235], [401, 226]],
    forest: [[312, 154], [351, 145], [382, 159], [402, 182], [406, 211], [383, 225], [341, 220], [313, 198], [301, 174]],
    markerCells: [[7, 3], [2, 3], [2, 2], [6, 1], [7, 2]],
    relief: [57, 38, 134, 98, 280, 70],
  },
  {
    id: "australie", label: "Vallée des eucalyptus", description: "Bois d’eucalyptus, pistes de terre rouge et maisons aux toits de tôle le long d’un ruisseau.",
    bridges: [[226, 74], [231, 230]],
    stream: [[229, 0], [234, 45], [226, 74], [241, 125], [225, 163], [234, 189], [231, 230], [228, 300]],
    road: [[52, 86], [99, 83], [139, 85], [181, 77], [226, 74], [273, 75], [306, 59], [322, 31], [333, 0]],
    trail: [[117, 300], [129, 262], [150, 245], [184, 237], [231, 230], [271, 233], [304, 236], [326, 224], [352, 205], [393, 204], [450, 216]],
    forest: [[0, 0], [215, 0], [190, 38], [155, 70], [139, 113], [167, 152], [145, 179], [107, 169], [101, 206], [54, 225], [0, 216]],
    markerCells: [[1, 1], [7, 0], [7, 2], [7, 3], [6, 4]],
    relief: [44, 53, 132, 109, 360, 40],
  }
]

export const originalTownMap: TownMapScene = {
  id: "plan", label: "Plan de la vallée", description: "Vue aérienne d’une vallée boisée, de maisons et d’un terrain de sport de part et d’autre d’un ruisseau.",
  bridges: [[228, 69], [223, 235]],
  stream: [[246, 0], [231, 34], [228, 69], [221, 113], [206, 164], [213, 211], [223, 235], [230, 300]],
  road: [[25, 141], [63, 111], [101, 94], [127, 82], [166, 68], [228, 69], [284, 75], [345, 67], [389, 61], [450, 57]],
  trail: [[21, 224], [46, 209], [92, 197], [135, 205], [173, 227], [223, 235], [257, 223], [302, 206], [348, 204]],
  forest: [[0, 0], [213, 0], [209, 42], [166, 61], [130, 81], [100, 88], [63, 110], [40, 136], [0, 142]],
  markerCells: [[1, 0], [1, 3], [2, 2], [7, 0], [7, 2]],
  relief: [42, 36, 123, 86, 500, 40],
}

export function townMapStream(scene: TownMapScene): TownMapPoint[] {
  const bridgeHeights = new Set(scene.bridges.map(([, y]) => y))
  return [...scene.stream.filter(([, y]) => !bridgeHeights.has(y)), ...scene.bridges].sort((a, b) => a[1] - b[1])
}

function control(before: TownMapPoint, from: TownMapPoint, to: TownMapPoint, after: TownMapPoint, axis: 0 | 1) {
  const first = from[axis]
  const second = to[axis]
  const low = Math.min(first, second)
  const high = Math.max(first, second)
  const clamp = (value: number) => Math.max(low, Math.min(high, value))
  return [clamp(first + (second - before[axis]) / 6), clamp(second - (after[axis] - first) / 6)] as const
}

// Interpolates the annotated route while keeping each bend inside its measured interval.
export function townMapCurve(points: readonly TownMapPoint[], stream = false) {
  return points.slice(1).map((to, index) => {
    const from = points[index]!
    const before = points[index - 1] ?? from
    const after = points[index + 2] ?? to
    const [firstX, secondX] = control(before, from, to, after, 0)
    const [firstY, secondY] = stream
      ? [from[1] + (to[1] - from[1]) / 3, to[1] - (to[1] - from[1]) / 3]
      : control(before, from, to, after, 1)
    return { from, to, firstX, firstY, secondX, secondY }
  })
}
