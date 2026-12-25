import * as React from 'react';

type PossibleRef<T> = React.Ref<T> | undefined;

// Radix UI's compose-refs (MIT): callback refs and ref objects merged into one
// callback ref, with React 19 ref cleanups.

function composeRefs<T>(...refs: PossibleRef<T>[]): React.RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => setRef(ref, node));

    return () => {
      refs.forEach((ref, i) => {
        const cleanup = cleanups[i];

        if (typeof cleanup === 'function') {
          cleanup();
        } else {
          setRef(ref, null);
        }
      });
    };
  };
}

function setRef<T>(ref: PossibleRef<T>, value: T) {
  if (typeof ref === 'function') {
    return ref(value);
  }

  if (ref !== null && ref !== undefined) {
    ref.current = value;
  }
}

export { composeRefs };
