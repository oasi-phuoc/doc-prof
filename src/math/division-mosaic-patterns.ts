// Les caractères représentent le fond (.), la silhouette (x) et ses détails (o).
export const divisionMosaicPatterns = [
  { name: 'Un hérisson', pixels: [
    '...........', '....x.x.x..', '...xxoxxx..', '..xoxoxoxx.', '.xxxxxxxxx.', 'oooxxxxxxx.',
    '.ooxxxxxxx.', '..xxxxxxxx.', '...xx..xx..',
  ] },
  { name: 'Une tortue', pixels: [
    '...........', '...xxxx....', '..xoooxx...', '.xoxoxox.ox', 'xxoooxxx.xx', '.xxxxxxxxx.',
    '..xx..xx...', '..ox..ox...',
  ] },
  { name: 'Un champignon', pixels: [
    '....xxx....', '..xxoxxxx..', '.xoxxxxoxx.', 'xxxxxxxxxxx', 'oxxxxxxoxxx',
    '.....o.....', '....ooo....', '....ooo....', '...ooooo...',
  ] },
  { name: 'Un ananas', pixels: [
    '..o..o..o..', '...o.o.o...', '....ooo....', '...xxxxx...', '..xoxoxxx..', '..xxoxoxx..',
    '..xoxoxxx..', '..xxoxoxx..', '...xxxxx...',
  ] },
  { name: 'Un cactus', pixels: [
    '.....x.....', '....xxx....', '.x..xox..x.', '.xx.xxx.xx.', '.xx.xox.xx.', '.xxxxoxxxx.',
    '..xxxxxxx..', '....xxx....', '...ooooo...', '....ooo....',
  ] },
  { name: 'Un renard', pixels: [
    '.x.......x.', '.ox.....xo.', '.xox...xox.', '.xxxxxxxxx.', '.xxoxxoxxx.', '..xxxxxxx..',
    '..ooxxxoo..', '...ooooo...', '....oxo....', '.....o.....',
  ] },
  { name: 'Un pingouin', pixels: [
    '....xxx....', '...xxxxx...', '...xoxox...', '...xxoxx...', '..xxoooxx..',
    '.xxxoooxxx.', '.xxoooooxx.', '..xooooox..', '...xxxxx...', '..oo...oo..',
  ] },
  { name: 'Une coccinelle', pixels: [
    '...x...x...', '....x.x....', '....xxx....', '..xxxoxxx..', '.xxoxxoxxx.', '.xxxxoxxxx.',
    '.xoxxxxoxx.', '.xxxxoxxxx.', '..xxxxxxx..', '...xxxxx...',
  ] },
  { name: 'Un escargot', pixels: [
    '...........', '..xxxxx....', '.xxoooxx...', '.xooxoxx.x.', '.xoxxoxx..x', '.xooooxx.xx',
    '..xxxxxxxxx', '.oxxxxxxx..', 'xxxxxxxx...',
  ] },
  { name: 'Une abeille', pixels: [
    '...oo.oo...', '..ooo.ooo..', '...ooooo...', '....xxx....', '..xxxxxxx..', '.oooooooo..',
    'xxxxxxxxxx.', '.oooooooo..', '..xxxxxxx..', '....xxx....',
  ] },
  { name: 'Une grenouille', pixels: [
    '...........', '..xx...xx..', '.xoxx.xoxx.', '.xxxxxxxxx.', '.xxxxxxxxx.',
    '..oxxxxxo..', '...ooooo...', '.xxxxxxxxx.', '.xxx...xxx.',
  ] },
  { name: 'Un hippocampe', pixels: [
    '.....xxx...', '....xxoxx..', '....xxxxx..', '...xx......', '..xxxx.....',
    '...xoxx....', '....xxxx...', '.....xxxx..', '...x...xx..', '...xxxxx...',
  ] },
  { name: 'Un dauphin', pixels: [
    '.....xx....', '....xxxx...', '...xxxxxxx.', '..xxxxoxxxx', '.xxxxxxxx..',
    'xxxxxx.....', 'xxxxx......', '.xxx.......', '..xxxxx....', '...x..xx...',
  ] },
  { name: 'Un lapin', pixels: [
    '..xx...xx..', '..xo...ox..', '..xo...ox..', '...x...x...', '...xxxxx...',
    '..xxxxxxx..', '..xoxxoxx..', '..xxxxxxx..', '...xxoxx...', '....xxx....',
  ] },
  { name: 'Un éléphant', pixels: [
    '.xxxxxxx...', 'xxxxxxxxx..', 'xxooxxoxxx.', 'xoooxxxxxx.', 'xxxxxxx.xx.', '.xxxxx..xx.',
    '..xxx...xx.', '..xxx.xxxx.', '..xxx.ooo..',
  ] },
  { name: 'Un crabe', pixels: [
    'x.x.....x.x', 'xxx.....xxx', '.xx.....xx.', '..x.x.x.x..', '...xxxxx...',
    '..xxxxxxx..', '.xxoxxxoxx.', 'xxxxxxxxxxx', '.xx.xxx.xx.', 'x.x.....x.x',
  ] },
  { name: 'Un canard', pixels: [
    '.......xxx.', '......xxox.', '......xxxxo', '.......xx..', 'x.....xxx..',
    'xx...xxxx..', 'xxxxxxxxx..', '.xxxxxxxx..', '..xxooxx...', '...xxxx....',
  ] },
  { name: 'Une guitare', pixels: [
    '.........oo', '........oxx', '.......oxx.', '......oxx..', '.....oxx...',
    '..xxoxx....', '.xxxxxx....', 'xxxoxx.....', 'xxxxxx.....', '.xxxx......',
  ] },
  { name: 'Un casque audio', pixels: [
    '....xxx....', '..xxxxxxx..', '.xxx...xxx.', '.xx.....xx.', '.x.......x.',
    '.x.......x.', '.xoo...oox.', '.xoo...oox.', '.xoo...oox.', '..oo...oo..',
  ] },
  { name: 'Une montgolfière', pixels: [
    '...xxxxx...', '..xxoooxx..', '.xxxoooxxx.', '.xxxoooxxx.', '.xxxoooxxx.',
    '..xxoooxx..', '...xxxxx...', '....x.x....', '....x.x....', '....ooo....',
  ] },
  { name: 'Un phare', pixels: [
    '.....x.....', '....xxx....', '.o..xox..o.', 'oo..xox..oo', '...xxxxx...',
    '....xxx....', '....ooo....', '....xxx....', '...ooooo...', '...xxxxx...',
  ] },
  { name: 'Un train', pixels: [
    '........x..', '.......x...', '......x....', '.xxxx..oo..', '.xoox..oo..',
    '.xxxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx', '..oo...oo..', '..oo...oo..',
  ] },
  { name: 'Une glace', pixels: [
    '....ooo....', '...ooooo...', '..oooxooo..', '..oooooooo.', '..ooooooo..',
    '...xxxxx...', '...xoxxx...', '....xxx....', '....xox....', '.....x.....',
  ] },
  { name: 'Une clé', pixels: [
    '...xxx.....', '..xxxxx....', '.xx...xx...', '.xx...xx...', '..xxxxx....',
    '...xxxx....', '.....xxxx..', '......oxxx.', '.......xxxx', '........oxx',
  ] },
  { name: 'Un vélo', pixels: [
    '......xx...', '...o...x...', '...xx..x...', '....xxxx...', '.oo.x.x.oo.',
    'o..oxxo...o', 'o..x..o...o', 'o...o.o...o', '.ooo...ooo.',
  ] },
] as const
