import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  component: Avatar,
  title: 'components/Avatar',
} satisfies Meta<typeof Avatar>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const people: {
  fallback: string;
  name: string;
  src?: string;
}[] = [
  {
    fallback: 'MC',
    name: 'Maya Chen',
    src: 'https://i.pravatar.cc/128?u=maya-chen',
  },
  {
    fallback: 'AR',
    name: 'Alex Rivera',
    src: 'https://i.pravatar.cc/128?u=alex-rivera',
  },
  {
    fallback: 'SO',
    name: 'Sam Okonkwo',
    src: 'https://i.pravatar.cc/128?u=sam-okonkwo',
  },
  {
    fallback: 'JL',
    name: 'Jordan Lee',
  },
];

const AVATAR_ROWS = [
  { key: 'image', label: 'Image' },
  { key: 'fallback', label: 'Fallback' },
];

const AVATAR_COLUMNS = people.map((person) => ({
  key: person.name,
  label: person.name,
}));

function AvatarMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const person = people.find((candidate) => candidate.name === column.key) ?? people[0];
  const src = row.key === 'broken' ? '/missing-avatar.png' : person.src;

  return (
    <Avatar>
      {row.key === 'fallback' || !src ? null : <Avatar.Image alt={person.name} src={src} />}
      <Avatar.Fallback>{person.fallback}</Avatar.Fallback>
    </Avatar>
  );
}

/** The fallback shows while the image loads, and stays when there is none. */
export const Default: StoryDefinition = {
  render: () => (
    <Avatar>
      <Avatar.Image alt="Maya Chen" src="https://i.pravatar.cc/128?u=maya-chen" />
      <Avatar.Fallback>MC</Avatar.Fallback>
    </Avatar>
  ),
};

export const Group: StoryDefinition = {
  render: () => (
    <Avatar.Group>
      <Avatar>
        <Avatar.Image alt="Maya Chen" src="https://i.pravatar.cc/128?u=maya-chen" />
        <Avatar.Fallback>MC</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Image alt="Alex Rivera" src="https://i.pravatar.cc/128?u=alex-rivera" />
        <Avatar.Fallback>AR</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>JL</Avatar.Fallback>
      </Avatar>
    </Avatar.Group>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Avatar">
      <Story.Section title="States">
        <Story.Matrix
          Cell={AvatarMatrixCell}
          cellWidth="9rem"
          columns={AVATAR_COLUMNS}
          rows={AVATAR_ROWS}
        />
      </Story.Section>

      <Story.Section title="Square, and an image kept mounted">
        <div className="flex items-center gap-4">
          <Avatar className="rounded-lg">
            <Avatar.Fallback>JL</Avatar.Fallback>
          </Avatar>
          <Avatar className="rounded-lg">
            <Avatar.Image alt="Maya Chen" src="https://i.pravatar.cc/128?u=maya-chen" />
            <Avatar.Fallback>MC</Avatar.Fallback>
          </Avatar>
          <Avatar>
            <Avatar.Image alt="Alex Rivera" keepMounted src="/missing-avatar.png" />
            <Avatar.Fallback>AR</Avatar.Fallback>
          </Avatar>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
