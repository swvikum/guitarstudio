import type { Song } from './songs';

const adoreChorus = [
  '[D]O come, let us adore Him',
  '[D]O come, let us adore [A]Him',
  '[G]O come, let us adore [A]Him [G]',
  '[D]Christ [A]the [D]Lord',
];
const adoreRefrain = [
  '[D]O come all ye faithful',
  '[D]Come let us adore [D]him',
  '[D]O come all ye faithful',
  '[D]Come let us adore [D]him',
];
const saviourChorus = [
  'I love You [D]Lord I worship [Bm]You',
  'Hope which was [A]lost now stands [D]renewed',
  'I give my [D]life to honour [Bm]this',
  'The love of [A]Christ the Saviour [D]King',
];
const felizVerse = [
  'N.C. Feliz [C]Navi[D]dad,',
  'Feliz [G]Navidad,',
  'Feliz [C]Navidad, próspero [D]año y felici[G]dad.',
];
const felizChorus = [
  'N.C. I wanna wish you a [C]Merry Christmas,',
  '[D]I wanna wish you a [G]Merry Christmas,',
  '[Em]I wanna wish you a [C]Merry Christmas,',
  'From the [D7]bottom of my [G]heart.',
];

export const christmasDayCarols: Song[] = [
  {
    id: 'o-come-all-ye-faithful',
    title: 'O Come All Ye Faithful',
    romanized: 'O Come All Ye Faithful (Adeste Fideles)',
    artist: 'Traditional · John Francis Wade / Frederick Oakeley',
    categories: ['Christmas Carols', 'English', 'Hymns'],
    language: 'en',
    key: 'D',
    color: 'sage',
    sections: [
      { name: 'Chorus 1 · practice', lines: adoreChorus },
      { name: 'Verse 1', lines: [
        '[D]O come all ye [A]faithful',
        '[D]Joyful and [A]triumphant',
        'O [Bm]come ye, O [A]come ye to [E]Bethle[A]hem',
        '[D]Come and [G]behold [D]Him',
        '[G]Born the King of [A]angels',
      ] },
      { name: 'Chorus 1', lines: adoreChorus },
      { name: 'Chorus 2', lines: adoreRefrain },
      { name: 'Verse 2', lines: [
        '[D]O Sing, choirs of [A]angels',
        '[D]Sing in [A]exultation',
        '[Bm]Sing all ye [A]citizens of [E]heaven a[A]bove',
        '[D]Glory to [G]God [D]',
        '[G]Glory in the [A]highest',
      ] },
      { name: 'Chorus 1 · repeat', lines: adoreChorus },
      { name: 'Verse 3', lines: [
        '[D]Yes, Lord, we [A]greet Thee',
        '[D]Born this happy [A]morning',
        '[Bm]Jesus, to [A]Thee be all [E]glory [A]given',
        '[D]Word of the [G]Fa[D]ther',
        '[G]Now in flesh [A]appearing',
      ] },
      { name: 'Chorus 1 · repeat', lines: adoreChorus },
    ],
  },
  {
    id: 'silent-night-with-saviour-king',
    title: 'Silent Night (with Saviour King)',
    romanized: 'Silent Night Holy Night Saviour King Savior King',
    artist: 'Hillsong Worship',
    categories: ['Christmas Carols', 'English', 'Hymns'],
    language: 'en',
    key: 'D',
    color: 'blue',
    sections: [
      { name: 'Chorus · practice', lines: saviourChorus },
      { name: 'Verse 1', lines: [
        '[D]Silent night holy night',
        '[A]All is calm [Bm]all is bright',
        '[G]Round yon virgin [D]mother and child',
        '[G]Holy infant so [D]tender and mild',
        '[A]Sleep in heavenly [Bm]pea-[E]ce',
        '[D]Sleep in [A]heavenly [D]peace',
      ] },
      { name: 'Verse 2', lines: [
        '[D]Silent night holy night',
        '[A]Shepherds quake at [Bm]the [D]sight',
        '[G]Glories stream from [D]heaven afar',
        '[G]Heavenly host sing [D]hallelujah',
        '[A]Christ the Saviour is [Bm]bo-[E]rn',
        '[D]Christ the [A]Saviour is [D]born',
      ] },
      { name: 'Interlude', lines: ['[D] [Bm] [A] [D]'] },
      { name: 'Chorus', lines: saviourChorus },
      { name: 'Verse 3', lines: [
        '[D]Silent night holy night',
        '[A]Son of God [Bm]love’s pure [D]light',
        '[G]Radiant beams from Thy [D]holy face',
        '[G]With the dawn of [D]redeeming grace',
        '[A]Jesus Lord at Thy [Bm]bir-[E]th',
        '[A]Jesus Lord at Thy [D]birth',
      ] },
    ],
  },
  {
    id: 'feliz-navidad',
    title: 'Feliz Navidad',
    romanized: 'Feliz Navidad',
    artist: 'José Feliciano',
    categories: ['Christmas Carols', 'English'],
    language: 'en',
    key: 'G',
    color: 'peach',
    sections: [
      { name: 'Chorus · practice', lines: [...felizChorus, ...felizChorus] },
      { name: 'Intro · 2×', lines: ['[G] [C] [D] [G]', '[G] [C] [D] [G]'] },
      { name: 'Verse', lines: [...felizVerse, ...felizVerse] },
      { name: 'Chorus', lines: [...felizChorus, ...felizChorus] },
      { name: 'Verse · repeat', lines: [...felizVerse, ...felizVerse] },
      { name: 'Chorus · repeat', lines: [...felizChorus, ...felizChorus] },
    ],
  },
];
