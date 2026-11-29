import test from 'node:test';
import assert from 'node:assert/strict';
import { transposeChord, parseLine } from '../src/lib/music.mjs';
test('transposes roots while preserving chord qualities and slash bass', () => {
  assert.equal(transposeChord('Cmaj7/E', 2), 'Dmaj7/F#');
  assert.equal(transposeChord('F#m7b5', -2), 'Em7b5');
  assert.equal(transposeChord('Bbadd9/F', 2), 'Cadd9/G');
  assert.equal(transposeChord('Dsus4', -2), 'Csus4');
  assert.equal(transposeChord('G7', 3, true), 'Bb7');
  assert.equal(transposeChord('N.C.', 3), 'N.C.');
});
test('wraps octaves and preserves original spelling at zero offset', () => {
  assert.equal(transposeChord('C', -1), 'B');
  assert.equal(transposeChord('B', 1), 'C');
  assert.equal(transposeChord('Bb', 0), 'Bb');
  for (let offset = -11; offset <= 11; offset++) {
    const shifted = transposeChord('Cmaj7/G', offset);
    assert.equal(transposeChord(shifted, -offset), 'Cmaj7/G');
  }
});
test('keeps Sinhala text paired with its chord and preserves spaces', () => {
  assert.deepEqual(parseLine('[G]මුහුදු හුළඟ [D]හෙමින් ඇවිත්'), [{ chord: 'G', text: 'මුහුදු හුළඟ ' }, { chord: 'D', text: 'හෙමින් ඇවිත්' }]);
  assert.deepEqual(parseLine('Hello [Am]world'), [{ chord: '', text: 'Hello ' }, { chord: 'Am', text: 'world' }]);
  assert.deepEqual(parseLine('[C][G]'), [{ chord: 'C', text: '' }, { chord: 'G', text: '' }]);
  assert.deepEqual(parseLine('A lyric without chords'), [{ chord: '', text: 'A lyric without chords' }]);
});
