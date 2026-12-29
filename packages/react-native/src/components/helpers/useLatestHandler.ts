import { useCallback, useLayoutEffect, useRef } from 'react';

/**
 * A handler that keeps its identity and calls the latest one it was given. `@rn-primitives` listens
 * to Android's back button with the `onOpenChange` of the render that opened the overlay.
 */
export function useLatestHandler<Args extends unknown[]>(handler?: (...args: Args) => void) {
  const latest = useRef(handler);

  useLayoutEffect(() => {
    latest.current = handler;
  });

  return useCallback((...args: Args) => latest.current?.(...args), []);
}
