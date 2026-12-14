import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconCheck } from '@tabler/icons-react-native';

import { useColorToken } from '../hooks/useColorToken';
import { Badge, type BadgeProps } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { XStack } from './layout/XStack';
import { Text } from './Text';

const meta = {
  // `children` is required, so stories written with `render` need a value.
  args: { children: 'Badge' },
  component: Badge,
  title: 'components/Badge',
} satisfies Meta<typeof Badge>;

export default meta;
type BadgeSize = NonNullable<BadgeProps['size']>;
type BadgeVariant = NonNullable<BadgeProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

const DISPLAY_COLUMNS = [
  { key: 'label', label: 'Label only' },
  { key: 'icon', label: 'With icon' },
];

const SEMANTIC_ROWS: { key: BadgeVariant; label: string }[] = [
  { key: 'default', label: 'Default' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'outline', label: 'Outline' },
  { key: 'info', label: 'Info' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'error', label: 'Error' },
  { key: 'destructive', label: 'Destructive' },
];

const SIZE_COLUMNS: { description: string; key: BadgeSize; label: string }[] = [
  { description: 'h-4', key: 'sm', label: 'Small' },
  { description: 'h-4.5', key: 'md', label: 'Medium' },
  { description: 'h-5.5', key: 'lg', label: 'Large' },
];

function BadgeCell({ row }: ComponentMatrixCellProps) {
  return <Badge variant={row.key as BadgeVariant}>{row.label}</Badge>;
}

function BadgeSizeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Badge size={column.key as BadgeSize} variant={row.key as BadgeVariant}>
      {row.label}
    </Badge>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'New' },
};

/** Icons don't inherit the label's color on native: pass it with `useColorToken`. */
export const WithIcon: StoryDefinition = {
  render: () => {
    const color = useColorToken('success-subtle-foreground');

    return (
      <Badge variant="success">
        <IconCheck color={color} size={12} strokeWidth={2} />
        Shipped
      </Badge>
    );
  },
};

/** A badge sets `self-start` to keep its content's width: center it in a row with `self-center`. */
export const InRow: StoryDefinition = {
  render: () => (
    <XStack align="center" gap={2}>
      <Text>Deployment #240</Text>
      <Badge className="self-center" variant="success">
        Live
      </Badge>
    </XStack>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-4xl" title="Badge">
      <Story.Section title="Semantic badges">
        <Story.Matrix
          Cell={BadgeCell}
          cellClassName="min-h-16"
          columns={DISPLAY_COLUMNS}
          rows={SEMANTIC_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={BadgeSizeCell}
          cellClassName="min-h-16"
          columns={SIZE_COLUMNS}
          rows={SEMANTIC_ROWS.slice(0, 3)}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
