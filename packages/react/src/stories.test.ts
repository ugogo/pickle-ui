import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Guards "Stories" in AGENTS.md, in both packages: at most four examples, `Default` first,
// without the `Story` helper; then `Review`, left out of the docs page, with its sections in order.

const GROUPS = ['Actions', 'Content', 'Feedback', 'Forms', 'Layout', 'Overlays'];
const SECTIONS = ['Variants and states', 'Sizes', 'Edge cases'];

const packages = join(dirname(fileURLToPath(import.meta.url)), '../..');

const stories = ['react', 'react-native'].flatMap((name) => {
  const components = join(packages, name, 'src/components');

  return readdirSync(components, { recursive: true })
    .map(String)
    .filter((file) => file.endsWith('.stories.tsx'))
    .map((file) => {
      const source = readFileSync(join(components, file), 'utf8');

      return {
        component: componentName(file),
        file: `${name}/${file}`,
        names: storyNames(source),
        source,
        title: storyTitle(source),
      };
    });
});

/** `radio-cards.stories.tsx` holds the stories of `RadioCards`. */
function componentName(file: string) {
  return basename(file, '.stories.tsx').replace(/(^|-)(\w)/g, (_, _dash, letter: string) =>
    letter.toUpperCase(),
  );
}

/** Counts the items of each `<THING>_COLUMNS` and `<THING>_ROWS` array by their `key`. */
function matrixAxes(source: string) {
  return [...source.matchAll(/^const (\w+_(COLUMNS|ROWS))\b[^=]*=\s*(\[[^]*?\];)?/gm)].map(
    ([, name, axis, items]) => ({
      axis,
      // Not a number when the constant is not a literal array.
      count: items ? items.split(/\bkey: /).length - 1 : Number.NaN,
      name,
    }),
  );
}

function storyNames(source: string) {
  return [...source.matchAll(/^export const (\w+)/gm)].map(([, name]) => name);
}

function storyTitle(source: string) {
  return source.match(/^ {2}title: '([^']+)'/m)?.[1];
}

describe('stories', () => {
  it('sit in a sidebar group, under the name of their component', () => {
    const broken = stories
      .filter(({ component, title }) => !GROUPS.some((group) => title === `${group}/${component}`))
      .map(({ file, title }) => `${file}: ${title}`);

    expect(broken).toEqual([]);
  });

  it('start with `Default`, and end with `Review` when they have one', () => {
    const broken = stories
      .filter(({ names }) => names[0] !== 'Default' || names.slice(0, -1).includes('Review'))
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('have four examples at most', () => {
    const broken = stories
      .filter(({ names }) => names.filter((name) => name !== 'Review').length > 4)
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('draw with `Story.*` in `Review` only', () => {
    const broken = stories
      .filter(({ names, source }) => {
        // From the first story to `Review`: the cells above them may draw with `Story.*`.
        const [examples] = source
          .slice(source.search(/^export const /m))
          .split(/^export const Review\b/m);

        return (
          examples.includes('<Story.') || (!names.includes('Review') && source.includes("/story'"))
        );
      })
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });

  it('keep `Review` out of the docs page, with its sections in order', () => {
    const broken = stories.flatMap(({ file, names, source }) => {
      if (!names.includes('Review')) {
        return [];
      }

      const review = source.slice(source.search(/^export const Review\b/m));
      const sections = [...review.matchAll(/<Story\.Section[^>]*title="([^"]+)"/g)].map(
        ([, title]) => title,
      );
      const isValid =
        review.includes("tags: ['!autodocs']") &&
        review.includes('<Story.Matrix') &&
        // Each title once, in the order of `SECTIONS`.
        sections.join() === SECTIONS.filter((title) => sections.includes(title)).join();

      return isValid ? [] : [`${file}: ${sections.join(', ') || 'no section'}`];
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
