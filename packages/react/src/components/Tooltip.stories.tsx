import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconCopy, IconEdit, IconTrash } from '@tabler/icons-react';

import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Tooltip, type TooltipContentProps } from './Tooltip';

const meta = {
  component: Tooltip,
  subcomponents: {
    'Tooltip.Content': Tooltip.Content,
    'Tooltip.Provider': Tooltip.Provider,
    'Tooltip.Trigger': Tooltip.Trigger,
  },
  title: 'Overlays/Tooltip',
} satisfies Meta<typeof Tooltip>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SIDE_COLUMNS: {
  key: NonNullable<TooltipContentProps['side']>;
  label: string;
}[] = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
];

const TRIGGER_ROWS = [
  { key: 'text', label: 'Text trigger' },
  { key: 'icon', label: 'Icon-only trigger' },
];

function TooltipMatrixCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="flex h-32 items-center justify-center">
      {(container) => (
        <Tooltip open>
          {row.key === 'icon' ? (
            <Tooltip.Trigger
              render={<Button aria-label="Copy link" size="icon" variant="outline" />}
            >
              <IconCopy />
            </Tooltip.Trigger>
          ) : (
            <Tooltip.Trigger render={<Button variant="outline" />}>Copy</Tooltip.Trigger>
          )}
          <Tooltip.Content
            portalProps={{ container }}
            side={column.key as TooltipContentProps['side']}
          >
            Copy link
          </Tooltip.Content>
        </Tooltip>
      )}
    </Story.Frame>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Tooltip>
      <Tooltip.Trigger render={<Button aria-label="Copy link" size="icon" variant="outline" />}>
        <IconCopy />
      </Tooltip.Trigger>
      <Tooltip.Content>Copy link</Tooltip.Content>
    </Tooltip>
  ),
};

/**
 * `Tooltip.Provider` shares one `delay`: once a tooltip is open, moving to a
 * neighbour opens it instantly.
 */
export const SharedDelay: StoryDefinition = {
  render: () => (
    <Tooltip.Provider delay={300}>
      <div className="flex gap-2">
        <Tooltip>
          <Tooltip.Trigger render={<Button aria-label="Edit" size="icon" variant="outline" />}>
            <IconEdit />
          </Tooltip.Trigger>
          <Tooltip.Content>Edit</Tooltip.Content>
        </Tooltip>
        <Tooltip>
          <Tooltip.Trigger render={<Button aria-label="Duplicate" size="icon" variant="outline" />}>
            <IconCopy />
          </Tooltip.Trigger>
          <Tooltip.Content>Duplicate</Tooltip.Content>
        </Tooltip>
        <Tooltip>
          <Tooltip.Trigger render={<Button aria-label="Delete" size="icon" variant="outline" />}>
            <IconTrash />
          </Tooltip.Trigger>
          <Tooltip.Content>Delete</Tooltip.Content>
        </Tooltip>
      </div>
    </Tooltip.Provider>
  ),
};

/** A disabled button gets no pointer events, so the trigger is a focusable wrapper. */
export const OnDisabledButton: StoryDefinition = {
  render: () => (
    <Tooltip>
      <Tooltip.Trigger render={<span className="inline-flex" tabIndex={0} />}>
        <Button disabled>Publish</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>Add a title first</Tooltip.Content>
    </Tooltip>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Tooltip">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={TooltipMatrixCell}
          cellClassName="p-0"
          columns={SIDE_COLUMNS}
          rows={TRIGGER_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
