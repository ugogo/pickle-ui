/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// Guards "Stories" in AGENTS.md: at most three examples, `Default` first, without the `Story`
// helper; then `Review`, left out of the docs page, with its sections in order.
// The stories match the web's, apart from `EXCEPTIONS`.

const GROUPS = ['Actions', 'Content', 'Feedback', 'Forms', 'Layout', 'Overlays'];
const SECTIONS = ['Variants and states', 'Sizes', 'Edge cases'];

const components = join(__dirname, 'components');
const webComponents = join(components, '../../../react/src/components');

/** The examples one platform has and the other doesn't, and why. */
const EXCEPTIONS: Record<string, Record<string, string>> = {
  Badge: {
    AsLink: 'Native has no `render`.',
    WithIcon: "A native icon doesn't inherit the label's color.",
  },
  Button: { AsLink: 'Native has no `render`.' },
  Card: { AsLink: 'Native has no `render`.' },
  Form: {
    Fieldsets: 'Native has no `Form.Fieldset`.',
    SlowSubmit: 'The return key submits again on native while a request runs.',
  },
  Grid: { EqualHeight: 'Native has no CSS grid, so equal heights take a prop.' },
  InputGroup: {
    WithButton: 'The web shows `InputGroup.Button` in `InForm`.',
    WithTextarea: 'Native has no `InputGroup.Textarea`.',
  },
  Tabs: { Vertical: 'Native tabs scroll sideways only; a vertical list is a web sidebar.' },
  Text: { Nested: "A nested `Text` inherits its parent's style on native only." },
};

const stories = readdirSync(components, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.stories.tsx'))
  .map((file) => {
    const source = readFileSync(join(components, file), 'utf8');

    return {
      component: basename(file, '.stories.tsx'),
      file,
      names: storyNames(source),
      source,
      title: storyTitle(source),
    };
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

  it('have three examples at most', () => {
    const broken = stories
      .filter(({ names }) => names.filter((name) => name !== 'Review').length > 3)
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
          examples.includes('<Story.') || (!names.includes('Review') && source.includes('/Story'))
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
      const valid =
        review.includes("tags: ['!autodocs']") &&
        review.includes('<Story.Matrix') &&
        // Each title once, in the order of `SECTIONS`.
        sections.join() === SECTIONS.filter((title) => sections.includes(title)).join();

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

  it("match the web's titles and names, apart from the listed exceptions", () => {
    const differences: Record<string, string[]> = {};
    const titles: string[] = [];

    for (const { component, file, names, title } of stories) {
      const web = readFileSync(join(webComponents, file), 'utf8');
      const webNames = storyNames(web);
      const unmatched = [
        ...names.filter((name) => !webNames.includes(name)),
        ...webNames.filter((name) => !names.includes(name)),
      ].sort();

      if (title !== storyTitle(web)) titles.push(file);
      if (unmatched.length > 0) differences[component] = unmatched;
    }

    const listed = Object.fromEntries(
      Object.entries(EXCEPTIONS).map(([component, reasons]) => [component, Object.keys(reasons)]),
    );

    expect(titles).toEqual([]);
    expect(differences).toEqual(listed);
  });
});
