import { describe, expect, it } from 'vitest';

import { cn } from './utils';

describe('cn', () => {
  it('returns a function of the state when a className is one', () => {
    const className = cn('px-2 text-sm', ({ open }: { open: boolean }) =>
      open ? 'px-4' : undefined,
    );

    const resolve = (open: boolean) =>
      typeof className === 'function' ? className({ open }) : className;

    expect(className).toBeTypeOf('function');
    expect(resolve(true)).toBe('text-sm px-4');
    expect(resolve(false)).toBe('px-2 text-sm');
  });
});
