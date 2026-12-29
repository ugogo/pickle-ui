import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar, type AvatarProps } from './Avatar';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  component: Avatar,
  subcomponents: {
    'Avatar.Fallback': Avatar.Fallback,
    'Avatar.Group': Avatar.Group,
    'Avatar.Image': Avatar.Image,
  },
  title: 'Content/Avatar',
} satisfies Meta<typeof Avatar>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_ROWS = [
  { key: 'image', label: 'Image' },
  {
    description: 'keepMounted on an image that fails to load',
    key: 'broken',
    label: 'Fallback',
  },
];

const SHAPE_COLUMNS = [
  { description: 'The default', key: 'round', label: 'Round' },
  { description: 'rounded-lg on the root', key: 'square', label: 'Square' },
];

const SIZE_COLUMNS: {
  description: string;
  key: NonNullable<AvatarProps['size']>;
  label: string;
}[] = [
  { description: '24px, 10px text', key: 'sm', label: 'Small' },
  { description: '32px, 12px text, the default', key: 'md', label: 'Medium' },
  { description: '40px, 14px text', key: 'lg', label: 'Large' },
];

const SIZE_ROWS = [
  { key: 'single', label: 'Avatar' },
  { key: 'group', label: 'Group' },
  {
    description: '--avatar-group-ring takes the color of the surface',
    key: 'card',
    label: 'Group on a surface',
  },
];

function AvatarMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isBroken = row.key === 'broken';

  return (
    <Avatar className={column.key === 'square' ? 'rounded-lg' : undefined}>
      <Avatar.Image
        alt="Maya Chen"
        keepMounted={isBroken}
        src={isBroken ? '/missing-avatar.png' : 'maya-chen.svg'}
      />
      <Avatar.Fallback>MC</Avatar.Fallback>
    </Avatar>
  );
}

function AvatarSizeCell({ column, row }: ComponentMatrixCellProps) {
  const size = column.key as NonNullable<AvatarProps['size']>;

  if (row.key === 'single') {
    return (
      <Avatar size={size}>
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>
    );
  }

  const group = (
    <Avatar.Group className={row.key === 'card' ? '[--avatar-group-ring:var(--info)]' : undefined}>
      <Avatar size={size}>
        <Avatar.Image alt="Maya Chen" src="maya-chen.svg" />
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>
      <Avatar size={size}>
        <Avatar.Image alt="Alex Rivera" src="alex-rivera.svg" />
        <Avatar.Fallback>AR</Avatar.Fallback>
      </Avatar>
      <Avatar size={size}>
        <Avatar.Fallback>JL</Avatar.Fallback>
      </Avatar>
    </Avatar.Group>
  );

  return row.key === 'card' ? <div className="bg-info rounded-lg p-3">{group}</div> : group;
}

/** The fallback shows while the image loads, and stays when there is none. */
export const Default: StoryDefinition = {
  render: () => (
    <Avatar>
      <Avatar.Image alt="Maya Chen" src="maya-chen.svg" />
      <Avatar.Fallback>MC</Avatar.Fallback>
    </Avatar>
  ),
};

export const Group: StoryDefinition = {
  render: () => (
    <Avatar.Group>
      <Avatar>
        <Avatar.Image alt="Maya Chen" src="maya-chen.svg" />
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Image alt="Alex Rivera" src="alex-rivera.svg" />
        <Avatar.Fallback>AR</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>JL</Avatar.Fallback>
      </Avatar>
    </Avatar.Group>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Avatar">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={AvatarMatrixCell}
          cellWidth="9rem"
          columns={SHAPE_COLUMNS}
          rows={STATE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={AvatarSizeCell} columns={SIZE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
