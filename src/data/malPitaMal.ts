import type { Song } from './songs';

const chorus = [
  '[Am]මල් පිට මල් [G]හැලෙන දිගු [F]මාව[E]තේ',
  '[Am]පිය මත පිය තබමින් [G]හිනැහෙන [F]නුඹේ… [G]',
  '[Am]ඉඟි නැලවුමට [G]වශී වී… [Dm] [Am]',
  '[Am]අත් තල [G]නඟයි [F]තුරුපත් ප[E]වා…',
];

const interlude = [
  '| [Am] | [E] | [Dm] | - | [E] | - |',
  '| [Am] | [E] | [Dm] | - | [E] | - |',
  '| [Am] | [G] | [F] | [E] |',
];

export const malPitaMal: Song = {
  id: 'mal-pita-mal',
  title: 'මල් පිට මල්',
  romanized: 'Mal Pita Mal',
  artist: 'Amal Perera',
  categories: ['Slow'],
  key: 'Am',
  beat: '4/4',
  color: 'sage',
  sections: [
    { name: 'Chorus', lines: chorus },
    { name: 'Intro', lines: ['| [Am] | [G] | [F] | [E] |'] },
    { name: 'Chorus · repeat', lines: chorus },
    { name: 'Interlude', lines: interlude },
    { name: 'Verse 1', lines: [
      '[Am]දිය පිට දිය රැළි [G]නඟන ගං [Am]දියේ',
      '[Am]සැඩ රළ මතින් [G]ඔරුවක [Am]නැඟී',
      '[Dm]එතෙරට යනු දැක [E]ඔබයි මමයි',
      '[F]සැඩ නළ [G]පවා හමන හැටි [Am]පුදුමයි',
      '[F]සැඩ නළ [G]පවා හමන හැටි [Am]පුදුමයි [E]',
    ] },
    { name: 'Chorus · repeat', lines: chorus },
    { name: 'Verse 2', lines: [
      '[Am]වැහි පිට වැහි [G]හැලෙන [Am]රාත්‍රියේ',
      '[Am]උණුහුම් වෙමින් [G]තුරුලට [Am]වෙවී',
      '[Dm]මුදු රස විඳින සඳ [E]ඔබයි මමයි',
      '[F]හිරිකඩ [G]පවා දැනෙන හැටි [Am]පුදුමයි',
      '[F]හිරිකඩ [G]පවා දැනෙන හැටි [Am]පුදුමයි [E]',
    ] },
    { name: 'Chorus · repeat', lines: chorus },
  ],
};
