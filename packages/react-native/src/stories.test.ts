import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// The stories match the web's, apart from `EXCEPTIONS`. The web's `stories.test.ts` checks the
// rest of "Stories" in AGENTS.md for both packages.

const components = join(__dirname, 'components');
const webComponents = join(components, '../../../react/src/components');

/** The examples one platform has and the other doesn't, and why. */
const EXCEPTIONS: Record<string, Record<string, string>> = {
  Badge: {
    AsLink: 'Native has no `render`.',
    WithIcon: 'A web icon is a plain child, with no part to show.',
  },
  BottomSheet: {
    Review: 'Expo UI portals its web sheet to `body`, so no frame can draw one open.',
  },
  Button: { AsLink: 'Native has no `render`.' },
  Card: { AsLink: 'Native has no `render`.' },
  Form: {
    Fieldsets: 'Native has no `Form.Fieldset`.',
    SlowSubmit: 'Native guards the return key, which a loading button blocks on the web.',
  },
  Grid: { EqualHeight: 'Native has no CSS grid, so equal heights take `flex-1` on each item.' },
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
      title: storyTitle(source),
    };
  });

function storyNames(source: string) {
  return [...source.matchAll(/^export const (\w+)/gm)].map(([, name]) => name);
}

function storyTitle(source: string) {
  return source.match(/^ {2}title: '([^']+)'/m)?.[1];
}

describe('stories', () => {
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
