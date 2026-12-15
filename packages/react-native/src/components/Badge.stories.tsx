import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconCheck } from '@tabler/icons-react-native';

import { useColorToken } from '../hooks/useColorToken';
import { Badge, type BadgeProps } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  // `children` is required, so stories written with `render` need a value.
  args: { children: 'Badge' },
  component: Badge,
  title: 'Content/Badge',
} satisfies Meta<typeof Badge>;

export default meta;
type BadgeSize = NonNullable<BadgeProps['size']>;
type BadgeVariant = NonNullable<BadgeProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

const VARIANT_ROWS: { key: BadgeVariant; label: string }[] = [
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
  { description: '20px, 10px text', key: 'sm', label: 'Small' },
  { description: '24px, 12px text, the default', key: 'md', label: 'Medium' },
  { description: '28px, 14px text', key: 'lg', label: 'Large' },
];

/** No icon, unlike the web's cell: one needs a color token per variant here. `WithIcon` shows it. */
function BadgeCell({ column, row }: ComponentMatrixCellProps) {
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

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Badge">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={BadgeCell}
          cellClassName="min-h-16"
          columns={SIZE_COLUMNS}
          rows={VARIANT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
