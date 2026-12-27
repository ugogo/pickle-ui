import { render, renderHook, type RenderHookOptions, screen } from '@testing-library/react-native';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { useForm } from 'react-hook-form';
import { type StyleProp, StyleSheet, type TextStyle } from 'react-native';
import { ScopedVariables, useResolveClassNames } from 'uniwind';

import { Badge } from './components/Badge';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Dialog } from './components/Dialog';
import { Checkbox } from './components/form/Checkbox';
import { Form } from './components/form/Form';
import { Input } from './components/form/Input';
import { InputGroup } from './components/form/InputGroup';
import { RadioGroup } from './components/form/RadioGroup';
import { Textarea } from './components/form/Textarea';
import { milliseconds } from './components/helpers/motion';
import { PortalHost } from './components/PortalHost';
import { Tabs } from './components/Tabs';
import { Text } from './components/Text';

// Resolves the components' classes the way an app does: `styles.css`
// compiled by Uniwind for iOS, followed by the app's own CSS, then loaded
// into Uniwind's runtime.

type HostElement = { props: { className?: string; style?: TextStyle } };

/** The family the element renders with: its classes, then its `style`. */
async function fontFamily(element: HostElement, options?: RenderHookOptions<unknown>) {
  const { result } = await renderHook(
    () => useResolveClassNames(element.props.className ?? ''),
    options,
  );
  // Uniwind's components render `style={[classNameStyle, props.style]}`.
  const style: StyleProp<TextStyle> = [result.current, element.props.style];
  return StyleSheet.flatten(style)?.fontFamily;
}

function FormFields() {
  const form = useForm({ defaultValues: { email: '', name: '' } });

  return (
    <Form form={form} onSubmit={() => {}}>
      <Form.Field description="Field description" label="Field label" name="name">
        <Form.Input placeholder="Form input" />
      </Form.Field>
      <Form.Field error="Field error" name="email">
        <Form.Input />
      </Form.Field>
    </Form>
  );
}

const STYLES = `@import '${join(__dirname, 'styles.css')}';`;

/** Compiles `imports` and `css` as an app's `global.css` and loads them. */
function loadStyles(css: string, imports = STYLES) {
  // Inside the package, so the compiled module's `require('uniwind')` resolves.
  const cache = join(__dirname, '../node_modules/.cache');
  mkdirSync(cache, { recursive: true });
  const dir = mkdtempSync(join(cache, 'pickle-fonts-'));
  const file = join(dir, 'global.css');
  writeFileSync(file, `${imports}\n${css}`);
  try {
    const code = execFileSync(
      process.execPath,
      [join(__dirname, '../test/compile-uniwind.mjs'), file, 'ios'],
      { encoding: 'utf8' },
    );
    writeFileSync(join(dir, 'styles.js'), code);
    jest.requireActual(join(dir, 'styles.js'));
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
}

async function renderComponents() {
  await render(
    <>
      <Text>Body text</Text>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Card>
        <Card.Header>
          <Card.Title>Card title</Card.Title>
          <Card.Description>Card description</Card.Description>
        </Card.Header>
      </Card>
      <Badge>Badge label</Badge>
      <Button>Button label</Button>
      <Input placeholder="Input" />
      <Textarea placeholder="Textarea" />
      <InputGroup>
        <InputGroup.Addon>@</InputGroup.Addon>
        <InputGroup.Input placeholder="Group input" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Text>.com</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup>
      <Checkbox label="Checkbox label" />
      <RadioGroup>
        <RadioGroup.Item label="Radio label" value="a" />
      </RadioGroup>
      <Tabs defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">
            Tab label
            <Tabs.Count>7</Tabs.Count>
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>
      <FormFields />
      <Dialog open>
        <Dialog.Content>
          <Dialog.Title>Dialog title</Dialog.Title>
          <Dialog.Description>Dialog description</Dialog.Description>
        </Dialog.Content>
      </Dialog>
      <PortalHost />
    </>,
  );
}

const SANS_TEXT = [
  'Body text',
  'Heading 3',
  'Card description',
  'Badge label',
  'Button label',
  '@',
  '.com',
  'Checkbox label',
  'Radio label',
  'Tab label',
  '7',
  'Field label',
  'Field description',
  'Field error',
  'Dialog description',
];
const HEADING_TEXT = ['Heading 1', 'Heading 2', 'Card title', 'Dialog title'];
const FIELDS = ['Input', 'Textarea', 'Group input', 'Form input'];

function elements(names: string[]) {
  return names.map((name) => ({
    element: FIELDS.includes(name) ? screen.getByPlaceholderText(name) : screen.getByText(name),
    name,
  }));
}

function every(names: string[], value: unknown) {
  return Object.fromEntries(names.map((name) => [name, value]));
}

/** Finds every element first: `renderHook` replaces what `screen` queries. */
async function fontFamilies(names: string[], options?: RenderHookOptions<unknown>) {
  const families: Record<string, unknown> = {};
  for (const { element, name } of elements(names)) {
    families[name] = await fontFamily(element, options);
  }
  return families;
}

const ALL = [...SANS_TEXT, ...HEADING_TEXT, ...FIELDS];

describe('fonts', () => {
  describe('when the app sets no font', () => {
    beforeAll(() => loadStyles(''), 60_000);

    it('sets no family, so text keeps the system font', async () => {
      await renderComponents();

      expect(await fontFamilies(ALL)).toEqual(every(ALL, undefined));
    });
  });

  describe('when the app sets --font-sans', () => {
    beforeAll(() => loadStyles("@theme { --font-sans: 'Nunito'; }"), 60_000);

    it('applies it to every component, headings included', async () => {
      await renderComponents();

      expect(await fontFamilies(ALL)).toEqual(every(ALL, 'Nunito'));
    });
  });

  describe('when the app sets --font-sans and --font-heading', () => {
    beforeAll(
      () => loadStyles("@theme { --font-sans: 'Nunito'; --font-heading: 'Lora'; }"),
      60_000,
    );

    it('applies --font-heading to h1, h2 and the titles', async () => {
      await renderComponents();

      expect(await fontFamilies(ALL)).toEqual({
        ...every([...SANS_TEXT, ...FIELDS], 'Nunito'),
        ...every(HEADING_TEXT, 'Lora'),
      });
    });
  });

  describe('when the app sets --font-mono', () => {
    beforeAll(() => loadStyles("@theme { --font-mono: 'Fira Code'; }"), 60_000);

    it('applies it to the code variant', async () => {
      await render(<Text variant="code">pnpm test</Text>);

      expect(await fontFamily(screen.getByText('pnpm test'))).toBe('Fira Code');
    });

    it("keeps the platform's font for a stack, which native can't read", async () => {
      loadStyles("@theme { --font-mono: 'Fira Code', monospace; }");
      await render(<Text variant="code">pnpm test</Text>);

      expect(await fontFamily(screen.getByText('pnpm test'))).toBe('Menlo');
    }, 60_000);
  });

  describe('when the app sets --font-sans in a :root rule', () => {
    beforeAll(() => loadStyles("@layer theme { :root { --font-sans: 'Nunito'; } }"), 60_000);

    it('applies it', async () => {
      await renderComponents();

      expect(await fontFamilies(ALL)).toEqual(every(ALL, 'Nunito'));
    });
  });

  describe('when the app sets --font-sans at runtime', () => {
    beforeAll(() => loadStyles(''), 60_000);

    it('applies it inside ScopedVariables, headings included', async () => {
      await renderComponents();

      expect(
        await fontFamilies(ALL, {
          wrapper: ({ children }) => (
            <ScopedVariables variables={{ '--font-sans': 'Nunito' }}>{children}</ScopedVariables>
          ),
        }),
      ).toEqual(every(ALL, 'Nunito'));
    });
  });
});

// The setup in the tokens' README, without this package's stylesheet.
describe('fonts of the tokens alone', () => {
  const TOKENS =
    "@import 'tailwindcss'; @import 'uniwind'; @import '@pickle-ui/tokens/native.css'; @source inline('font-sans font-heading font-mono');";

  async function families() {
    const { result } = await renderHook(() =>
      ['font-sans', 'font-heading', 'font-mono'].map(
        (name) => useResolveClassNames(name).fontFamily,
      ),
    );

    return result.current;
  }

  it('keep the system font until the app sets --font-sans', async () => {
    loadStyles('', TOKENS);
    expect(await families()).toEqual([undefined, undefined, undefined]);

    loadStyles("@theme { --font-sans: 'Nunito'; }", TOKENS);
    expect(await families()).toEqual(['Nunito', 'Nunito', undefined]);
  }, 60_000);
});

// Not fonts, but the same compiled stylesheet: without its themes, every color is empty.
describe('theme colors', () => {
  it.each([
    ['alone', ''],
    [
      'next to the themes of the app',
      '@layer theme { :root { @variant light { --primary: red; } @variant dark { --primary: blue; } } }',
    ],
  ])(
    'reach the runtime %s',
    async (_name, css) => {
      loadStyles(css);
      const { result } = await renderHook(() => useResolveClassNames('bg-popover'));

      expect(result.current.backgroundColor).toBe('#ffffff');
    },
    60_000,
  );
});

// Not fonts, but the same compiled stylesheet: native icons inherit no color, so a part reads it.
describe('icons', () => {
  beforeAll(() => loadStyles("@source inline('size-5');"), 60_000);

  it("take their label's color and their parent's size", async () => {
    const Glyph = jest.fn((_props: { color?: string; size?: number }) => null);

    const drawn = async (element: React.ReactElement) => {
      Glyph.mockClear();
      await render(element);

      return Glyph.mock.lastCall?.[0];
    };

    const { result } = await renderHook(() =>
      ['text-primary-foreground', 'text-foreground', 'text-destructive'].map(
        (name) => useResolveClassNames(name).color,
      ),
    );

    const [primaryForeground, foreground, destructive] = result.current;

    expect(new Set(result.current).size).toBe(3);

    expect(
      await drawn(
        <Button size="xs">
          <Button.Icon icon={Glyph} />
        </Button>,
      ),
    ).toEqual({ color: primaryForeground, size: 14 });

    expect(
      await drawn(
        <Badge variant="outline">
          <Badge.Icon icon={Glyph} />
        </Badge>,
      ),
    ).toEqual({ color: foreground, size: 12 });

    expect(
      await drawn(
        <Button labelClassName="text-destructive">
          <Button.Icon className="size-5" icon={Glyph} />
        </Button>,
      ),
    ).toEqual({ color: destructive, size: 20 });

    expect(
      await drawn(
        <InputGroup>
          <InputGroup.Button accessibilityLabel="Clear">
            <InputGroup.Icon icon={Glyph} />
          </InputGroup.Button>
        </InputGroup>,
      ),
    ).toEqual({ color: foreground, size: 16 });
  });
});

// Not fonts, but the same compiled stylesheet: the motion tokens must reach Uniwind's runtime, or
// every native animation jumps. Jest's setup falls back to `motion.css`, so read the real hook.
describe('motion tokens', () => {
  beforeAll(() => loadStyles(''), 60_000);

  it('reach the runtime through styles.css', async () => {
    const { useCSSVariable } = jest.requireActual<typeof import('uniwind')>('uniwind');
    const { result } = await renderHook(() =>
      useCSSVariable(['--duration-short', '--duration-normal', '--duration-long', '--scale-enter']),
    );
    const [short, normal, long, scale] = result.current;

    expect([short, normal, long].map(milliseconds)).toEqual([100, 150, 200]);
    expect(Number(scale)).toBe(0.96);
  });
});
