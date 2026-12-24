// Pixel sprites as character grids. Each character is one pixel, '.' is transparent.
// The palette maps characters to colors.

export interface Sprite {
  rows: readonly string[];
  palette: Readonly<Record<string, string>>;
}

/** Colors of Mops, the crate and the sunflower. */
const scenePalette: Record<string, string> = {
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

export type MopsFrame = 'sit' | 'blink' | 'loaf' | 'drowsy' | 'sleep' | 'stretch' | 'walk1' | 'walk2';

export const mops: Record<MopsFrame, Sprite> = {
  sit: { palette: scenePalette, rows: [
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
  blink: { palette: scenePalette, rows: [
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
  loaf: { palette: scenePalette, rows: [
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
  drowsy: { palette: scenePalette, rows: [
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
  sleep: { palette: scenePalette, rows: [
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
  stretch: { palette: scenePalette, rows: [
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
  walk1: { palette: scenePalette, rows: [
    '..O...........O...............',
    '.OBO.........OBO..............',
    '.OPBO.......OBPO..............',
    'OBPPBOOOOOOOBPPBO.............',
    'OBLLBBBBBBBBBLLBO.........OO..',
    'OBLBBDBBDBBDBBLBO........ODBO.',
    'OBBBBBBDBDBBBBBBO........OBO..',
    'OBBEEBBBBBBBEEBBO........ODO..',
    'OBBEGBBBBBBBEGBBOOOOOOOOOOBO..',
    'OCCBBBBBPBBBBBCCOLLLLLLLLBBO..',
    '.OBBBBBWWWBBBBBOBDBBDBBDBBBSO.',
    '..OBBBWWWWWBBBODBBDBBDBBDBBSO.',
    '...OOOOOOOOOOOBBBBBBBBBBBBSSO.',
    '...OBBBBBBBBBBBBBBBBBBBBBBSSO.',
    '...OBBBBBBBBBBBBBBBBBBBBBSSO..',
    '...OOOOOOOOOOOOOOOOOOOOOOOO...',
    '..OBBBO.OSSSO......OSSSOOBBBO.',
    '..OBBBO.OSSSO......OSSSOOBBBO.',
    '..OBBBO.OSSSO......OSSSOOBBBO.',
    '..OBBBO.OSSSO......OSSSOOBBBO.',
    '..OWWWO.OWWWO......OWWWOOWWWO.',
    '..OOOOO.OOOOO......OOOOOOOOOO.',
  ] },
  walk2: { palette: scenePalette, rows: [
    '..............................',
    '..O...........O...............',
    '.OBO.........OBO..............',
    '.OPBO.......OBPO..............',
    'OBPPBOOOOOOOBPPBO.............',
    'OBLLBBBBBBBBBLLBO.........OO..',
    'OBLBBDBBDBBDBBLBO........ODBO.',
    'OBBBBBBDBDBBBBBBO........OBO..',
    'OBBEEBBBBBBBEEBBO........ODO..',
    'OBBEGBBBBBBBEGBBOOOOOOOOOOBO..',
    'OCCBBBBBPBBBBBCCOLLLLLLLLBBO..',
    '.OBBBBBWWWBBBBBOBDBBDBBDBBBSO.',
    '..OBBBWWWWWBBBODBBDBBDBBDBBSO.',
    '...OOOOOOOOOOOBBBBBBBBBBBBSSO.',
    '...OBBBBBBBBBBBBBBBBBBBBBBSSO.',
    '...OBBBBBBBBBBBBBBBBBBBBBSSO..',
    '...OOOOOBBBOOOOOOOOOOBBBOOOSO.',
    '....OSSOBBBO........OBBBOSSSO.',
    '....OSSOBBBO........OBBBOSSSO.',
    '....OSSOBBBO........OBBBOSSSO.',
    '....OWWOWWWO........OWWWOWWWO.',
    '....OOOOOOOO........OOOOOOOOO.',
  ] },
};

export const crate: Sprite = { palette: scenePalette, rows: [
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

export const sunflower: Sprite = { palette: scenePalette, rows: [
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

/** Winter scene: snowman instead of the sunflower, snow and a blanket on the crate. */
const winterPalette: Record<string, string> = {
  ...scenePalette,
  'z': '#F7FAFC',
  'y': '#C6D6E6',
  'k': '#E8822E',
  'j': '#B85A1C',
  'g': '#5C8A3E',
  'h': '#3F6B2E',
  'r': '#B8453A',
  'q': '#7E2E28',
  'u': '#6B7F98',
};

export const snowman: Sprite = { palette: winterPalette, rows: [
    '...OOOOOO....',
    '...OEEEEO....',
    '...OrrrrO....',
    '.OOOOOOOOOO..',
    '..uzzzzzzu...',
    '..uzEzzEzu...',
    '..uzzzkkkkj..',
    '..uyzzzzzyu..',
    '..OgggggggO..',
    '.OugghuuuuO..',
    'Muzghzzzzyu..',
    '.MughzEzzzyuM',
    '..IghzzzzyuM.',
    '..OghzEzzzyu.',
    '..uzzzzzzyyu.',
    '.yyyyyyyyyyy.',
    'uzzzzzzzzzzyu',
    'uzzzzEzzzzzyu',
    'uzzzzzzzzzzyu',
    'uzzzzEzzzzyyu',
    'uyzzzzzzzzyyu',
    'uyyzzzzzzyyyu',
    '.uyyyyyyyyyu.',
    '..uuuuuuuuu..',
  ] };

export const snowCap: Sprite = { palette: winterPalette, rows: [
    '.....zzz..........zzzzz.......',
    '.zzzzzzzzz....zzzzzzzzzzzzzzz.',
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
    'yzzyyzzzyzzzyyzzzyzzzzyyzzzzzy',
    '.y...y.......y......yy....y...',
  ] };

export const blanket: Sprite = { palette: winterPalette, rows: [
    'OOOOOOOOOOOOOOOOOO',
    'OrrWrrqrrWrrqrrWrO',
    'OqqWqqqqqWqqqqqWqO',
    'OrrWrrqrrWrrqrrWrO',
    'OOOOOOOOOOOOOOOOOO',
    '.W.W.W.W.W.W.W.W..',
  ] };

export const mopsHead: Sprite = { palette: scenePalette, rows: [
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

/** The head on an even 16-pixel grid, so favicons scale to 16, 32 and 144 px without uneven pixels. */
export const favicon: Sprite = { palette: scenePalette, rows: [
    '..O..........O..',
    '.OBO........OBO.',
    '.OPBO......OBPO.',
    'OBPPBOOOOOOBPPBO',
    'OBLLBBBBBBBBLLBO',
    'OBLBBDBDDBDBBLBO',
    'OBBBBBDBBDBBBBBO',
    'OBBEEBBBBBBEEBBO',
    'OBBEGBBBBBBEGBBO',
    'OCCBBBBPPBBBBCCO',
    '.OBBBBBWWBBBBBO.',
    '..OBBBWWWWBBBO..',
    '...OOOOOOOOOO...',
  ] };

const iconPalette: Record<string, string> = {
  'O': '#2A211C',
  'Y': '#F6D365',
  'Z': '#C98A1B',
  'R': '#F2ECE2',
  'B': '#8EC5E8',
  'K': '#7A6E66',
  'V': '#A8D46F',
  'U': '#6FA34A'
};

export const coin: Sprite = { palette: iconPalette, rows: [
    '..OOOO..',
    '.OYYYYO.',
    'OYYZYYZO',
    'OYYZYYZO',
    'OYYZYYZO',
    'OYYYYYZO',
    '.OZZZZO.',
    '..OOOO..',
  ] };

export const car: Sprite = { palette: iconPalette, rows: [
    '..OOOOOO..',
    '.OBBORBBO.',
    'ORRRRRRRRO',
    'ORRRRRRRRO',
    'OOOOOOOOOO',
    '.OKO..OKO.',
    '..O....O..',
  ] };

export const sprout: Sprite = { palette: iconPalette, rows: [
    '.OO...OO.',
    'OVVO.OUVO',
    'OUVVOVVUO',
    '.OOVVVOO.',
    '...OUO...',
    '...OUO...',
    '...OOO...',
  ] };

/** Single-color sprites. They take the CSS text color, so a theme can recolor them. */
const monoPalette: Record<string, string> = { O: 'currentColor' };

export const cloud: Sprite = { palette: monoPalette, rows: ['...OOOO.....', '.OOOOOOOO...', 'OOOOOOOOOOOO'] };
export const star: Sprite = { palette: monoPalette, rows: ['.O.', 'OOO', '.O.'] };
export const moon: Sprite = {
  palette: monoPalette,
  rows: ['..OOOO..', '.OOO....', 'OOO.....', 'OOO.....', 'OOO.....', 'OOO.....', '.OOO....', '..OOOO..'],
};
export const iconSun: Sprite = {
  palette: monoPalette,
  rows: ['...O...', '.O...O.', '..OOO..', 'O.OOO.O', '..OOO..', '.O...O.', '...O...'],
};
export const iconMoon: Sprite = {
  palette: monoPalette,
  rows: ['..OOO..', '.OO....', 'OO.....', 'OO.....', 'OO.....', '.OO....', '..OOO..'],
};
export const iconPause: Sprite = {
  palette: monoPalette,
  rows: ['.......', '.OO.OO.', '.OO.OO.', '.OO.OO.', '.OO.OO.', '.OO.OO.', '.......'],
};
export const iconPlay: Sprite = {
  palette: monoPalette,
  rows: ['.O.....', '.OOO...', '.OOOO..', '.OOOOO.', '.OOOO..', '.OOO...', '.O.....'],
};

const flowerRows = ['..P..', '.PCP.', '..P..', '..U..', '.UU..', '..UU.', '..U..'];
export const flowerYellow: Sprite = { palette: { P: '#F2B544', C: '#FFF4DE', U: '#4E7D34' }, rows: flowerRows };
export const flowerPink: Sprite = { palette: { P: '#E8A6AC', C: '#FFF4DE', U: '#4E7D34' }, rows: flowerRows };

/** Sea life around the about section. */
const seaPalette: Record<string, string> = {
  X: '#3F6B3A',
  D: '#C4622A',
  Q: '#A63D28',
  T: '#6B73A6',
  L: '#FFFFFF',
  B: '#A8DCF7',
  U: '#5C8A3E',
  O: '#2A211C',
  F: '#E8873A',
  P: '#F0A8A0',
  R: '#D9654A',
  S: '#A3ABD8',
  W: '#FFF4DE',
};
export const fish: Sprite = { palette: seaPalette, rows: [
  '.....OOOO.....',
  'OO..OFFFDOO...',
  'OFO.OFFWFFFDO.',
  'OFDOFFFWFFFWOO',
  'OFFFFFWWFFFOWO',
  'OFDOFFFWFFFFFO',
  'OFO.ODFWFFDDO.',
  'OO..ODDWDDOO..',
  '.....OOOOO....',
] };
export const fishSmall: Sprite = { palette: seaPalette, rows: [
  'O..OOOO.',
  'OOOSTSSO',
  'OSSSTSOO',
  'OOOTTSSO',
  'O..OOOO.',
] };
export const weed: Sprite = { palette: seaPalette, rows: [
  '..UX....',
  '.UX.....',
  '.UX..UX.',
  '..UX..UX',
  '..UX..UX',
  '.UX..UX.',
  'UX..UX..',
  'UX..UX..',
  '.UX..UX.',
  '..UX..UX',
  '..UX..UX',
  '.UX..UX.',
  '.UXUUX..',
  '..UXX...',
  '..UX....',
] };
export const weedSmall: Sprite = { palette: seaPalette, rows: [
  '..UX..',
  '.UX...',
  'UX..UX',
  '.UX.UX',
  '..UXX.',
  '..UX..',
  '.UX...',
  '.UX...',
] };
export const starfish: Sprite = { palette: seaPalette, rows: [
  '....O....',
  '...ORO...',
  'OOOORROOO',
  'ORRRPRQQO',
  '.ORPRPQO.',
  '..ORRQO..',
  '.ORRORQO.',
  '.OQO.OQO.',
  '.OO...OO.',
] };
export const anchor: Sprite = { palette: seaPalette, rows: [
  '.....OOO.....',
  '....OTTTO....',
  '....OTOTO....',
  '....OTTTO....',
  '..OOOOTOOOO..',
  '..OSSSSTTTO..',
  '..OOOOSTOOO..',
  '.....OSO.....',
  '.OO..OSO..OO.',
  'OSTO.OSO.OTTO',
  'OTSO.OSO.OTTO',
  '.OSSSOSOTTTO.',
  '..OOSSSTTOO..',
  '....OOOOO....',
] };
export const bubble: Sprite = { palette: seaPalette, rows: [
  '.BBB.',
  'BL..B',
  'B...B',
  'B...B',
  '.BBB.',
] };
export const bubbleSmall: Sprite = { palette: seaPalette, rows: [
  '.B.',
  'B.B',
  '.B.',
] };
export const shell: Sprite = { palette: seaPalette, rows: [
  '..OOOO..',
  '.OPWPWO.',
  'OPWPWPWO',
  'OPWPWPWO',
  '.OPWPWO.',
  '..OOOO..',
] };
/** Seabed hills, one seamless tile. Drawn as a mask, so the color comes from the theme. The empty top row gets clipped (About.astro). */
export const dune: Sprite = { palette: monoPalette, rows: [
  '........................................................................................................................',
  '........OOOOOOOOOOOOOO..................OOOOOOOOOOOOOO..................................................................',
  '......OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO................................................................',
  '..OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO............................................................',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO..........................................................',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO..................................................OOOO',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO..............OOOOOOOOOOOOOOOOOO..............OOOOOO',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO',
  'OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO',
] };
