import type { Song } from './songs';

const part = (name: string, lines: string[]): Song['sections'][number] => ({ name, lines });
const repeat = (lines: string[]) => part('Chorus · repeat', lines);

const nil = [
  '[Am]නිල් අහසට ගිනි තියන්න [E]මට කියන්නේ [E7]ඇයි [Am]කියන්න',
  '[Am]රන් තරු කැට ගෙනත් දෙන්න [E]මට කියන්නේ [E7]ඇයි [Am]කියන්න',
  '[Am]ජීවිතේ තුන් මංසල [D]ළඟ නැවතී [Am]ආදරේට [G]අත [E]වනාවි [Am]',
];
const mata = [
  'මට [A]කි[F#m]යන්න හැම දෙ[D]ය[Bm]ක්ම', 'හි[D]තේ තියෙන [E]දුක නි[D]වෙන්[A]න',
  'හ[A]දේ ගැස්ම [F#m]දැනෙන [D]තැන[Bm]ක', '[D]මං ආ[E]සයි [D]අහන් [A]ඉන්න',
];

export const decemberSongsC: Song[] = [
  { id: 'nil-ahasata-gini-thiyanna', title: 'නිල් අහසට ගිනි තියන්න', romanized: 'Nil Ahasata Gini Thiyanna', artist: 'Dimuthu Kalinga', categories: ['Slow'], key: 'Am', color: 'blue', sections: [
    part('Chorus', nil), part('Intro', ['| [Am] | - | - | - |', '| [E] | - | - | - |', '| [Am] | - | - | [E] |', '| [E] | - | - | [Am] |', '| [Am] | - | - | - |']), repeat(nil),
    part('Verse 1', [
      '[Am]ඉර ගිය සඳ [E]හොරකම් කරන් [Am]එන්න', '[Am]ආදරයෙන් [D]කියනවා මට අහන් [Am]ඉන්න',
      '[Am]පාට [C]පාට [Dm]ලෝ[E]කෙක සුව විඳින්න ල[Am]බයි [G]ආදරේ අර[E]ගෙන බලන්න [A]',
    ]), repeat(nil), part('Interlude', ['| [Am] | - | - | - |', '| [Dm] | - | - | - |', '| [Am] | - | - | - |', '| [E] | - | [E7] | - |', '| [Am] | - | - | - |']),
    part('Verse 2', [
      '[Am]සඳට හොරා සඳ [E]පිනි දිය යට [Am]තෙමෙන්න', '[Am]අහසෙන් [D]ඈත එපිට ඉගිල [Am]යන්න',
      '[Am]හීන නො[C]දුටු දස[Dm]ක [E]සුව විඳින්න ල[Am]බයි [G]ආදරේ අර[E]ගෙන බලන්න [A]',
    ]), repeat(nil),
  ] },
  { id: 'mata-kiyanna', title: 'මට කියන්න', romanized: 'Mata Kiyanna Hemadeyakma', artist: 'Nadeeka Jayawardana', categories: ['Slow'], key: 'A', beat: '2/4', color: 'lavender', sections: [
    part('Chorus', mata),
    part('Verse 1', [
      'ඔ[A]බේ නෙතු [F#m]අගින්, රැ[D]ඳෙන කඳු[E]ල', 'මෙනෙ[A]හි කරමින් [F#m]ඇඬවෝ [D]සිති[E]න්',
      'ලො[D]වේ දහ[E]මින් මි[C#m]දිලා රැඳෙ[F#m]මින්', 'හැකි[D]වේ[E]ද සිත[D]නු රි[A]සින් [E7]',
    ]), repeat(mata),
    part('Verse 2', [
      'දුක රැඳෙ[A]යි [F#m]ද, හැමදි[D]න[E]කම', 'නෙතු අ[A]ගින් කඳු[F#m]ලෙන්, අප [D]තෙමන්[E]න',
      'රැ[D]ඳෙන්[E]න අව[C#m]සරයි සොඳු[F#m]රා', 'පුද[D]මි දො[E]තින් වස[D]න්ත[A]ය [E7]',
    ]),
    part('Ending chorus · key change', [
      'මට [B]කි[G#m]යන්න හැම දෙ[E]ය[C#m]ක්ම', 'හි[E]තේ තියෙන [F#]දුක නි[E]වෙන්[B]න',
      'හ[B]දේ ගැස්ම [G#m]දැනෙන [E]තැන[C#m]ක', '[E]මං ආ[F#]සයි [E]අහන් [B]ඉන්න',
    ]),
  ] },
];
