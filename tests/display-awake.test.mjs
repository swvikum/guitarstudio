import test from 'node:test';
import assert from 'node:assert/strict';
import { watchDisplayAwake } from '../src/lib/display-awake.mjs';

class Sentinel extends EventTarget {
  released = false;
  async release() {
    this.released = true;
    this.dispatchEvent(new Event('release'));
  }
}
const flush = () => new Promise(resolve => setImmediate(resolve));

test('keeps a visible player awake, releases when hidden and reacquires on return', async () => {
  let visible = true;
  let sync;
  const locks = [];
  const states = [];
  const stop = watchDisplayAwake({
    request: async () => { const lock = new Sentinel(); locks.push(lock); return lock; },
    isVisible: () => visible,
    subscribe(fn) { sync = fn; return () => { sync = undefined; }; },
    onState: state => states.push(state),
  });
  await flush();
  assert.deepEqual(states, ['pending', 'active']);
  await sync();
  assert.equal(locks.length, 1);
  visible = false;
  await sync();
  assert.equal(locks[0].released, true);
  assert.equal(states.at(-1), 'idle');
  visible = true;
  await sync();
  assert.equal(locks.length, 2);
  assert.equal(states.at(-1), 'active');
  stop();
  assert.equal(sync, undefined);
  assert.equal(locks[1].released, true);
});

test('releases a request that finishes after the player has closed', async () => {
  const lock = new Sentinel();
  let finish;
  const states = [];
  const stop = watchDisplayAwake({
    request: () => new Promise(resolve => { finish = resolve; }),
    isVisible: () => true,
    subscribe: () => () => {},
    onState: state => states.push(state),
  });
  stop();
  finish(lock);
  await flush();
  assert.equal(lock.released, true);
  assert.deepEqual(states, ['pending']);
});

test('reports unsupported, rejected, and system-released locks without pretending the display is awake', async () => {
  const opts = { isVisible: () => true, subscribe: () => () => {} };
  const states = [];
  const onState = state => states.push(state);
  watchDisplayAwake({ ...opts, onState })();
  assert.equal(states.at(-1), 'unavailable');
  const stopRejected = watchDisplayAwake({ ...opts, onState, request: async () => { throw Error('denied'); } });
  await flush();
  assert.equal(states.at(-1), 'unavailable');
  stopRejected();
  const lock = new Sentinel();
  const stopActive = watchDisplayAwake({ ...opts, onState, request: async () => lock });
  await flush();
  assert.equal(states.at(-1), 'active');
  await lock.release();
  assert.equal(states.at(-1), 'unavailable');
  stopActive();
});
