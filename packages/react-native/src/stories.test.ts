import * as ts from '@typescript/typescript6';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// The stories match the web's in names, texts and the order of their matrices, apart from the
// exceptions below. The web's `stories.test.ts` checks the rest of "Stories" in AGENTS.md for both
// packages.

const web = join(__dirname, '../../react/src');

/** The examples one platform has and the other doesn't, and why. */
const EXCEPTIONS: Record<string, Record<string, string>> = {
  Badge: { AsLink: 'Native has no `render`.' },
  BottomSheet: {
    Review: 'Expo UI portals its web sheet to `body`, so no frame can draw one open.',
  },
  Button: { AsLink: 'Native has no `render`.' },
  Card: {
    AsLink: 'Native has no `render`.',
    Review: 'Native has no hover, all the web one draws.',
  },
  Form: {
    Fieldsets: 'Native has no `Form.Fieldset`.',
    SlowSubmit: 'Native guards the return key, which a loading button blocks on the web.',
  },
  Grid: { EqualHeight: 'Native has no CSS grid, so equal heights take `flex-1` on each item.' },
  Text: { Nested: "A nested `Text` inherits its parent's style on native only." },
};

const NO_FOCUS_RING = 'A native control draws no focus ring.';
const NO_HOVER = 'Native has no hover.';
const PRESSED = 'The web draws a press as a scale only, and its highlight as `Hover`.';
const RIGHT_TO_LEFT = 'A native app flips as a whole, through `I18nManager`.';

/** The texts one platform shows and the other doesn't, in the stories both have, and why. */
const TEXT_EXCEPTIONS: Record<string, Record<string, string>> = {
  Autocomplete: { Hover: NO_HOVER },
  Badge: {
    'As a link': 'Native has no `render`.',
    Hover: NO_HOVER,
    'On a link or a button only': NO_HOVER,
    Variants: 'The native section has one matrix, so no title.',
  },
  Button: {
    Focus: NO_FOCUS_RING,
    Hover: NO_HOVER,
    'On touch screens, an ::after pseudo-element grows every button to at least 44px, centered on it, without changing its visual size. Drawn here on any pointer.':
      '`hitSlop` draws nothing.',
    'Subscribe to the weekly report': 'The web button never cuts its label.',
    'Touch hit area': '`hitSlop` draws nothing.',
  },
  Checkbox: { Focus: NO_FOCUS_RING },
  CheckboxCards: {
    Focus: NO_FOCUS_RING,
    Hover: NO_HOVER,
    Mixed: 'A native card has no `indeterminate`.',
    Pressed: PRESSED,
    'Right to left': RIGHT_TO_LEFT,
  },
  Form: {
    'Checkbox group': 'Native has no `CheckboxGroup`.',
    Designer: 'Native has no `Select`.',
    'Email me about new features and releases': 'Native has no `Switch`.',
    Engineer: 'Native has no `Select`.',
    'Form.CheckboxGroup': 'Native has no `CheckboxGroup`.',
    Manager: 'Native has no `Select`.',
    Posts: 'Native has no `CheckboxGroup`.',
    Profile: 'Native has no `CheckboxGroup`.',
    Role: 'Native has no `Select`.',
    Sections: 'Native has no `CheckboxGroup`.',
    'Select a role': 'Native has no `Select`.',
  },
  Grid: {
    'Fills the cell, as without the prop': 'Native has no CSS grid to stretch an item.',
    'Top: an item fills its cell with flex-1': 'Native has no CSS grid to stretch an item.',
  },
  Input: { Hover: NO_HOVER },
  InputGroup: { Hover: NO_HOVER },
  Menu: {
    Highlighted: 'Native highlights the item under the finger only: `Pressed`.',
    Left: 'A native menu opens above or below its trigger.',
    'Left of the trigger': 'A native menu opens above or below its trigger.',
    Pressed: 'The web highlights the item under the pointer: `Highlighted`.',
    Right: 'A native menu opens above or below its trigger.',
    'Right of the trigger': 'A native menu opens above or below its trigger.',
    'Right to left, with a submenu open': RIGHT_TO_LEFT,
  },
  Popover: {
    '.0 fixes a bug.': 'A native popover measures the window, not a frame.',
    Changelog: 'A native popover measures the window, not a frame.',
    Left: 'A native popover opens above or below its trigger.',
    Right: 'A native popover opens above or below its trigger.',
    'Taller than the room it has': 'A native popover measures the window, not a frame.',
    'The content scrolls inside the popover.': 'A native popover measures the window, not a frame.',
    'Version 1.': 'A native popover measures the window, not a frame.',
  },
  RadioCards: {
    Focus: NO_FOCUS_RING,
    Hover: NO_HOVER,
    Pressed: PRESSED,
    'Right to left': RIGHT_TO_LEFT,
  },
  RadioGroup: { Focus: NO_FOCUS_RING },
  Recipes: {
    'Invitation sent': 'Native has no `Toast`.',
    'Project deleted': 'Native has no `Toast`.',
  },
  Tabs: { Focus: NO_FOCUS_RING, Hover: NO_HOVER },
  Textarea: { Hover: NO_HOVER },
};

/** Props and fields that hold text a story shows, or that a screen reader says. */
const TEXT_NAMES = new Set([
  'accessibilityLabel',
  'aria-label',
  'children',
  'description',
  'label',
  'legend',
  'placeholder',
  'title',
]);

/** Under this name, the texts of everything above the stories, which `Review` draws. */
const REVIEW = 'Review';

const stories = readdirSync(__dirname, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith('.stories.tsx'))
  .map((file) => {
    const source = readFileSync(join(__dirname, file), 'utf8');

    return {
      component: basename(file, '.stories.tsx'),
      file,
      names: storyNames(source),
      source,
      title: storyTitle(source),
    };
  });

function collect(node: ts.Node, texts: Set<string>) {
  if (ts.isTypeNode(node)) return;

  if (ts.isJsxAttribute(node) || ts.isPropertyAssignment(node)) {
    const name = node.name.getText();

    if (/classname$/i.test(name)) return;

    const value = node.initializer;

    if (value && ts.isStringLiteralLike(value) && TEXT_NAMES.has(name)) texts.add(value.text);
  }

  if (ts.isJsxText(node)) {
    const text = node.text.replace(/\s+/g, ' ').trim();

    if (text) texts.add(text);
  }

  // Prose: a sentence or a capitalized word, and no class list, whose variants hold a colon.
  if (ts.isStringLiteralLike(node) && /^[A-Z]|\s/.test(node.text) && !/\w:\S/.test(node.text)) {
    texts.add(node.text);
  }

  ts.forEachChild(node, (child) => collect(child, texts));
}

function labels(node: ts.Node): string[] {
  if (
    ts.isPropertyAssignment(node) &&
    node.name.getText() === 'label' &&
    ts.isStringLiteralLike(node.initializer)
  ) {
    return [node.initializer.text];
  }

  const found: string[] = [];

  ts.forEachChild(node, (child) => {
    found.push(...labels(child));
  });

  return found;
}

/**
 * Reads what a story file shows: the texts of each story, and the labels of each matrix's rows or
 * columns, in order.
 */
function readStory(source: string) {
  const file = ts.createSourceFile('story.tsx', source, ts.ScriptTarget.Latest, true);
  const axes: string[][] = [];
  const texts: Record<string, Set<string>> = {};

  for (const statement of file.statements) {
    if (ts.isImportDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) continue;

    const declaration = ts.isVariableStatement(statement)
      ? statement.declarationList.declarations[0]
      : undefined;
    const name = declaration?.name.getText() ?? '';

    if (name === 'meta') continue;

    const isStory = statement.getText().startsWith('export const');

    collect(statement, (texts[isStory ? name : REVIEW] ??= new Set()));

    if (/_(COLUMNS|ROWS)$/.test(name) && declaration?.initializer) {
      axes.push(labels(declaration.initializer));
    }
  }

  return { axes, texts };
}

function sharedAxes(source: string, exceptions: Record<string, string>) {
  return readStory(source)
    .axes.map((axis) => axis.filter((label) => !(label in exceptions)).join(', '))
    .filter(Boolean)
    .sort()
    .join('\n');
}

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
      const webSource = readFileSync(join(web, file), 'utf8');
      const webNames = storyNames(webSource);
      const unmatched = [
        ...names.filter((name) => !webNames.includes(name)),
        ...webNames.filter((name) => !names.includes(name)),
      ].sort();

      if (title !== storyTitle(webSource)) titles.push(file);
      if (unmatched.length > 0) differences[component] = unmatched;
    }

    const listed = Object.fromEntries(
      Object.entries(EXCEPTIONS).map(([component, reasons]) => [component, Object.keys(reasons)]),
    );

    expect(titles).toEqual([]);
    expect(differences).toEqual(listed);
  });

  it("show the web's texts, apart from the listed exceptions", () => {
    const differences: Record<string, string[]> = {};

    for (const { component, file, source } of stories) {
      const native = readStory(source).texts;
      const webTexts = readStory(readFileSync(join(web, file), 'utf8')).texts;
      const unmatched = Object.keys(native)
        .filter((name) => name in webTexts && !(name in (EXCEPTIONS[component] ?? {})))
        .flatMap((name) => [
          ...[...native[name]].filter((text) => !webTexts[name].has(text)),
          ...[...webTexts[name]].filter((text) => !native[name].has(text)),
        ])
        // The right-to-left cases, which their caption lists.
        .filter((text) => !/[\u0600-\u06FF]/.test(text));

      if (unmatched.length > 0) differences[component] = [...new Set(unmatched)].sort();
    }

    const listed = Object.fromEntries(
      Object.entries(TEXT_EXCEPTIONS).map(([component, reasons]) => [
        component,
        Object.keys(reasons).sort(),
      ]),
    );

    expect(differences).toEqual(listed);
  });

  it("order the rows and columns of a matrix like the web's", () => {
    const broken = stories
      .filter(({ component }) => !EXCEPTIONS[component]?.Review)
      .filter(({ component, file, source }) => {
        const shared = (text: string) => sharedAxes(text, TEXT_EXCEPTIONS[component] ?? {});

        return shared(source) !== shared(readFileSync(join(web, file), 'utf8'));
      })
      .map(({ file }) => file);

    expect(broken).toEqual([]);
  });
});
