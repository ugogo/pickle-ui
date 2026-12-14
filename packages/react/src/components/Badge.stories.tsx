import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  IconAlertTriangle,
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
  title: 'components/Badge',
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

/** A leading svg takes the badge's size. */
function BadgeCell({ column, row }: ComponentMatrixCellProps) {
  const Icon = ICONS[row.key] ?? IconTag;

  return (
    <Badge
      size={column.key as NonNullable<BadgeProps['size']>}
      variant={row.key as NonNullable<BadgeProps['variant']>}
    >
      <Icon aria-hidden />
      {row.label}
    </Badge>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'New' },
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Badge">
      <Story.Section title="Variants and sizes">
        <Story.Matrix
          Cell={BadgeCell}
          cellClassName="min-h-16"
          columns={SIZE_COLUMNS}
          rows={VARIANT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Anatomy">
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
};
