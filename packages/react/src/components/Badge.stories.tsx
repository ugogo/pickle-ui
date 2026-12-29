import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  IconAlertTriangle,
  IconCheck,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
  IconStar,
  IconTag,
  IconTrash,
} from '@tabler/icons-react';

import { Badge, type BadgeProps } from './Badge';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  component: Badge,
  subcomponents: { 'Badge.Icon': Badge.Icon },
  title: 'Content/Badge',
} satisfies Meta<typeof Badge>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SIZE_COLUMNS = [
  { description: '20px, 10px text', key: 'sm', label: 'Small' },
  { description: '24px, 12px text, the default', key: 'md', label: 'Medium' },
  { description: '28px, 14px text', key: 'lg', label: 'Large' },
];

const ICONS: Record<string, typeof IconTag> = {
  default: IconStar,
  destructive: IconTrash,
  error: IconCircleX,
  info: IconInfoCircle,
  outline: IconTag,
  secondary: IconTag,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
};

const VARIANT_ROWS = [
  { key: 'default', label: 'Default' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'outline', label: 'Outline' },
  { key: 'info', label: 'Info' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'error', label: 'Error' },
  { key: 'destructive', label: 'Destructive' },
];

const LINK_COLUMNS = [
  { description: 'pseudo-hover, on a link or a button only', key: 'hover', label: 'Hover' },
];

const OVERFLOW_ROWS = [
  { description: 'Cut at the width of its container', key: 'long', label: 'Long text' },
];

function BadgeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Badge
      size={column.key as NonNullable<BadgeProps['size']>}
      variant={row.key as NonNullable<BadgeProps['variant']>}
    >
      <Badge.Icon icon={ICONS[row.key]} />
      {row.label}
    </Badge>
  );
}

function LinkCell({ row }: ComponentMatrixCellProps) {
  return (
    <Badge
      className="pseudo-hover"
      render={<a href="#badge" />}
      variant={row.key as NonNullable<BadgeProps['variant']>}
    >
      {row.label}
    </Badge>
  );
}

function OverflowCell({ column }: ComponentMatrixCellProps) {
  return (
    <div className="w-40">
      <Badge size={column.key as NonNullable<BadgeProps['size']>} variant="secondary">
        <Badge.Icon icon={IconTag} />
        Waiting for the design team to review
      </Badge>
    </div>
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

/** `render` swaps the element. */
export const AsLink: StoryDefinition = {
  render: () => (
    <Badge render={<a href="#inbox" />} variant="outline">
      Inbox 12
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
          title="Variants"
        />
        <Story.Matrix
          Cell={LinkCell}
          cellClassName="min-h-16"
          columns={LINK_COLUMNS}
          rows={VARIANT_ROWS}
          title="As a link"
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
