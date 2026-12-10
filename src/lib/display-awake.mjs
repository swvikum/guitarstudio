// A single browser screen lock, scoped to a visible song player.
export function watchDisplayAwake({ request, isVisible, subscribe, onState }) {
  let stopped = false;
  let pending = false;
  let lock;
  const report = (state) => { if (!stopped) onState(state); };
  const release = () => {
    const previous = lock;
    lock = undefined;
    if (previous) void previous.release().catch(() => {});
  };
  async function sync() {
    if (stopped) return;
    if (!isVisible()) {
      release();
      report('idle');
      return;
    }
    if (!request) {
      report('unavailable');
      return;
    }
    if (pending || lock) return;
    pending = true;
    report('pending');
    try {
      const next = await request();
      if (stopped || !isVisible()) {
        void next.release().catch(() => {});
        return;
      }
      if (next.released) {
        report('unavailable');
        return;
      }
      lock = next;
      next.addEventListener('release', () => {
        if (lock !== next) return;
        lock = undefined;
        report(isVisible() ? 'unavailable' : 'idle');
      }, { once: true });
      report('active');
    } catch {
      report(isVisible() ? 'unavailable' : 'idle');
    } finally {
      pending = false;
    }
  }
  const unsubscribe = subscribe(sync);
  void sync();
  return () => {
    stopped = true;
    unsubscribe();
    release();
  };
}
