import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Guards "Stories" in AGENTS.md: usage stories first, `All` last, and only
// `All` draws with the `Story` helper.

const components = join(dirname(fileURLToPath(import.meta.url)), 'components');

const stories = readdirSync(components, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.stories.tsx'))
  .map((file) => {
    const source = readFileSync(join(components, file), 'utf8');
    const names = [...source.matchAll(/^export const (\w+)/gm)].map(([, name]) => name);

    return { file, names, source };
  });

describe('stories', () => {
  it('start with `Default` and other usage stories', () => {
    const broken = stories
      // An `examples` file names its stories after what they build.
      .filter(({ source }) => !source.includes("/examples'"))
      .filter(({ names }) => names[0] !== 'Default')
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('end with `All`, when they have one', () => {
    const broken = stories
      .filter(({ names }) => names.includes('All') && names[names.length - 1] !== 'All')
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('draw with `Story.*` in `All` only', () => {
    const broken = stories
      .filter(({ names, source }) => {
        // From the first story to `All`: the cells above them may draw with `Story.*`.
        const [usage] = source
          .slice(source.search(/^export const /m))
          .split(/^export const All\b/m);

        return usage.includes('<Story.') || (!names.includes('All') && source.includes('/Story'));
      })
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });
});
