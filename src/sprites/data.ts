// Pixel sprites as character grids. Each character is one pixel, '.' is transparent.
// The palette maps characters to colors.

export interface Sprite {
  rows: readonly string[];
  palette: Readonly<Record<string, string>>;
}

/** Colors of Mops, the crate and the sunflower. */
const SCENE: Record<string, string> = {
  'O': '#2A211C',
  'B': '#7E6957',
  'L': '#94806C',
  'S': '#62513F',
  'D': '#4A3B30',
  'T': '#C08850',
  'W': '#F2ECE2',
  'P': '#E8A6AC',
  'G': '#2A9D8F',
  'E': '#1E1A17',
  'C': '#E59A9A',
  'A': '#B07818',
  'X': '#3F6B2E',
  'F': '#F2C230',
  'H': '#D99A1E',
  'I': '#6B4429',
  'M': '#4A2C17',
  'J': '#B07A4A',
  'N': '#8A5A34',
  'Y': '#5A3A22',
  'V': '#6FA34A',
  'U': '#4E7D34',
  'R': '#C9734A',
  'Q': '#A65A37',
  'K': '#DCCDB6'
};

export const MOPS_FRAMES = ['sit', 'blink', 'loaf', 'drowsy', 'sleep', 'stretch'] as const;
export type MopsFrame = (typeof MOPS_FRAMES)[number];

export const MOPS: Record<MopsFrame, Sprite> = {
  sit: { palette: SCENE, rows: [
    '..O...........O........',
    '.OBO.........OBO.......',
    '.OPBO.......OBPO.......',
    'OBPPBOOOOOOOBPPBO......',
    'OBLLBBBBBBBBBLLBO......',
    'OBLBBDBBDBBDBBLBO......',
    'OBBBBBBDBDBBBBBBO......',
    'OBBEEBBBBBBBEEBBO......',
    'OBBEGBBBBBBBEGBBO......',
    'OCCBBBBBPBBBBBCCOO.....',
    '.OBBBBBWWWBBBBBOLLOO...',
    '..OBBBWWWWWBBBOBDBBBO..',
    '..OOOOOOOOOOOODBBDBSBO.',
    '..OBBBBBBBBBBBBDBBDSBO.',
    '..OBBBBBBBBBBBBBDBBSBO.',
    '..OBBBBBBBBBBBBBBDBSBO.',
    '..OBBBBBBBBBBBBBBDSSBO.',
    '..OBBBBOOOOOOOOOOOSSBO.',
    '..OBWWOBBDBBDBBDBBOSBO.',
    '..OWWWOBDBBDBBDBBBBOO..',
    '...OOOOOOOOOOOOOOOOO...',
  ] },
  blink: { palette: SCENE, rows: [
    '..O...........O........',
    '.OBO.........OBO.......',
    '.OPBO.......OBPO.......',
    'OBPPBOOOOOOOBPPBO......',
    'OBLLBBBBBBBBBLLBO......',
    'OBLBBDBBDBBDBBLBO......',
    'OBBBBBBDBDBBBBBBO......',
    'OBBBBBBBBBBBBBBBO......',
    'OBEEEBBBBBBBEEEBO......',
    'OCCBBBBBPBBBBBCCOO.....',
    '.OBBBBBWWWBBBBBOLLOO...',
    '..OBBBWWWWWBBBOBDBBBO..',
    '..OOOOOOOOOOOODBBDBSBO.',
    '..OBBBBBBBBBBBBDBBDSBO.',
    '..OBBBBBBBBBBBBBDBBSBO.',
    '..OBBBBBBBBBBBBBBDBSBO.',
    '..OBBBBBBBBBBBBBBDSSBO.',
    '..OBBBBOOOOOOOOOOOSSBO.',
    '..OBWWOBBDBBDBBDBBOSBO.',
    '..OWWWOBDBBDBBDBBBBOO..',
    '...OOOOOOOOOOOOOOOOO...',
  ] },
  loaf: { palette: SCENE, rows: [
    '............................',
    '............................',
    '..O...........OOOOOOOO......',
    '.OBO........OOBOLLLLLLOO....',
    '.OPBO......OOBPOBDBBDBBBO...',
    'OBPPBOOOOOOOBPPBOBDBBDBBSO..',
    'OBLLBBBBBBBBBLLBOBBDBBBBSO..',
    'OBLBBDBBDBBDBBLBOBDBBDBBSSO.',
    'OBBBBBBDBDBBBBBBOBBBDBBBSSO.',
    'OBBEEBBBBBBBEEBBOBBBBBBBSSO.',
    'OBBEGBBBBBBBEGBBOBBBBBBSSSO.',
    'OCCBBBBBPBBBBBCCOBBBBBBSSO..',
    '.OBBBBBWWWBBBBBOBBBBBBSSO...',
    '..OWWWOWOWWWOBOBBBBBBSSO....',
    '..OOOOOOOOOOOOBBDBBDBBSO....',
    '...OOOOOOOOOOOOOOOOOOOO.....',
  ] },
  drowsy: { palette: SCENE, rows: [
    '............................',
    '............................',
    '..O...........OOOOOOOO......',
    '.OBO........OOBOLLLLLLOO....',
    '.OPBO......OOBPOBDBBDBBBO...',
    'OBPPBOOOOOOOBPPBOBDBBDBBSO..',
    'OBLLBBBBBBBBBLLBOBBDBBBBSO..',
    'OBLBBDBBDBBDBBLBOBDBBDBBSSO.',
    'OBBBBBBDBDBBBBBBOBBBDBBBSSO.',
    'OBBBBBBBBBBBBBBBOBBBBBBBSSO.',
    'OBBEGBBBBBBBEGBBOBBBBBBSSSO.',
    'OCCBBBBBPBBBBBCCOBBBBBBSSO..',
    '.OBBBBBWWWBBBBBOBBBBBBSSO...',
    '..OWWWOWOWWWOBOBBBBBBSSO....',
    '..OOOOOOOOOOOOBBDBBDBBSO....',
    '...OOOOOOOOOOOOOOOOOOOO.....',
  ] },
  sleep: { palette: SCENE, rows: [
    '............................',
    '............................',
    '..............OOOOOOOO......',
    '..O.........OOOLLLLLLLOO....',
    '.OBO.......OBOBOBDBBDBBBO...',
    '.OPBO.....OBOBPOBBDBBDBBSO..',
    'OBPPBOOOOOOOBPPBOBBDBBBBSO..',
    'OBLLBBBBBBBBBLLBOBDBBDBBSSO.',
    'OBLBBDBBDBBDBBLBOBBBDBBBSSO.',
    'OBBBBBBDBDBBBBBBOBBBBBBBSSO.',
    'OBBBBBBBBBBBBBBBOBBBBBBSSSO.',
    'OBEEEBBBBBBBEEEBOBBBBBBSSO..',
    'OCCBBBBBPBBBBBCCOBBBBBSSO...',
    '.OBBBBBWWWBBBBBOBBBBBSSO....',
    '..OBBBWWWWWBBBOBDBBDBBSO....',
    '...OOOOOOOOOOOOOOOOOOOO.....',
  ] },
  stretch: { palette: SCENE, rows: [
    '.............................OO...',
    '............................ODO...',
    '............................OBO...',
    '......O...........O..OOOOOOOOBO...',
    '.....OBO.........OBOOLLLLLLLBBO...',
    '.....OPBO.......OBPODBBDBBDBBSO...',
    '....OBPPBOOOOOOOBPPBODBBDBBDBSO...',
    '....OBLLBBBBBBBBBLLBOBDBBDBBSSO...',
    '....OBLBBDBBDBBDBBLBOBBBBBBBSSO...',
    '....OBBBBBBDBDBBBBBBOBBBBBBBSSO...',
    '....OBBEEBBBBBBBEEBBOBBBBBOBSSO...',
    '....OBBEGBBBBBBBEGBBOBBBOOOBSSO...',
    '....OCCBBBBBPBBBBBCCOOOO..OBSSO...',
    '.....OBBBBBWWWBBBBBO......OBBSO...',
    '.....OOBBBWWWWWBBBO.......OBBSO...',
    'OOOOOOOOOOOOOOOOOO........OBSSO...',
    'OWWWWWOBOWWWWWOO..........OBSSO...',
    'OWWWWWOBOWWWWWO...........OWWWO...',
    'OOOOOOOOOOOOOOO...........OOOOO...',
  ] },
};

export const CRATE: Sprite = { palette: SCENE, rows: [
    'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO',
    'OJJJJJJJJJJJJJJJJJJJJJJJJJJJJO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    'ONNYYYYYYYYYYYYYYYYYYYYYYYYNNO',
    'ONNJJJJJJJJJJJJJJJJJJJJJJJJNNO',
    'OENJJJJJJJJJJJJJJJJJJJJJJJJNEO',
    'ONNNNNNNNNNNNNNNNNNNNNNNNNNNNO',
    'ONNYYYYYYYYYYYYYYYYYYYYYYYYNNO',
    'ONNJJJJJJJJJJJJJJJJJJJJJJJJNNO',
    'OENNNNNNNNNNNNNNNNNNNNNNNNNNEO',
    'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO',
  ] };

export const SUNFLOWER: Sprite = { palette: SCENE, rows: [
    '....AAAA....',
    '..AAFFFFAA..',
    '.AFFHFFHFFA.',
    '.AFHMMMMHFA.',
    'AFFMIIIIMFFA',
    'AFHMIMIMMHFA',
    'AFHMIIMIMHFA',
    'AFFMIMIIMFFA',
    '.AFHMMMMHFA.',
    '.AFFHFFHFFA.',
    '..AAFFFFAA..',
    '....AAAA....',
    '.....XUX....',
    '.....XUX....',
    '..XX.XUX....',
    '.XVVXXUX....',
    'XVVVVUUX....',
    '.XXXXXUX....',
    '.....XUX....',
    '.....XUXXX..',
    '.....XUUVVX.',
    '.....XUVVVVX',
    '.....XUXXXX.',
    '.....XUX....',
    '.....XUX....',
    '.....XUX....',
    '.....XUX....',
    '.....XUX....',
  ] };

export const MOPS_HEAD: Sprite = { palette: SCENE, rows: [
    '..O...........O..',
    '.OBO.........OBO.',
    '.OPBO.......OBPO.',
    'OBPPBOOOOOOOBPPBO',
    'OBLLBBBBBBBBBLLBO',
    'OBLBBDBBDBBDBBLBO',
    'OBBBBBBDBDBBBBBBO',
    'OBBEEBBBBBBBEEBBO',
    'OBBEGBBBBBBBEGBBO',
    'OCCBBBBBPBBBBBCCO',
    '.OBBBBBWWWBBBBBO.',
    '..OBBBWWWWWBBBO..',
    '...OOOOOOOOOOO...',
  ] };

const ICONS: Record<string, string> = {
  'O': '#2A211C',
  'Y': '#F6D365',
  'Z': '#C98A1B',
  'R': '#F2ECE2',
  'B': '#8EC5E8',
  'K': '#7A6E66',
  'V': '#A8D46F',
  'U': '#6FA34A'
};

export const COIN: Sprite = { palette: ICONS, rows: [
    '..OOOO..',
    '.OYYYYO.',
    'OYYZYYZO',
    'OYYZYYZO',
    'OYYZYYZO',
    'OYYYYYZO',
    '.OZZZZO.',
    '..OOOO..',
  ] };

export const CAR: Sprite = { palette: ICONS, rows: [
    '..OOOOOO..',
    '.OBBORBBO.',
    'ORRRRRRRRO',
    'ORRRRRRRRO',
    'OOOOOOOOOO',
    '.OKO..OKO.',
    '..O....O..',
  ] };

export const SPROUT: Sprite = { palette: ICONS, rows: [
    '.OO...OO.',
    'OVVO.OUVO',
    'OUVVOVVUO',
    '.OOVVVOO.',
    '...OUO...',
    '...OUO...',
    '...OOO...',
  ] };

/** Single-color sprites. They take the CSS text color, so a theme can recolor them. */
const MONO: Record<string, string> = { O: 'currentColor' };

export const CLOUD: Sprite = { palette: MONO, rows: ['...OOOO.....', '.OOOOOOOO...', 'OOOOOOOOOOOO'] };
export const STAR: Sprite = { palette: MONO, rows: ['.O.', 'OOO', '.O.'] };
export const SPARK: Sprite = { palette: MONO, rows: ['O'] };
export const MOON: Sprite = {
  palette: MONO,
  rows: ['..OOOO..', '.OOO....', 'OOO.....', 'OOO.....', 'OOO.....', 'OOO.....', '.OOO....', '..OOOO..'],
};
export const ICON_SUN: Sprite = {
  palette: MONO,
  rows: ['...O...', '.O...O.', '..OOO..', 'O.OOO.O', '..OOO..', '.O...O.', '...O...'],
};
export const ICON_MOON: Sprite = {
  palette: MONO,
  rows: ['..OOO..', '.OO....', 'OO.....', 'OO.....', 'OO.....', '.OO....', '..OOO..'],
};

const FLOWER_ROWS = ['..P..', '.PCP.', '..P..', '..U..', '.UU..', '..UU.', '..U..'];
export const FLOWER_YELLOW: Sprite = { palette: { P: '#F2B544', C: '#FFF4DE', U: '#4E7D34' }, rows: FLOWER_ROWS };
export const FLOWER_PINK: Sprite = { palette: { P: '#E8A6AC', C: '#FFF4DE', U: '#4E7D34' }, rows: FLOWER_ROWS };
