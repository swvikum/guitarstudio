import type { Song } from './songs';

const part = (name: string, lines: string[]): Song['sections'][number] => ({ name, lines });
const repeat = (lines: string[]) => part('Chorus · repeat', lines);

const master = [
  '[C]අප අතරේ [D]කඹ ඇදිල්ලේ [G]තරඟේ මේ', '[G] [Am] [Bm] | - | [C]',
  '[C]නිම වෙන්නට [Am]කල් ගතවේ[D]දෝ… [D] [C#] [C]', '[C]අනේ සර්, [Bm]අපි මිතුරන් [Em]වේදෝ…',
  '[D]එදා දවසේ [C]උදා [Bm]වේ[G]වි දෝ… [C]', '[D]එදා දවසේ [C]උදා [Bm]වේ[G]වි දෝ… [C]',
];
const unmadini = [
  '[D]උන්මාදිනී [Em]හැඟුණා…', '[A]අනුරාග දෑසින් [D]බලා…', 'සොඳුරුයි සුපෙම් [Em]ලෝචනා…',
  '[A]නෑසේ නුඹේ [D]ගායනා…', 'දෙනුවන් සෙවූ [Em]අංජනා…', '[G]රාධා මගේ [A]අංගනා…',
];
const bappage = [
  '[A7]අපේ පුංචි බැඳපු [G]බාප්පාගේ [A]අක්කගේ දුව', '| [D] | [Dsus4] | [D] | [Dsus4] |',
  '[A7]අපි චූටි කාලේ එකට [G]සෙල්ලම් බත්', '[A]ඉව්වා කුමරිය | [D] | [Dsus4] | [D] | [Dsus4] |',
  'ලොකු [Bm]වෙන්න වෙන්න අපි [F#m]දුරස් වුණා [G]නේද', '[D]සොඳුරියා… [Dsus4] [D] [Dsus4]',
  '[A7]මීට අවුරුද්දයි මාස හයක් [G]මුහුණු පොතේ', '[A]පෙම් කෙරුවා වග | [D] | [Dsus4] | [D] | [Dsus4] |',
  '[A7]ඇගේ තාත්තගේ රැවිලි [G]අතරේ මට ඉඟි බිඟි', '[A]පෑපු සොඳුරිය | [D] | [Dsus4] | [D] | [Dsus4] |',
  '[A7]හරි ලස්සන පොඩි කෙල්ල [G]හින්දා ආදරේට', '[A]කිව්වා නම මාලා',
];

export const decemberSongsB: Song[] = [
  { id: 'master-sir-bns', title: 'මාස්ටර් සර්', romanized: 'Master Sir (Panam Aten) · BnS version', artist: 'Bathiya & Santhush', categories: ['Slow'], key: 'G', beat: '4/4', color: 'lavender', sections: [
    part('Chorus', master), part('Intro', ['| [G] | [C] | [Em] | [C] |', '| [G] | [C] | [Em] | [D] |']), repeat(master),
    part('Verse 1', [
      '[G]පනම් අටෙන් මට [C]වැඩි කර [Em]දුන්නා', 'හැකි [G]වුණත් බත් [C]මිටක්, දරුවට [D]කවන්න [Dsus4/D]',
      '[Am]මාස්ටර් සර්, මගේ [C]හිමි තැන [D]දෙනවාදෝ', '[Am]අනේ සර්, [C5]අනුකම්පා [G]නොසිතේදෝ…', '[G] [Am] [Bm] | - | [C]',
    ]), repeat(master),
    part('Verse 2', [
      '[G]මට මතක් වෙනවා, සුද්දා [C]තැළු පෙළු [Em]හැටි', '[G]අපි කතා කළේ, පණ [C]ගැහි ගැහී දණින් [D]වැටී',
      '[Am]මාස්ටර් සර්, මගේ [C]හිමි තැන මට [D]දෙන්න', '[Am]අනේ සර්, [C5]කරුණාවෙන් [G]සලකන්න',
    ]), repeat(master), part('Ending', ['[D]එදා දවස [C]උදා [Bm]වේවිදෝ [C]ඕ [Bm]ඕ [Am]ඕ… [G]']),
  ] },
  { id: 'unmadini-hanguna', title: 'උන්මාදිනී හැඟුණා', romanized: 'Unmadini Hanguna', artist: 'Bathiya & Santhush', categories: ['Slow'], key: 'D', beat: '4/4', color: 'blue', sections: [
    part('Chorus', unmadini), part('Intro', ['| [D] | [Dsus2] | [D] | [Dsus2] |']), repeat(unmadini),
    part('Verse 1', [
      '[D]මල් මී සුගන්දේ [Em]නැළවී වෙළී', '[F#m]මල් වැල් [F#m7]ගොතන්නී [Bm]වෘන්ද වනේ',
      '[D]නිල් විල් [B7]තලාවේ [Em]කිමිදී මිදී…', '[F#m]කොයි දායි [F#m7]විඳින්නේ [Bm]සඳේ සුවේ',
      '[G]රණ්මිණි මෙවුල්දම් [D]බඳිනා වෙලේ', '[Em]කෝ කොයිද රාධා [A]උන්මාදිනී',
    ]), repeat(unmadini), part('Interlude', ['| [D] | [Dsus2] | [D] | [Dsus2] |', '| [Bm] | [F#m] | [Em] | [F#m] |', '| [Em] | [F#m] | [Bm] | - |']),
    part('Verse 2', [
      '[D]ගෝපි ලියන් හා [Em]යමුනා තෙරේ', '[F#m]අවුදින් මුළාවූ [Bm]රාධා මගේ',
      '[D]වස්සානේ ආ මේ [Em]කුළු වලින්', '[F#m]සන්තාපයේ ළා [Bm]පොද වැහුණේ',
      '[G]රණ්මිණි මෙවුල්දම් [D]බඳිනා වෙලේ', '[Em]කෝ කොයිද රාධා [A]උන්මාදිනී',
    ]), repeat(unmadini),
  ] },
  { id: 'bappage-akkage-duwa', title: 'බාප්පාගේ අක්කගේ දුව', romanized: 'Bappage Akkage Duwa · Ape Punchi Badapu', artist: 'Sachintha Pulasthi & Civil Voice', categories: ['Acoustic'], key: 'D', beat: '4/4', color: 'green', sections: [
    part('Chorus', bappage),
    part('Intro', ['| [Dsus4] | [D] | [Dsus4] | [D] |', '[A7]අපේ පුංචි බැඳපු [G]බාප්පාගේ [A]අක්කගේ දුව', '| [Dsus4] | [D] | [Dsus4] | [D] |', '| [A7] | - | [G] | [A] |', '| [Dsus4] | [D] | [Dsus4] | [D] |']),
    repeat(bappage),
    part('Verse 1', [
      'මට [Bm]විසි හයයි, ඇයට [F#m]විසි තුනයි', 'අපේ [G]එන්න එන්න [A]තරුණ කාලේ [D]ගෙවිලා යයි',
      'මගේ හඳහන [Bm]කුජ හතයි, යෝජනා [F#m]කෝටියයි', 'ඒත් [G]අම්මා මාව [A]බන්දවන්නේ [D]ගැළපාලයි… [Dsus4]',
      '[Bm]මට හොරා මගේ සිත නුඹ ගැන [G]විපරමයි', 'මට [A]මගේ නොවන [G]ආදරයක් [D]නැති හැඩයි… [Dsus4]',
    ]), repeat(bappage), part('Harmonica interlude', ['| [A7] | - | [G] | [A] |', '| [Dsus4] | [D] | [Dsus4] | [D] |']),
    part('Verse 2', [
      'නුඹ [Bm]ලස්සනයි, කට හරි [F#m]සැරයි', '[G]නපුරුකමත් [A]ඒ හා [D]සමානමයි',
      'නුඹේ [Bm]බොරුව අතරේ මට සිටි තරුණිය [F#m]හොඳයි', '[G]ලස්සන නොවේ [A]මම බලන්නේ [D]ගති ගුණයි [Dsus4]',
      '[Bm]නුඹව බැන්දොතින් කුස්සියේ වැඩ [G]මටයි', '[A]මෙන්න වඳින්න [G]කෙල්ල මට [D]හොඳයි [Dsus4]',
    ]), repeat(bappage),
  ] },
];
