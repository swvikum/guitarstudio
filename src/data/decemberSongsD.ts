import type { Song } from './songs';

type Section = Song['sections'][number];
const section = (name: string, lines: string[]): Section => ({ name, lines });
const bars = (...rows: string[][]) => rows.map(row => '| ' + row.map(chord => chord === '-' ? chord : '[' + chord + ']').join(' | ') + ' |');
const chart = (chorus: string[], intro: string[], interlude: string[], verses: string[][]): Section[] => [
  section('Chorus', chorus), section('Intro', intro), section('Chorus · repeat', chorus),
  ...verses.flatMap((verse, i) => [
    section(i === 0 ? 'Interlude' : 'Interlude · repeat', interlude),
    section('Verse ' + (i + 1), verse), section('Chorus · repeat', chorus),
  ]),
];

const tharukaIntro = bars(
  ['F#m', 'A', 'E', '-'], ['B', '-', 'E', '-'],
  ['F#m', 'A', 'E', '-'], ['B', '-', 'E', '-'], ['A', 'G#m', 'B7', '-'],
);
const tharukaChorus = [
  '[E]තාරුකා පෙළින් එහා, සේද නිල් ගුවන් [F#m]තලේ',
  '[A]ලෝකයයි [G#m]සුරංගනා, [F#m]මනෝ [A]නන්ද [E]පෙම්වන්තයෝ',
  '[B]එහෙ [B7]ගිහින් [E]ඉඳින්නෙලු',
  '[E]ආදරේ සුරංග [F#m]ලෝකයේ පහන් වැටේ',
  '[A]රත්තරන් [G#m]පහන් තරු [F#m]කරයි [A]අන්න [E]ආරාධනා',
  '[B]එහෙ [B7]ඉඳින්න [E]එන්නලු [E] [B] [B7]ආදරේ කුමාරි [E]හා',
];

const podiIntro = bars(['G', '-', 'Am', '-', 'G', 'C', 'G', '-']);
const podiChorusOnce = [
  '[G]පොඩි දුවගේ සිනා වැලයි, පොඩි පුතුගේ කතා [D]පෙළයි',
  '[D]ප්‍රිය බිරිඳගෙ [C]සෙනේ විලයි, [D]මගේ නිවන [D7]මගේ [G]පැල්පතයි',
];
const podiVerse = (lines: [string, string]) => [...lines, ...bars(['G', '-']), ...lines];

const goluLast = 'කඳුළු [D]සලන්න [A]ඉඩ නොතබන්න [D]';
const goluChorus = [
  '[D]ගොළු හදවත විවර [A]කරන්න',
  'නොඉඳ [A]හිතේ තද කරන් මට [D]කියන්න',
  goluLast, goluLast,
];

const suduIntro = bars(['D', '-', '-', 'A', '-', '-', 'A7', 'D']);
const suduChorusOnce = [
  'සුදු මැණි[G]කේ මගේ මැණි[D]කේ',
  '[D]අලුයම හිරු එළිය වගෙයි [A]නේ',
  'කැකුළු [D]මල් අග පිපු[D7]ණා',
  'මගේ හද[G]වත බැඳු[Gm]ණා',
  'තව මෙ[D]වන් දෙයක් නැ[A]තැයි සිතෙන්නේ [D]',
];

const athugalaFirst = '[G]ඇතුගල වෙහෙර [Em]වඳින ඇත්කඳ [C]ලිහිණි [G]රෑන';
const athugalaChorus = [
  athugalaFirst, athugalaFirst,
  '[G]නුඹ ගැන [Am]කියන වචන [D]උහුලා [G]ගන්න බැරුව',
  '[G]ඇත්කඳ වෙහෙර මළුවෙ මං… [D]හැඬුවෙමි [D7]දුකට [G]රත්තරන්',
  '[G]ඇත්කඳ [Em]වෙහෙර මළුවෙ [Bm]මං… [Em] [Bm]හැඬුවෙමි [D7]දුකට රත්තරන් [G]',
];
const athugalaTail = ['Am', 'Em', 'D', 'Em', 'G', '-'];

export const decemberSongsD: Song[] = [
  {
    id: 'tharuka-pelin-eha', title: 'තාරුකා පෙළින් එහා', romanized: 'Tharuka Pelin Eha',
    artist: 'Athula Adhikari & Samitha Mudunkotuwa', categories: ['Slow'], key: 'E', beat: '6/8', color: 'lavender',
    sections: chart(tharukaChorus, tharukaIntro, tharukaIntro, [
      [
        '[E]කඳු නිම්නේ අප දෙන්නා තනිවෙලා',
        'සුදු [F#m]මීදුම් අප දෑතේ පැටලී[E]ලා',
        '[E]මේ සැඳෑ පවනැල්ලේ හරි සීතයි',
        'ඔබ මා [F#m]ඉන්නේ මිනිසුන්ගේ දුර ඈතයි',
        '[E]පෙම් සැඳෑව මේ, [B]සුරංගනාව මේ',
        '[F#m]යහන් තල [B7]වේවිදෝ [E]මන්දා… ([E7])',
      ],
      [
        '[E]අත් පටලා තුරු අතරින් දිව යමුදෝ',
        'සිරි පොද [F#m]වැස්සේ අපි තෙමිලා ගුලි වෙමුදෝ',
        '[E]අපි දෙන්නයි සැඳෑවේ කඳු රෑනයි',
        'හමුවූ [F#m]යාමේ මේ යාමේ මට සීතයි',
        '[E]පෙම් සැඳෑව මේ [B]සුරංගනා ලොවේ',
        '[F#m]යහන් තල [B7]වේවිදෝ [E]මන්දා… ([E7])',
      ],
    ]),
  },
  {
    id: 'podi-duwage-sina-walai', title: 'පොඩි දුවගේ සිනා වැලයි', romanized: 'Podi Duwage Sina Walai',
    artist: 'Somathilaka Jayamaha', categories: ['Acoustic'], key: 'G', beat: '6/8', color: 'green',
    sections: chart([...podiChorusOnce, ...podiChorusOnce], [...podiIntro, ...podiIntro], [...podiIntro, ...podiIntro], [
      podiVerse([
        '[G]කටු මැටි ගෑ බිත්ති පුරා, [Am]පළිඟු මැණික් එළිය දිලේ',
        '[D]ගොම මැටි ගෑ [Am]ගෙබිම මගේ, [D]පියවිලි [G]බුමුතුරුණු වගේ',
      ]),
      podiVerse([
        '[G]ලබන නමුත් දුක් පීඩා, [Am]කුඩු වුණොත් පුංචි පැලේ',
        '[D]අඹුදරුවන් [Am]අතරතුරේ, [D]මට නිම්නැති [G]සුවය දැනේ',
      ]),
    ]),
  },
  {
    id: 'golu-hadawatha', title: 'ගොළු හදවත', romanized: 'Golu Hadawatha Wiwara Karanna',
    artist: 'Paul Fernando', categories: ['Baila'], key: 'D', beat: '6/8', color: 'yellow',
    sections: chart(goluChorus,
      bars(['D', '-', 'Em', '-', 'A', '-', 'D', '-']),
      bars(['D', '-', 'A', '-', '-', '-', 'A7', 'D']), [
        [
          '[D]මුවගින් සිනා නගනවා [A]නෙතගින් බැලුම් බලනවා [D]',
          '[D]ඉන් රහසක් පැවසෙනවා [A]වාගේ මට වැටහෙනවා [D]',
        ],
        [
          '[D]දැඩි සෙනෙහසක් තියෙනවා [A]එය හිත තුළ තෙරපෙනවා [D]',
          '[D]ඔබ තනියම දුක් වෙනවා [A]වාගේ මට වැටහෙනවා [D]',
        ],
        [
          '[D]ගීයෙන් ඔබ අමතනවා [A]මගෙ අදහස පවසනවා [D]',
          '[D]ඔබ නිහඬවම සිටිනවා [A]මා හදවත වැළපෙනවා [D]',
        ],
      ]),
  },
  {
    id: 'sudu-manike-mage-manike', title: 'සුදු මැණිකේ', romanized: 'Sudu Manike Mage Manike',
    artist: 'Clarence Wijewardena', categories: ['Acoustic'], key: 'D', beat: '6/8', color: 'blue',
    sections: chart([...suduChorusOnce, ...suduChorusOnce], [...suduIntro, ...suduIntro], [...suduIntro, ...suduIntro], [
      [
        '[D7]ඇල් හේනේ [G]පැල් රැකලා [D]කල් යන්නේ [G]නිදි මරලා [D]',
        '[D7]ඇල් හේනේ [G]පැල් රැකලා [D]කල් යන්නේ [G]නිදි මරලා [D]',
        'සුදු මැණිකේ [C]ගැන සිතලා [G]මම ඉන්නේ [A]මග බලලා [D]',
      ],
      [
        '[D7]නිල් දෑසේ [G]රුව දැකලා [D]මල් රහසේ [G]හිනැහෙනවා [D]',
        '[D7]නිල් දෑසේ [G]රුව දැකලා [D]මල් රහසේ [G]හිනැහෙනවා [D]',
        'සුදු මැණිකේ [C]මම එනවා [G]ඔබ කැන්දාගෙන [A]එනවා [D]',
      ],
    ]),
  },
  {
    id: 'athugala-wehera-wadina', title: 'ඇතුගල වෙහෙර වඳින', romanized: 'Athugala Wehera Wadina',
    artist: 'Chamara Weerasinghe', categories: ['Slow'], key: 'G', beat: '6/8', color: 'green',
    sections: chart(athugalaChorus,
      bars(['G', '-', 'G', '-', 'D', '-', '-', 'Am'], athugalaTail),
      bars(['G', '-', 'Bm', '-', 'Am', '-', 'F', '-'], athugalaTail), [
        [
          '[G]රන්තාලිය වැව ළඟ උන් [Am]කාලය මතකද',
          '[D]අතීත මතක අරන් [D7]නුඹ ගිය [G]දුරක තරම',
          '[G]වැව [C]පාමුල ඉඳගෙන [G]මං… [Bm]හැඬුවේ [D7]දුකට [G]රත්තරන්',
        ],
        [
          '[G]ඇතුගල කන්ද තවම [Am]සඳ සිපගන්න තරම',
          '[D]දැක දැක ඉන්න බැරුව [D7]මගෙ හිත [G]ගිනි වැදුණම',
          '[G]කුරුණෑගල [C]අහසත් [G]දැන්… [Bm]හඬාවි [D7]දුකට [G]රත්තරන්',
        ],
      ]),
  },
];
