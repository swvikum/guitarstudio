const SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const NOTES = { C: 0, 'B#': 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, Fb: 4, 'E#': 5, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11, Cb: 11 };
/** @param {string} chord @param {number} semitones @param {boolean} [preferFlats] */
export function transposeChord(chord, semitones, preferFlats = false) {
  if (semitones % 12 === 0) return chord;
  return chord.split('/').map((part) => {
    const match = part.match(/^([A-G](?:#|b)?)(.*)$/);
    if (!match) return part;
    const note = NOTES[/** @type {keyof typeof NOTES} */ (match[1])];
    if (note === undefined) return part;
    return (preferFlats ? FLATS : SHARPS)[((note + semitones) % 12 + 12) % 12] + match[2];
  }).join('/');
}
/** @param {string} line @returns {{ chord: string; text: string }[]} */
export function parseLine(line) {
  const parts = [];
  const re = /\[([^\]]+)\]([^\[]*)/g;
  const first = line.indexOf('[');
  if (first === -1) return [{ chord: '', text: line }];
  if (first > 0) parts.push({ chord: '', text: line.slice(0, first) });
  for (const match of line.matchAll(re)) parts.push({ chord: match[1], text: match[2] });
  return parts;
}
