import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';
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
  { key: 'fallback', label: 'Fallback' },
  {
    description: 'keepMounted on an image that fails to load',
    key: 'broken',
    label: 'Broken image',
  },
];

const SHAPE_COLUMNS = [
  { description: 'The default', key: 'round', label: 'Round' },
  { description: 'rounded-lg on the root', key: 'square', label: 'Square' },
];

function AvatarMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const broken = row.key === 'broken';

  return (
    <Avatar className={column.key === 'square' ? 'rounded-lg' : undefined}>
      {row.key === 'fallback' ? null : (
        <Avatar.Image
          alt="Maya Chen"
          keepMounted={broken}
          src={broken ? '/missing-avatar.png' : 'maya-chen.svg'}
        />
      )}
      <Avatar.Fallback>MC</Avatar.Fallback>
    </Avatar>
  );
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
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
