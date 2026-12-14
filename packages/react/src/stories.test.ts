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

/** Counts the items of each `<THING>_COLUMNS` and `<THING>_ROWS` array, as the source writes them. */
function matrixAxes(source: string) {
  return [...source.matchAll(/^const (\w+_(COLUMNS|ROWS))\b[^=]*=\s*/gm)].map((match) => {
    const start = match.index + match[0].length;
    let count = source[start] === '[' ? 0 : Number.NaN;
    let depth = 0;
    let filled = false;

    for (let index = start; !Number.isNaN(count) && index < source.length; index++) {
      const char = source[index];
      const closes = ']})'.includes(char);

      if (closes) depth--;
      if ((closes && depth === 0) || (char === ',' && depth === 1)) {
        if (filled) count++;
        filled = false;
      } else if (depth > 0 && char.trim() !== '') {
        filled = true;
      }
      if (closes && depth === 0) break;
      if ('[{('.includes(char)) depth++;
    }

    return { axis: match[2], count, name: match[1] };
  });
}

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

  it('pass each matrix its rows and columns as constants', () => {
    // An array written in the JSX escapes the size check below.
    const broken = stories
      .filter(({ source }) => /\b(rows|columns)=\{\[/.test(source))
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('keep each matrix within six columns and nine rows', () => {
    const broken = stories.flatMap(({ file, source }) =>
      matrixAxes(source)
        // A count that isn't a number: the constant is not a literal array.
        .filter(({ axis, count }) => !(count <= (axis === 'COLUMNS' ? 6 : 9)))
        .map(({ count, name }) => `${file}: ${name} has ${count}`),
    );

    expect(broken).toEqual([]);
  });
});
