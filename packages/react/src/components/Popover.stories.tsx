import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button, type ButtonProps } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Popover } from './Popover';
import { Text } from './Text';

const meta = {
  component: Popover,
  parameters: {
    layout: 'fullscreen',
  },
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

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-6xl" title="Popover">
      <Story.Section title="Alignment and trigger styles">
        <Story.Matrix Cell={PopoverMatrixCell} columns={TRIGGER_COLUMNS} rows={ALIGN_ROWS} />
      </Story.Section>
      <Story.Section title="Taller than the screen">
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
      </Story.Section>
    </Story.Layout>
  ),
};
