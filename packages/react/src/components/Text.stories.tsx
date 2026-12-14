import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text, type TextProps } from './Text';

const meta = {
  component: Text,
  title: 'components/Text',
} satisfies Meta<typeof Text>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

type TextTone = NonNullable<TextProps['tone']>;
type TextVariant = NonNullable<TextProps['variant']>;

const VARIANT_ROWS: { key: TextVariant; label: string }[] = [
  { key: 'h1', label: 'H1' },
  { key: 'h2', label: 'H2' },
  { key: 'h3', label: 'H3' },
  { key: 'h4', label: 'H4' },
  { key: 'lead', label: 'Lead' },
  { key: 'body', label: 'Body' },
  { key: 'small', label: 'Small' },
  { key: 'code', label: 'Code' },
];

const TONE_COLUMNS: { key: TextTone; label: string }[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'muted', label: 'Muted' },
  { key: 'destructive', label: 'Destructive' },
];

const WEIGHT_ROWS: { key: NonNullable<TextProps['weight']>; label: string }[] = [
  { key: 'normal', label: 'Normal' },
  { key: 'bold', label: 'Bold' },
];

function ToneCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text tone={column.key as TextTone} variant={row.key as TextVariant}>
      Sample text
    </Text>
  );
}

function WeightCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text variant="body" weight={row.key as NonNullable<TextProps['weight']>}>
      {column.label} weight
    </Text>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Members can edit every list in this workspace.' },
};

/** Each variant renders its own element: `h1`–`h4`, `p`, `span` for `small`, `code`. */
export const Article: StoryDefinition = {
  render: () => (
    <article className="flex max-w-xl flex-col gap-3">
      <Text variant="h2">Getting started</Text>
      <Text variant="lead">Install the package, then import the styles once in your app.</Text>
      <Text>
        Run <Text variant="code">pnpm add @pickle-ui/react</Text> in your project. Every component
        is also available from its own subpath.
      </Text>
      <Text tone="muted" variant="small">
        Updated on June 12
      </Text>
    </article>
  ),
};

/** `truncate` needs a parent that limits the width. */
export const Truncated: StoryDefinition = {
  render: () => (
    <div className="flex max-w-xs flex-col gap-1">
      <Text truncate variant="h4">
        Quarterly planning notes for the design team
      </Text>
      <Text tone="muted" truncate>
        Shared by Ada Lovelace with everyone in the workspace on Monday morning.
      </Text>
    </div>
  ),
};

/** `as` swaps the tag and keeps the variant's look. */
export const AsElement: StoryDefinition = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Text as="h1" variant="h2">
        Workspace settings
      </Text>
      <Text as="div" variant="body">
        Changes apply to every member.
      </Text>
      <Text as="p" tone="muted" variant="small">
        Last changed by Ada Lovelace.
      </Text>
    </div>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Text">
      <Story.Section title="Variant scale">
        <div className="flex flex-col gap-4">
          {VARIANT_ROWS.map(({ key, label }) => (
            <div className="flex items-baseline gap-4" key={key}>
              <Text as="span" className="w-12 shrink-0" tone="muted" variant="small">
                {label}
              </Text>
              <Text variant={key}>
                {key === 'code'
                  ? 'npm install pickle-ui'
                  : 'The quick brown fox jumps over the lazy dog.'}
              </Text>
            </div>
          ))}
        </div>
      </Story.Section>

      <Story.Section title="Tone (color axis)">
        <Story.Matrix
          Cell={ToneCell}
          cellWidth="14rem"
          columns={TONE_COLUMNS}
          rows={VARIANT_ROWS.slice(0, 4)}
        />
      </Story.Section>

      <Story.Section title="Weight">
        <Story.Matrix
          Cell={WeightCell}
          cellWidth="14rem"
          columns={[{ key: 'body', label: 'Body' }]}
          rows={WEIGHT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Size tokens">
        <div
          className="flex flex-col gap-4"
          style={
            {
              '--text-body': '1rem',
              '--text-h1': '2.5rem',
              '--text-small': '0.9375rem',
            } as React.CSSProperties
          }
        >
          {VARIANT_ROWS.map(({ key, label }) => (
            <div className="flex items-baseline gap-4" key={key}>
              <Text as="span" className="w-12 shrink-0" tone="muted" variant="small">
                {label}
              </Text>
              <Text variant={key}>
                {key === 'code'
                  ? 'npm install pickle-ui'
                  : 'The quick brown fox jumps over the lazy dog.'}
              </Text>
            </div>
          ))}
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
