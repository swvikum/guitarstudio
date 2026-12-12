import test from 'node:test';
import assert from 'node:assert/strict';
import { filterSongs } from '../src/lib/song-filter.mjs';

const song = (id, title, categories) => ({ id, title, romanized: title, artist: 'Example artist', categories });
const songs = [
  song('carol', 'Example carol', ['Christmas Carols', 'English', 'Hymns']),
  song('english', 'Example ballad', ['English']),
  song('medley', 'Example medley', ['Nonstop', 'Baila']),
];
const ids = (category, query = '', savedIds) => filterSongs(songs, { category, query, savedIds }).map(song => song.id);

test('songs appear under every assigned category without duplicate library rows', () => {
  assert.deepEqual(ids('English'), ['carol', 'english']);
  assert.deepEqual(ids('Christmas Carols'), ['carol']);
  assert.deepEqual(ids('Hymns'), ['carol']);
  assert.deepEqual(ids('Nonstop'), ['medley']);
  assert.deepEqual(ids('Baila'), ['medley']);
  assert.deepEqual(ids('All songs'), ['carol', 'english', 'medley']);
});

test('category, search and saved filters compose', () => {
  assert.deepEqual(ids('English', '  CAROL  ', ['carol', 'medley']), ['carol']);
  assert.deepEqual(ids('Christmas Carols', 'carol', ['english']), []);
  assert.deepEqual(ids('All songs', '', []), []);
});
