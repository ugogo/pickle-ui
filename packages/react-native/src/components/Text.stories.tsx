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
  title: 'components/Text',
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

const SAMPLE_COLUMNS = [
  {
    description: 'Each variant at its own size and weight',
    key: 'sample',
    label: 'Sample',
  },
];

const TONE_COLUMNS: { key: 'default' | TextTone; label: string }[] = [
  { key: 'default', label: 'Default' },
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

function ToneCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Text
      tone={column.key === 'default' ? undefined : (column.key as TextTone)}
      variant={row.key as TextVariant}
    >
      Sample text
    </Text>
  );
}

function VariantCell({ row }: ComponentMatrixCellProps) {
  return (
    <Text variant={row.key as TextVariant}>
      {row.key === 'code'
        ? 'npx expo install @pickle-ui/react-native'
        : 'The quick brown fox jumps over the lazy dog.'}
    </Text>
  );
}

function WeightCell({ row }: ComponentMatrixCellProps) {
  return (
    <Text variant="body" weight={row.key as TextWeight}>
      {row.label} weight
    </Text>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Deploys run every Monday from main.' },
};

/** `truncate` cuts the heading to one line, at the width its container gives it. */
export const HeadingAndBody: StoryDefinition = {
  render: () => (
    <View className="w-64 gap-2">
      <Text truncate variant="h2">
        Weekly report for the platform team
      </Text>
      <Text tone="muted" variant="lead">
        Every project, every Monday.
      </Text>
      <Text>A summary of deploys, incidents and open reviews, sent to your inbox.</Text>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Text">
      <Story.Section title="Variant scale">
        <Story.Matrix
          Cell={VariantCell}
          cellClassName="items-start"
          columns={SAMPLE_COLUMNS}
          rows={VARIANT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Tone (color axis)">
        <Story.Matrix Cell={ToneCell} columns={TONE_COLUMNS} rows={VARIANT_ROWS.slice(0, 4)} />
      </Story.Section>

      <Story.Section title="Weight">
        <Story.Matrix
          Cell={WeightCell}
          columns={[{ key: 'body', label: 'Body' }]}
          rows={WEIGHT_ROWS}
        />
      </Story.Section>

      <Story.Section title="App font">
        <Story.Matrix
          Cell={FontCell}
          columns={FONT_COLUMNS}
          rows={[{ key: 'card', label: 'Components' }]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
