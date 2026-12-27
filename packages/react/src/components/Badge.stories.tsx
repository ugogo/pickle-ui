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

import { cn } from '../lib/utils';
import { Badge, type BadgeProps, badgeVariants } from './Badge';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from './helpers/Story';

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

const LINK_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'hover', label: 'Hover' },
  { key: 'focus', label: 'Focus' },
];

const LINK_ROWS = [
  { key: 'default', label: 'Default' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'outline', label: 'Outline' },
  { key: 'destructive', label: 'Destructive' },
];

const LINK_CLASS_NAMES: Record<string, string> = {
  focus: 'pseudo-focus-visible',
  hover: 'pseudo-hover',
};

/** The variants with a hover, on a badge that is a link. */
function BadgeLinkCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Badge
      className={LINK_CLASS_NAMES[column.key]}
      render={<a href="#inbox" />}
      variant={row.key as NonNullable<BadgeProps['variant']>}
    >
      Inbox 12
    </Badge>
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

/** `render` swaps the element. A link or a button gets a hover and the touch hit area. */
export const AsLink: StoryDefinition = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge render={<a href="#inbox" />} variant="outline">
        Inbox 12
      </Badge>
      <Badge render={<button type="button" />} variant="secondary">
        Filter
      </Badge>
    </div>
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
          title="Variants and sizes"
        />
        <Story.Matrix
          Cell={BadgeLinkCell}
          cellClassName="min-h-16"
          columns={LINK_COLUMNS}
          rows={LINK_ROWS}
          title="As a link or a button"
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <Story.Anatomy
          legend={[
            {
              description:
                'A badge rendered as a button or a link grows to at least 44px on touch screens through an ::after pseudo-element. Drawn here on any pointer.',
              swatchClassName: hitAreaClassName,
              title: 'Touch hit area',
            },
          ]}
        >
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <button
              className={cn(
                badgeVariants({ size, variant: 'outline' }),
                'after:absolute after:size-full after:min-h-11 after:min-w-11 after:rounded-md',
                'after:bg-fuchsia-500/15 after:outline after:outline-dashed',
                'after:outline-fuchsia-500/50',
              )}
              key={size}
              type="button"
            >
              Filter
            </button>
          ))}
        </Story.Anatomy>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
