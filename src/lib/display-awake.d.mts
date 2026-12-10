export type DisplayAwakeState = 'idle' | 'pending' | 'active' | 'unavailable';

export function watchDisplayAwake(options: {
  request?: () => Promise<WakeLockSentinel>;
  isVisible: () => boolean;
  subscribe: (sync: () => void) => () => void;
  onState: (state: DisplayAwakeState) => void;
}): () => void;
