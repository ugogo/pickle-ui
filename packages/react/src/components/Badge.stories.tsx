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

const DISPLAY_COLUMNS = [
  { key: 'label', label: 'Label only' },
  { description: 'A leading svg, sized to the badge', key: 'icon', label: 'With icon' },
  { description: 'A count, with tabular digits', key: 'count', label: 'Count' },
];

const SIZE_ROWS = [
  { description: '16px, 10px text', key: 'sm', label: 'sm' },
  { description: 'Default, 18px, 12px text', key: 'md', label: 'md' },
  { description: '22px, 14px text', key: 'lg', label: 'lg' },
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

const SEMANTIC_ROWS = [
  { key: 'default', label: 'Default' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'outline', label: 'Outline' },
  { key: 'info', label: 'Info' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'error', label: 'Error' },
  { key: 'destructive', label: 'Destructive' },
];

function BadgeContent({
  display,
  label,
  variant,
}: {
  display: string;
  label: string;
  variant: string;
}) {
  const Icon = ICONS[variant] ?? IconTag;

  if (display === 'count') {
    return <>12</>;
  }

  return (
    <>
      {display === 'icon' ? <Icon aria-hidden /> : null}
      {label}
    </>
  );
}

function SemanticBadgeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Badge variant={row.key as NonNullable<BadgeProps['variant']>}>
      <BadgeContent display={column.key} label={row.label} variant={row.key} />
    </Badge>
  );
}

function SizeBadgeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Badge size={row.key as NonNullable<BadgeProps['size']>} variant="secondary">
      <BadgeContent display={column.key} label="Badge" variant="secondary" />
    </Badge>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'New' },
};

export const WithIcon: StoryDefinition = {
  render: () => (
    <Badge variant="success">
      <IconCircleCheck aria-hidden />
      Published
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Badge">
      <Story.Section title="Semantic badges">
        <Story.Matrix
          Cell={SemanticBadgeCell}
          cellClassName="min-h-16"
          columns={DISPLAY_COLUMNS}
          rows={SEMANTIC_ROWS}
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

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeBadgeCell}
          cellClassName="min-h-16"
          columns={DISPLAY_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
