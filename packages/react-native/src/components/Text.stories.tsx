import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { View } from 'react-native';
import { ScopedVariables } from 'uniwind';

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
type TextWeight = NonNullable<TextProps['weight']>;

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

const CUSTOM_SIZES = { '--text-body': 16, '--text-h1': 40, '--text-small': 15 };

const TONE_COLUMNS: { key: TextTone; label: string }[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'muted', label: 'Muted' },
  { key: 'destructive', label: 'Destructive' },
];

// An app sets `--font-sans` in its stylesheet; `ScopedVariables` sets it here
// so both fonts sit side by side. On the web, `--font-heading` resolves
// where it's declared, so the scope sets it too; native resolves it in place.
const FONT_COLUMNS = [
  { description: 'No --font-sans', key: '', label: 'System font' },
  {
    description: "--font-sans: 'Georgia'",
    key: 'Georgia',
    label: 'App font',
  },
];

const WEIGHT_ROWS: { key: TextWeight; label: string }[] = [
  { key: 'normal', label: 'Normal' },
  { key: 'bold', label: 'Bold' },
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
  return (
    <ScopedVariables
      variables={column.key ? { '--font-heading': column.key, '--font-sans': column.key } : {}}
    >
      <Card className="w-80">
        <Card.Header>
          <Card.Title>Weekly report</Card.Title>
          <Card.Description>Every project, every Monday.</Card.Description>
        </Card.Header>
        <Card.Content className="items-start gap-3">
          <Badge variant="success">Shipped</Badge>
          <Input accessibilityLabel="Email" placeholder="ada@example.com" />
          <Button>Subscribe</Button>
        </Card.Content>
      </Card>
    </ScopedVariables>
  );
}

function OverflowCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text className="w-40" truncate={column.key === 'truncate'} variant={row.key as TextVariant}>
      bartholomew.fitzgerald@northwindholdings.example.com
    </Text>
  );
}

function ScaleCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <ScopedVariables variables={column.key === 'custom' ? CUSTOM_SIZES : {}}>
      <Text variant={row.key as TextVariant}>
        {row.key === 'code' ? 'npm install pickle-ui' : 'Quick brown fox'}
      </Text>
    </ScopedVariables>
  );
}

function ToneCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text tone={column.key as TextTone} weight={row.key as TextWeight}>
      Sample text
    </Text>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Members can edit every list in this workspace.' },
};

/** `truncate` cuts the heading to one line, at the width its container gives it. */
export const Article: StoryDefinition = {
  render: () => (
    <View className="max-w-md gap-3">
      <Text truncate variant="h2">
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
    </View>
  ),
};

/** A nested `Text` inherits its parent's size, color and font, and sets only its own props. */
export const Nested: StoryDefinition = {
  render: () => (
    <View className="gap-3">
      <Text>
        Deploys run <Text weight="bold">every Monday</Text> from <Text variant="code">main</Text>.
      </Text>
      <Text tone="muted" variant="lead">
        The <Text tone="primary">beta</Text> keeps its parent&apos;s size.
      </Text>
    </View>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Text">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ScaleCell}
          cellClassName="items-start"
          cellWidth={320}
          columns={SCALE_COLUMNS}
          rows={VARIANT_ROWS}
          title="Variants"
        />
        <Story.Matrix
          Cell={ToneCell}
          columns={TONE_COLUMNS}
          rows={WEIGHT_ROWS}
          title="Tones and weights"
        />
        <Story.Matrix
          Cell={FontCell}
          cellWidth={352}
          columns={FONT_COLUMNS}
          rows={FONT_ROWS}
          title="Fonts"
        />
      </Story.Section>
      <Story.Section title="Edge cases">
        <Story.Matrix
          Cell={OverflowCell}
          cellClassName="items-start"
          cellWidth={192}
          columns={OVERFLOW_COLUMNS}
          rows={OVERFLOW_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
