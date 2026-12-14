import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Guards "Stories" in AGENTS.md: at most three usage stories, first, without the
// `Story` helper; then `All`, made of matrices, `Anatomy` and `Edge cases`.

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

  it('have three usage stories at most', () => {
    const broken = stories
      .filter(({ source }) => !source.includes("/examples'"))
      .filter(({ names }) => names.filter((name) => name !== 'All').length > 3)
      .map(({ file, names }) => `${file}: ${names.length - Number(names.includes('All'))}`);

    expect(broken).toEqual([]);
  });

  it('build `All` from matrices, then `Anatomy`, then `Edge cases`', () => {
    const broken = stories.flatMap(({ file, names, source }) => {
      if (!names.includes('All')) {
        return [];
      }

      const all = source.slice(source.search(/^export const All\b/m));
      const sections = [
        ...all.matchAll(/<Story\.Section[^>]*title="([^"]+)"[^>]*>([\s\S]*?)<\/Story\.Section>/g),
      ].map(([, title, body]) => (body.includes('<Story.Matrix') ? 'matrix' : title));
      const order = sections.map((kind) => ['matrix', 'Anatomy', 'Edge cases'].indexOf(kind));
      const sorted = order.every((rank, index) => rank >= (order[index - 1] ?? 0));
      const valid =
        sections.includes('matrix') &&
        !order.includes(-1) &&
        sorted &&
        order.filter((rank) => rank > 0).length === new Set(order.filter((rank) => rank > 0)).size;

      return valid ? [] : [`${file}: ${sections.join(', ') || 'no section'}`];
    });

    expect(broken).toEqual([]);
  });
});
