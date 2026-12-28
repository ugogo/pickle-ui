import { createTheme } from '@pickle-ui/core/theme';
import { compile } from '@tailwindcss/node';
import { expect, it } from 'vitest';

/** Compiles `theme.css` with the utilities that read what `createTheme` writes. */
async function compileTheme(appCss = '') {
  const compiler = await compile(
    `@import 'tailwindcss/theme';\n@import 'tailwindcss/utilities';\n@import './theme.css';\n${appCss}`,
    { base: import.meta.dirname, onDependency: () => {} },
  );

  return compiler.build([
    'bg-primary',
    'bg-primary-foreground',
    'bg-ring',
    'font-heading',
    'font-mono',
    'font-sans',
  ]);
}

it('reads every variable createTheme writes from a utility', async () => {
  const css = await compileTheme();
  const utilities = [...css.matchAll(/\n\s*\.[\w-]+ \{[^}]*\}/g)].join('');

  const written = createTheme({
    fonts: { heading: 'Heading', mono: 'Mono', sans: 'Sans' },
    primary: '#16a34a',
  });

  expect(
    Object.keys(written.light).filter((name) => !new RegExp(`var\\(${name}[,)]`).test(utilities)),
  ).toEqual([]);
});

it('draws headings in the font of the app, unless it sets a heading font', async () => {
  const headingFont = /\.font-heading \{\s*font-family: (.*);/;

  const sansOnly = await compileTheme("@theme { --font-sans: 'Geist'; }");
  expect(sansOnly).toMatch(/--font-sans: 'Geist';/);
  expect(sansOnly.match(headingFont)?.[1]).toBe('var(--font-heading, var(--font-sans))');

  const both = await compileTheme("@theme { --font-heading: 'Lora'; }");
  expect(both).toMatch(/--font-heading: 'Lora';/);
  expect(both.match(headingFont)?.[1]).toBe('var(--font-heading)');
});

it('keeps the radius scale of the app, wherever it is imported', async () => {
  const compiler = await compile(
    [
      "@import 'tailwindcss/theme';",
      "@import 'tailwindcss/utilities';",
      '@theme { --radius-lg: 12px; }',
      "@import './theme.css';",
    ].join('\n'),
    { base: import.meta.dirname, onDependency: () => {} },
  );
  const css = compiler.build(['rounded-lg', 'rounded-xs']);

  expect(css).toContain('--radius-lg: 12px;');
  expect(css).toContain('--radius-xs: 0.25rem;');
});
