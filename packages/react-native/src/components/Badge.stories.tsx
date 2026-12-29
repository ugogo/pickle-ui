import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import {
  IconAlertTriangle,
  IconCheck,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
  IconStar,
  IconTag,
  IconTrash,
} from '@tabler/icons-react-native';
import { View } from 'react-native';

import { Badge, type BadgeProps } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  // `children` is required, so stories written with `render` need a value.
  args: { children: 'Badge' },
  component: Badge,
  subcomponents: { 'Badge.Icon': Badge.Icon },
  title: 'Content/Badge',
} satisfies Meta<typeof Badge>;

export default meta;
type BadgeSize = NonNullable<BadgeProps['size']>;
type BadgeVariant = NonNullable<BadgeProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

const ICONS: Record<BadgeVariant, typeof IconTag> = {
  default: IconStar,
  destructive: IconTrash,
  error: IconCircleX,
  info: IconInfoCircle,
  outline: IconTag,
  secondary: IconTag,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
};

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

const OVERFLOW_ROWS = [
  { description: 'Cut at the width of its container', key: 'long', label: 'Long text' },
];

function BadgeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    // As wide as the badge, which aligns itself to the start, so the cell centers it.
    <View>
      <Badge size={column.key as BadgeSize} variant={row.key as BadgeVariant}>
        <Badge.Icon icon={ICONS[row.key as BadgeVariant]} />
        {row.label}
      </Badge>
    </View>
  );
}

function OverflowCell({ column }: ComponentMatrixCellProps) {
  return (
    <View className="w-40">
      <Badge size={column.key as BadgeSize} variant="secondary">
        <Badge.Icon icon={IconTag} />
        Waiting for the design team to review
      </Badge>
    </View>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'New' },
};

/** `Badge.Icon` takes the label's color. */
export const WithIcon: StoryDefinition = {
  render: () => (
    <Badge variant="success">
      <Badge.Icon icon={IconCheck} />
      Shipped
    </Badge>
  ),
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

      <Story.Section title="Edge cases">
        <Story.Matrix
          Cell={OverflowCell}
          cellClassName="min-h-16"
          columns={SIZE_COLUMNS}
          rows={OVERFLOW_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
