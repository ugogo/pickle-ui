import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';

import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';
import { Input } from './form/Input';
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

const VARIANT_ROWS: {
  description: string;
  key: TextVariant;
  label: string;
}[] = [
  { description: '30px, semibold', key: 'h1', label: 'H1' },
  { description: '24px, semibold', key: 'h2', label: 'H2' },
  { description: '20px, semibold', key: 'h3', label: 'H3' },
  { description: '18px, semibold', key: 'h4', label: 'H4' },
  { description: '16px', key: 'lead', label: 'Lead' },
  { description: '14px, the default', key: 'body', label: 'Body' },
  { description: '12px', key: 'small', label: 'Small' },
  { description: '12px, monospace', key: 'code', label: 'Code' },
];

const SCALE_COLUMNS = [
  { key: 'default', label: 'Default' },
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

const TONE_COLUMNS: { key: TextTone; label: string }[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'muted', label: 'Muted' },
  { key: 'destructive', label: 'Destructive' },
];

const WEIGHT_ROWS: { key: NonNullable<TextProps['weight']>; label: string }[] = [
  { key: 'normal', label: 'Normal' },
  { key: 'bold', label: 'Bold' },
];

// An app sets `--font-sans` in its stylesheet; each cell sets it here so both fonts sit side by
// side. `--font-heading` resolves where it's declared, so the cell sets it too.
const FONT_COLUMNS = [
  { description: 'No --font-sans', key: '', label: 'System font' },
  { description: "--font-sans: 'Georgia'", key: 'Georgia', label: 'App font' },
];

const FONT_ROWS = [{ key: 'card', label: 'Components' }];

const OVERFLOW_COLUMNS = [
  { description: 'The default: a word longer than the line breaks', key: 'wrap', label: 'Wraps' },
  { description: 'truncate', key: 'truncate', label: 'Truncated' },
];

const OVERFLOW_ROWS: { key: TextVariant; label: string }[] = [
  { key: 'h4', label: 'H4' },
  { key: 'body', label: 'Body' },
  { key: 'small', label: 'Small' },
];

function FontCell({ column }: ComponentMatrixCellProps) {
  const font = column.key || 'system-ui';

  return (
    <div
      className="font-sans"
      style={{ '--font-heading': font, '--font-sans': font } as React.CSSProperties}
    >
      <Card className="w-80">
        <Card.Header>
          <Card.Title>Weekly report</Card.Title>
          <Card.Description>Every project, every Monday.</Card.Description>
        </Card.Header>
        <Card.Content className="flex flex-col items-start gap-3">
          <Badge variant="success">Shipped</Badge>
          <Input aria-label="Email" placeholder="ada@example.com" />
          <Button>Subscribe</Button>
        </Card.Content>
      </Card>
    </div>
  );
}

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
      <Text as="h1" truncate variant="h2">
        Weekly report for the platform and design teams
      </Text>
      <Text variant="lead">Every project, every Monday.</Text>
      <Text>
        Deploys run from <Text variant="code">main</Text>. The report sums them up, with the
        incidents and the open reviews.
      </Text>
      <Text tone="muted" variant="small">
        Updated on June 12 by Ada Lovelace.
      </Text>
    </article>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Text">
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
        <Story.Matrix
          Cell={FontCell}
          cellWidth="22rem"
          columns={FONT_COLUMNS}
          rows={FONT_ROWS}
          title="Fonts"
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
