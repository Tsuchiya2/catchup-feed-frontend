import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Whether React has hydrated the calling component.
 *
 * `false` in server-rendered HTML and during hydration, `true` right after.
 * A component first rendered on the client gets `true` from the start.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
