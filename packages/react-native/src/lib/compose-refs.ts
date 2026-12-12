import { type Ref, type RefCallback } from 'react';

/**
 * Merges refs into one callback ref, like `composeRefs` in @pickle-ui/react.
 * It runs their cleanups itself when the node detaches: react-native-web's
 * `TextInput` ignores the cleanup a ref returns.
 */
export function composeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  let cleanups: (() => void)[] = [];

  return (node) => {
    for (const cleanup of cleanups) cleanup();
    cleanups = node ? refs.map((ref) => setRef(ref, node)) : [];
  };
}

function setRef<T>(ref: Ref<T> | undefined, node: T) {
  if (typeof ref === 'function') {
    const cleanup = ref(node);
    return typeof cleanup === 'function' ? cleanup : () => void ref(null);
  }

  if (ref) ref.current = node;
  return () => {
    if (ref) ref.current = null;
  };
}
