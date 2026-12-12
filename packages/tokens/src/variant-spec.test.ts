import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { typeScale, variantSpec } from './variant-spec';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const typographyCss = readFileSync(join(root, 'typography.css'), 'utf8');

describe('type scale', () => {
  it('names every size typography.css declares, and no other', () => {
    const declared = [...typographyCss.matchAll(/^\s*--text-([\w-]+):/gm)]
      .map(([, name]) => name)
      .filter((name) => !name.includes('--'));

    expect([...typeScale].sort()).toEqual(declared.sort());
  });

  it('gives every size a line height', () => {
    for (const name of typeScale) {
      expect(typographyCss).toContain(`--text-${name}--line-height:`);
    }
  });
});

describe('variant spec', () => {
  /** Each component's props, with the names each takes. */
  const components = Object.entries(variantSpec).map(([component, { defaults, ...props }]) => ({
    component,
    defaults: Object.entries(defaults),
    props: props as Record<string, readonly string[]>,
  }));

  it.each(components)('defaults $component to names it lists', ({ defaults, props }) => {
    for (const [prop, name] of defaults) {
      expect(props[prop]).toContain(name);
    }
  });

  it.each(components)('lists each name of $component once', ({ props }) => {
    for (const names of Object.values(props)) {
      expect(new Set(names).size).toBe(names.length);
    }
  });
});
