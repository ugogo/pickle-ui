import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconStar, IconStarFilled, IconVolumeOff } from '@tabler/icons-react';
import * as React from 'react';

import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Toggle, type ToggleProps } from './Toggle';

const meta = {
  component: Toggle,
  subcomponents: { 'Toggle.Icon': Toggle.Icon },
  title: 'Actions/Toggle',
} satisfies Meta<typeof Toggle>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: { key: string; label: string; props: ToggleProps }[] = [
  { key: 'off', label: 'Off', props: {} },
  { key: 'off-hover', label: 'Off, hover', props: { className: 'pseudo-hover' } },
  { key: 'off-disabled', label: 'Off, disabled', props: { disabled: true } },
  { key: 'on', label: 'On', props: { pressed: true } },
  { key: 'on-hover', label: 'On, hover', props: { className: 'pseudo-hover', pressed: true } },
  { key: 'on-disabled', label: 'On, disabled', props: { disabled: true, pressed: true } },
];

const VARIANT_ROWS: { key: NonNullable<ToggleProps['variant']>; label: string }[] = [
  { key: 'ghost', label: 'Ghost' },
  { key: 'outline', label: 'Outline' },
  { key: 'secondary', label: 'Secondary' },
];

function StateCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof STATE_COLUMNS, typeof VARIANT_ROWS>) {
  return (
    <Toggle variant={row.key} {...column.props}>
      <Toggle.Icon icon={IconVolumeOff} />
      Mute
    </Toggle>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Toggle aria-label="Mute" size="icon">
      <Toggle.Icon icon={IconVolumeOff} />
    </Toggle>
  ),
};

/** Hold the state to draw another icon while it is on. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [isFavorite, setFavorite] = React.useState(true);

    return (
      <Toggle aria-label="Favorite" onPressedChange={setFavorite} pressed={isFavorite} size="icon">
        <Toggle.Icon icon={isFavorite ? IconStarFilled : IconStar} />
      </Toggle>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Toggle">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={StateCell} columns={STATE_COLUMNS} rows={VARIANT_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
