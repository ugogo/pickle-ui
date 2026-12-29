import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text, type TextProps } from './Text';

const meta = {
  component: Text,
  title: 'Content/Text',
} satisfies Meta<typeof Text>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

type TextTone = NonNullable<TextProps['tone']>;
type TextVariant = NonNullable<TextProps['variant']>;

const VARIANT_ROWS: { description: string; key: TextVariant; label: string }[] = [
  { description: 'An h1 element', key: 'h1', label: 'H1' },
  { description: 'An h2 element', key: 'h2', label: 'H2' },
  { description: 'An h3 element', key: 'h3', label: 'H3' },
  { description: 'An h4 element', key: 'h4', label: 'H4' },
  { description: 'A p element', key: 'lead', label: 'Lead' },
  { description: 'A p element, the default', key: 'body', label: 'Body' },
  { description: 'A span element', key: 'small', label: 'Small' },
  { description: 'A code element', key: 'code', label: 'Code' },
];

const SCALE_COLUMNS = [
  { description: 'The type scale of the tokens', key: 'default', label: 'Default' },
  {
    description: '--text-h1, --text-body and --text-small set on a parent',
    key: 'custom',
    label: 'Size tokens',
  },
];

const CUSTOM_SIZES = {
  '--text-body': '1rem',
  '--text-h1': '2.5rem',
  '--text-small': '0.9375rem',
} as React.CSSProperties;

const TONE_COLUMNS: { description: string; key: TextTone; label: string }[] = [
  { description: 'text-primary', key: 'primary', label: 'Primary' },
  { description: 'text-muted-foreground', key: 'muted', label: 'Muted' },
  { description: 'text-destructive-subtle-foreground', key: 'destructive', label: 'Destructive' },
];

const WEIGHT_ROWS: {
  description: string;
  key: NonNullable<TextProps['weight']>;
  label: string;
}[] = [
  { description: 'font-normal', key: 'normal', label: 'Normal' },
  { description: 'font-semibold', key: 'bold', label: 'Bold' },
];

const OVERFLOW_COLUMNS = [
  { description: 'The default: a word longer than the line breaks', key: 'wrap', label: 'Wraps' },
  { description: 'truncate', key: 'truncate', label: 'Truncated' },
];

const OVERFLOW_ROWS: { key: TextVariant; label: string }[] = [
  { key: 'h4', label: 'H4' },
  { key: 'body', label: 'Body' },
  { key: 'small', label: 'Small' },
];

function OverflowCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text
      as="p"
      className="w-40"
      truncate={column.key === 'truncate'}
      variant={row.key as TextVariant}
    >
      bartholomew.fitzgerald@northwindholdings.example.com
    </Text>
  );
}

function ScaleCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <div style={column.key === 'custom' ? CUSTOM_SIZES : undefined}>
      <Text variant={row.key as TextVariant}>
        {row.key === 'code' ? 'npm install pickle-ui' : 'Quick brown fox'}
      </Text>
    </div>
  );
}

function ToneCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text tone={column.key as TextTone} weight={row.key as NonNullable<TextProps['weight']>}>
      Sample text
    </Text>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Members can edit every list in this workspace.' },
};

/**
 * Each variant renders its own element: `h1`–`h4`, `p`, `span` for `small`, `code`.
 * `as` swaps the tag and keeps the variant's look. `truncate` needs a parent that
 * limits the width.
 */
export const Article: StoryDefinition = {
  render: () => (
    <article className="flex max-w-md flex-col gap-3">
      <Text as="h1" variant="h2">
        Getting started
      </Text>
      <Text variant="lead">Install the package, then import the styles once in your app.</Text>
      <Text>
        Run <Text variant="code">pnpm add @pickle-ui/react</Text> in your project. Every component
        is also available from its own subpath.
      </Text>
      <Text tone="muted" truncate variant="small">
        Updated on June 12 by Ada Lovelace, reviewed by the design and platform teams for 1.0.
      </Text>
    </article>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Text">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ScaleCell}
          cellClassName="justify-start"
          cellWidth="20rem"
          columns={SCALE_COLUMNS}
          rows={VARIANT_ROWS}
          title="Variants"
        />
        <Story.Matrix
          Cell={ToneCell}
          cellWidth="14rem"
          columns={TONE_COLUMNS}
          rows={WEIGHT_ROWS}
          title="Tones and weights"
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <Story.Matrix
          Cell={OverflowCell}
          cellClassName="justify-start"
          cellWidth="12rem"
          columns={OVERFLOW_COLUMNS}
          rows={OVERFLOW_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
