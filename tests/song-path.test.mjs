import test from 'node:test';
import assert from 'node:assert/strict';
import { songPath, songStaticParams } from '../src/lib/song-path.mjs';

test('song paths are stable, encoded and compatible with trailing-slash export', () => {
  assert.equal(songPath('hanga-gal-lene'), '/songs/hanga-gal-lene/');
  assert.equal(songPath('a/b'), '/songs/a%2Fb/');
});

test('static routes reject duplicate or unsafe IDs', () => {
  assert.deepEqual(songStaticParams([{ id: 'first' }, { id: 'second-song' }]), [{ id: 'first' }, { id: 'second-song' }]);
  assert.throws(() => songStaticParams([{ id: 'same' }, { id: 'same' }]), /duplicate/);
  for (const id of ['', '../x', 'Bad Id', '-bad']) assert.throws(() => songStaticParams([{ id }]), /Invalid/);
});
