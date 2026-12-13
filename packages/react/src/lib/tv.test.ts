import { describe, expect, it } from 'vitest';

import { tv } from './tv';

describe('tv', () => {
  it('merges like cn: keeps the type scale next to a color, and className wins', () => {
    const styles = tv({ slots: { title: 'text-body text-foreground px-2' } })();

    expect(styles.title({ className: 'px-4' })).toBe('text-body text-foreground px-4');
  });
});
