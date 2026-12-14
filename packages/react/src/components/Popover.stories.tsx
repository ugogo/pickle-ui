import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Button, type ButtonProps } from './Button';
import { Input } from './form/Input';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Popover } from './Popover';
import { Text } from './Text';

const meta = {
  component: Popover,
  title: 'components/Popover',
} satisfies Meta<typeof Popover>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_ROWS = [
  { key: 'start', label: 'Start align' },
  { key: 'center', label: 'Center align' },
  { key: 'end', label: 'End align' },
];

const TRIGGER_COLUMNS: {
  key: NonNullable<ButtonProps['variant']>;
  label: string;
}[] = [
  { key: 'default', label: 'Default trigger' },
  { key: 'outline', label: 'Outline trigger' },
  { key: 'ghost', label: 'Ghost trigger' },
];

function PopoverMatrixCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Popover>
      <Popover.Trigger
        render={<Button variant={column.key as NonNullable<ButtonProps['variant']>} />}
      >
        Open
      </Popover.Trigger>
      <Popover.Content align={row.key as 'center' | 'end' | 'start'}>
        <Popover.Header>
          <Popover.Title>{row.label}</Popover.Title>
          <Popover.Description>
            Contextual content keeps the same spacing, radius, and border treatment across trigger
            styles.
          </Popover.Description>
        </Popover.Header>
        <div className="flex justify-end gap-2">
          <Popover.Close render={<Button variant="ghost" />}>Cancel</Popover.Close>
          <Popover.Close render={<Button />}>Apply</Popover.Close>
        </div>
      </Popover.Content>
    </Popover>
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
    const [open, setOpen] = React.useState(false);
    const [name, setName] = React.useState('Weeknights');
    const [draft, setDraft] = React.useState(name);

    return (
      <Popover
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setDraft(name);
        }}
        open={open}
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Popover">
      <Story.Section title="Alignment and trigger styles">
        <Story.Matrix Cell={PopoverMatrixCell} columns={TRIGGER_COLUMNS} rows={ALIGN_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <div className="grid justify-items-start gap-3">
          <Text tone="muted" variant="small">
            Taller than the screen
          </Text>
          <Popover>
            <Popover.Trigger render={<Button variant="outline" />}>Changelog</Popover.Trigger>
            <Popover.Content>
              <Popover.Header>
                <Popover.Title>Changelog</Popover.Title>
                <Popover.Description>The content scrolls inside the popover.</Popover.Description>
              </Popover.Header>
              {Array.from({ length: 30 }, (_, index) => (
                <Text key={index}>Version 1.{30 - index}.0 fixes a bug.</Text>
              ))}
            </Popover.Content>
          </Popover>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
