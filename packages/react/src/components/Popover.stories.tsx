import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Button } from './Button';
import { Input } from './form/Input';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Popover, type PopoverContentProps } from './Popover';
import { Text } from './Text';

const meta = {
  component: Popover,
  subcomponents: {
    'Popover.Close': Popover.Close,
    'Popover.Content': Popover.Content,
    'Popover.Description': Popover.Description,
    'Popover.Header': Popover.Header,
    'Popover.Title': Popover.Title,
    'Popover.Trigger': Popover.Trigger,
  },
  title: 'Overlays/Popover',
} satisfies Meta<typeof Popover>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_COLUMNS = [
  { key: 'start', label: 'Start' },
  { description: 'The default', key: 'center', label: 'Center' },
  { key: 'end', label: 'End' },
];

const SIDE_ROWS = [
  { description: 'The default', key: 'bottom', label: 'Bottom' },
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'left', label: 'Left' },
];

function LongPopover() {
  return (
    <Story.Frame className="h-72 max-w-xs">
      {(container) => (
        <Popover open>
          <Popover.Trigger render={<Button variant="outline" />}>Changelog</Popover.Trigger>
          <Popover.Content align="start" initialFocus={false} portalProps={{ container }}>
            <Popover.Header>
              <Popover.Title>Changelog</Popover.Title>
              <Popover.Description>The content scrolls inside the popover.</Popover.Description>
            </Popover.Header>
            {Array.from({ length: 30 }, (_, index) => (
              <Text key={index}>Version 1.{30 - index}.0 fixes a bug.</Text>
            ))}
          </Popover.Content>
        </Popover>
      )}
    </Story.Frame>
  );
}

function LongWordPopover() {
  return (
    <Story.Frame className="h-44 max-w-xs">
      {(container) => (
        <Popover open>
          <Popover.Trigger render={<Button variant="outline" />}>File</Popover.Trigger>
          <Popover.Content align="start" initialFocus={false} portalProps={{ container }}>
            <Popover.Header>
              <Popover.Title>Saved</Popover.Title>
              <Popover.Description>
                /projects/pickle-ui/packages/react/src/components/Popover.stories.tsx
              </Popover.Description>
            </Popover.Header>
          </Popover.Content>
        </Popover>
      )}
    </Story.Frame>
  );
}

function PopoverPositionCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="flex h-72 items-center justify-center">
      {(container) => (
        <Popover open>
          <Popover.Trigger render={<Button variant="outline" />}>Open</Popover.Trigger>
          <Popover.Content
            align={column.key as PopoverContentProps['align']}
            className="w-24 p-3"
            initialFocus={false}
            portalProps={{ container }}
            side={row.key as PopoverContentProps['side']}
          >
            <Popover.Header>
              <Popover.Title>Share</Popover.Title>
              <Popover.Description>By link.</Popover.Description>
            </Popover.Header>
          </Popover.Content>
        </Popover>
      )}
    </Story.Frame>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Popover>
      <Popover.Trigger render={<Button variant="outline" />}>Share</Popover.Trigger>
      <Popover.Content>
        <Popover.Header>
          <Popover.Title>Share this page</Popover.Title>
          <Popover.Description>Anyone with the link can view it.</Popover.Description>
        </Popover.Header>
        <div className="flex justify-end">
          <Popover.Close render={<Button />}>Done</Popover.Close>
        </div>
      </Popover.Content>
    </Popover>
  ),
};

/** `open` and `onOpenChange` control the popover, here to close it once the name is saved. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [isOpen, setOpen] = React.useState(false);
    const [name, setName] = React.useState('Weeknights');
    const [draft, setDraft] = React.useState(name);

    return (
      <Popover
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setDraft(name);
        }}
        open={isOpen}
      >
        <Popover.Trigger render={<Button variant="outline" />}>{name}</Popover.Trigger>
        <Popover.Content align="start">
          <Popover.Header>
            <Popover.Title>Rename list</Popover.Title>
            <Popover.Description>The name shows in the sidebar.</Popover.Description>
          </Popover.Header>
          <Input aria-label="Name" onValueChange={setDraft} value={draft} />
          <div className="flex justify-end gap-2">
            <Popover.Close render={<Button variant="ghost" />}>Cancel</Popover.Close>
            <Button
              onClick={() => {
                setName(draft);
                setOpen(false);
              }}
            >
              Save
            </Button>
          </div>
        </Popover.Content>
      </Popover>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Popover">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={PopoverPositionCell}
          cellClassName="p-0"
          cellWidth="18rem"
          columns={ALIGN_COLUMNS}
          rows={SIDE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Taller than the room it has
          </Text>
          <LongPopover />
        </div>
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Text without a space to break at
          </Text>
          <LongWordPopover />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
