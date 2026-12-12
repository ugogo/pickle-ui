import { createRef } from 'react';

import { composeRefs } from './compose-refs';

describe('composeRefs', () => {
  it('gives the node to every ref, then detaches each in its own way', () => {
    const cleanup = jest.fn();
    const callbackRef = jest.fn();
    const cleanupRef = jest.fn(() => cleanup);
    const objectRef = createRef<string>();
    const ref = composeRefs<string>(callbackRef, cleanupRef, objectRef, undefined);

    ref('node');
    expect(callbackRef).toHaveBeenLastCalledWith('node');
    expect(cleanupRef).toHaveBeenLastCalledWith('node');
    expect(objectRef.current).toBe('node');
    expect(cleanup).not.toHaveBeenCalled();

    ref(null);
    expect(callbackRef).toHaveBeenLastCalledWith(null);
    expect(cleanupRef).toHaveBeenCalledTimes(1);
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(objectRef.current).toBeNull();
  });
});
