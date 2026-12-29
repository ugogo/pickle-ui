import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import * as React from 'react';
import { View } from 'react-native';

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

// No `left` or `right`: a native popover opens above or below its trigger.
const SIDE_ROWS = [
  { description: 'The default', key: 'bottom', label: 'Bottom' },
  { key: 'top', label: 'Top' },
];

function LongWordPopover() {
  return (
    <Story.Frame className="h-44 max-w-xs">
      {(portalProps) => (
        <Popover open>
          <Popover.Trigger className="self-start" variant="outline">
            File
          </Popover.Trigger>
          <Popover.Content
            align="start"
            onOpenAutoFocus={(event) => event.preventDefault()}
            portalProps={portalProps}
          >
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

// The cells keep the focus where it is, or each popover that opens closes the one before it.
function PopoverPositionCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="h-72 items-center justify-center">
      {(portalProps) => (
        <Popover open>
          <Popover.Trigger variant="outline">Open</Popover.Trigger>
          <Popover.Content
            align={column.key as PopoverContentProps['align']}
            className="w-24 p-3"
            onOpenAutoFocus={(event) => event.preventDefault()}
            portalProps={portalProps}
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
      <Popover.Trigger className="self-start" variant="outline">
        Share
      </Popover.Trigger>
      <Popover.Content>
        <Popover.Header>
          <Popover.Title>Share this page</Popover.Title>
          <Popover.Description>Anyone with the link can view it.</Popover.Description>
        </Popover.Header>
        <View className="flex-row justify-end">
          <Popover.Close>Done</Popover.Close>
        </View>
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
        <Popover.Trigger className="self-start" variant="outline">
          {name}
        </Popover.Trigger>
        <Popover.Content align="start">
          <Popover.Header>
            <Popover.Title>Rename list</Popover.Title>
            <Popover.Description>The name shows in the sidebar.</Popover.Description>
          </Popover.Header>
          <Input accessibilityLabel="Name" onChangeText={setDraft} value={draft} />
          <View className="flex-row justify-end gap-2">
            <Popover.Close variant="ghost">Cancel</Popover.Close>
            <Button
              onPress={() => {
                setName(draft);
                setOpen(false);
              }}
            >
              Save
            </Button>
          </View>
        </Popover.Content>
      </Popover>
    );
  },
};

// No popover taller than the room it has: a native one measures the window, not a frame.
export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Popover">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={PopoverPositionCell}
          cellClassName="p-0"
          cellWidth={288}
          columns={ALIGN_COLUMNS}
          rows={SIDE_ROWS}
        />
      </Story.Section>
      <Story.Section title="Edge cases">
        <View className="gap-3">
          <Text tone="muted" variant="small">
            Text without a space to break at
          </Text>
          <LongWordPopover />
        </View>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
