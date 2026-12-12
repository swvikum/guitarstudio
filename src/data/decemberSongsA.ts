import type { Song } from './songs';

const part = (name: string, lines: string[]): Song['sections'][number] => ({ name, lines });
const repeat = (lines: string[]) => part('Chorus · repeat', lines);

const kimada = [
  '[A]කිමද සුමිහිරියේ මේ අරුමේ', 'මහද පිබිදෙන්නේ, [E]ඔබගේ දෑසේ',
  'නැගෙන කැලුමේ, රහස [E7]නැත [A]දන්නේ…', '[A]සෙවණැල්ල වගේ ඔබ එන විලාසේ',
  'මට දැනෙයි නිතර [E]රහසේ', 'මුදු තොල් පොපියා කිසි වක් නොකියා',
  'ඇයි, යන්නේ පණ [A]විගසේ', 'හැම [A]උදෑම [D]තනියෙම [A]මෙසේ',
  'හැම [A]උදෑම [D]තනියෙම [A]මෙසේ', 'ප්‍රිය [A]ළඳේ ඔබව [A7]හමුවේ [D] [B]',
  '[E]කල්පනාව පෙම්බර', 'සිනාව පින්බර මගෙ [E7]හිතට [A]සුවදේ…',
];
const mee = [
  '[A]මී අඹ වනයේ [D]ගී හඬ පතුරා [Bm]කාවද [A]අමතන්නේ',
  '[E]ලස්සන මුහුණට [E7]ඇස්වහ දෙන්නද ඔය හැටි [A]හිනැහෙන්නේ',
  '[A]මිහිබට දේවඟන [D]ඇවිදින තාලෙට [Bm]කොහොමද [A]ඇවිදින්නේ',
  '[E]ලා නිල් පාටට දිලිසෙන [E7]හින්දද ඇස් දෙක [A]නළවන්නේ',
];
const meeIntro = ['| [A] | [Bm] | [E] | [A] |', '| [A] | - | [Bm] | - |', '| [E] | - | [A] | [Bm] |', '| [A] | - |'];
const sigiri = [
  '[A]සීගිරි සුකුමාලියේ, හෙළ රජ [E]සමයේ', 'මතකද අප පාවුණා, පෙම් අම [A]නදියේ',
  'ලස්සන ඔබ රූපයේ, [A7]නෙත සිත [D]බැඳුණේ', '[Bm]නාමය ශ්‍රී [A]ලංකාවේ [E]රැව් දෙන්නේ',
  'ඔබගෙනි [A]සොඳුරේ',
];
const sigiriInterlude = ['| [A] | - | - | - |', '| - | [D] | - | - |', '| [A] | - | [E] | - |', '| [A] | - | [D] | [E] |', '| [A] |'];
const lo = [
  '[G]ලෝ අඩ නින්දේ, මේ රෑ යාමේ', 'සඳ රැස් වතුරේ [D]කිමිදෙන්නේ',
  '[C]රන් තරු බැබළේ [D]නිල් ආකාසේ', 'ලස්සන මල් [G]වාගේ',
];

export const decemberSongsA: Song[] = [
  { id: 'kimada-sumihiriye', title: 'කිමද සුමිහිරියේ මේ අරුමේ', romanized: 'Kimada Sumihiriye Me Arume', artist: 'C.T. Fernando', categories: ['Acoustic'], key: 'A', beat: '4/4', color: 'green', sections: [
    part('Chorus', kimada),
    part('Intro', ['| [A] | - | - | - |', '| - | - | - | - |', '| [D] | - | - | - |', '| [E] | - | - | - |']),
    repeat(kimada),
    part('Interlude', ['| [A] | - | - | - |', '| [D] | - | - | - |', '| [E] | - | - | - |']),
    part('Verse', [
      'කෙහෙ [A]රැල්ල වැටී නළලට සිරසේ', 'සිසි වැඩේ බොළඳ [E]මුහුණේ',
      'වනමල් පිපිලා බරවී නැවිලා', 'ළං වෙන්නට [E7]එයි [A]මැණිකේ',
      'දුටු [A]වහාම [D]හදවත [A]ඔබේ', 'දුටු [A]වහාම [D]හදවත [A]ඔබේ',
      'දුක [A]නැහී [A7]සතුට [D]ඇතිවේ [B]', 'ඔබ [E]ගියේ බලන් හින්දා',
      'අගේ කරන්නද කියන්න [E7]සුරත[A]ලියේ',
    ]), repeat(kimada),
  ] },
  { id: 'mee-amba-wanaye', title: 'මී අඹ වනයේ', romanized: 'Mee Amba Wanaye', artist: 'C.T. Fernando', categories: ['Acoustic'], key: 'A', beat: '3/4', color: 'yellow', sections: [
    part('Chorus', mee), part('Intro', meeIntro), repeat(mee),
    part('Verse 1', [
      '[A]සිහිනෙන් සිහිනෙට ඔබ එනවා', 'මොනවද හෙමිහිට මුමුණ[E]නවා',
      'හදවත රිදුමද නවතනවා', 'මොහොතින් යළි [E7]නොපෙනී [A]යනවා',
    ]), repeat(mee), part('Interlude', meeIntro),
    part('Verse 2', [
      '[A]බඳවට සුදු ඔසරිය පලඳා', 'මල් පොකුරක් ඔබ අත [E]තබාලා',
      'ළඟදීම මනමාලිය කරලා', 'ගෙනයන්නෙමි ඔබ [E7]මගෙයි [F]කියලා',
    ]), repeat(mee),
  ] },
  { id: 'sigiri-sukumaliye', title: 'සීගිරි සුකුමාලියේ', romanized: 'Sigiri Sukumaliye', artist: 'C.T. Fernando', categories: ['Acoustic'], key: 'A', beat: '4/4', color: 'lavender', sections: [
    part('Chorus', sigiri),
    part('Intro', ['| [A] | [D] | - | [A] |', '| - | - | [D] | - |', '| [A] | - | [D] | - |', '| [A] | - | [E] | - |', '| [A] |']),
    repeat(sigiri),
    part('Verse 1', [
      '[A]අතකින් මල් දරාලා, හසරැලි [E]පාලා', 'සුසිනිඳු සළු ඔතාලා, [E7]විලවුන් [A]ගාලා',
      'ගෝමර පෙති විදාලා [A7]දිස්නය [D]දීලා', '[Bm]ආදරයෙන් [E]උන් කාලය මේ දෑතේ', 'සිතුවම් [A]වීලා',
    ]), repeat(sigiri), part('Interlude', sigiriInterlude),
    part('Verse 2', [
      '[A]ඔබ රුව නැත මැකීලා කල්ගත [E]වීලා', 'මුළු දෙනෙතින් බලලා, [E7]සිත [A]සැනසීලා',
      'ජනකවියක් ගොතලා, [A7]කවි පද [D]මාලා', '[Bm]කී විලසින් [E]මම ගයමි රන්වන් ගී', 'වත [A]සපුරාලා',
    ]), repeat(sigiri),
  ] },
  { id: 'lo-ada-ninde', title: 'ලෝ අඩ නින්දේ', romanized: 'Lo Ada Ninde Me Rae Yame', artist: 'C.T. Fernando', categories: ['Slow'], key: 'G', beat: '4/4', color: 'blue', sections: [
    part('Chorus', lo),
    part('Verse 1', [
      '[G]කිරල ගසේ ගෙඩි දිය මත වැටිලා', 'පහළට බැස යයි දිය [D]ඇල්ලේ',
      '[C]නාමල් පිපිලා [D]නැළවෙයි සුළඟේ', 'සුවඳ හමා [G]දසතේ',
      'සෝබන මේ [C]නදියේ, සෝබන මේ [D]නදියේ', 'සඳ රැස් [G]පැතිරෙන්නේ',
    ]), repeat(lo),
    part('Verse 2', [
      '[G]ඇල් කෙතකින් එන [C]දැරියකගේ [G]හඬ', '[C]දැන් දැන් මා හද [D]නළව[G]න්නේ',
      '[C]මහ රෑ හින්දයි [G]ඇයගේ [D]ගී හඬ', 'දසතම [G]පැතිරෙන්නේ',
      'කවුරුද ඇල් [C]හේනේ, කවුරුද ඇල් [D]හේනේ', 'ගී හඬ [G]පතුරන්නේ',
    ]), repeat(lo),
  ] },
];
