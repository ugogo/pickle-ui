import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { Badge } from '../Badge';
import { Button } from '../Button';
import { type LayoutAlign, type LayoutGap, type LayoutJustify } from '../helpers/layout';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Flex, type FlexProps } from './Flex';

const meta = {
  component: Flex,
  title: 'components/Layout/Flex',
} satisfies Meta<typeof Flex>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ALIGN_ROWS: { description: string; key: LayoutAlign; label: string }[] = [
  { description: 'align="start"', key: 'start', label: 'Start' },
  { description: 'align="center"', key: 'center', label: 'Center' },
  { description: 'align="end"', key: 'end', label: 'End' },
  { description: 'align="stretch"', key: 'stretch', label: 'Stretch' },
];

const JUSTIFY_COLUMNS: {
  description: string;
  key: LayoutJustify;
  label: string;
}[] = [
  { description: 'justify="start"', key: 'start', label: 'Start' },
  { description: 'justify="center"', key: 'center', label: 'Center' },
  { description: 'justify="end"', key: 'end', label: 'End' },
  { description: 'justify="between"', key: 'between', label: 'Between' },
  { description: 'justify="around"', key: 'around', label: 'Around' },
  { description: 'justify="evenly"', key: 'evenly', label: 'Evenly' },
];

// The keys are the `gap` values, on the 4px spacing scale.
const GAP_COLUMNS = [
  { description: '0px', key: '0', label: '0' },
  { description: '4px', key: '1', label: '1' },
  { description: '8px', key: '2', label: '2' },
  { description: '16px', key: '4', label: '4' },
  { description: '32px', key: '8', label: '8' },
];

const DIRECTION_ROWS: {
  description: string;
  key: NonNullable<FlexProps['direction']>;
  label: string;
}[] = [
  { description: 'direction="row", the default', key: 'row', label: 'Row' },
  { description: 'direction="row-reverse"', key: 'row-reverse', label: 'Row reverse' },
  { description: 'direction="column"', key: 'column', label: 'Column' },
  {
    description: 'direction="column-reverse"',
    key: 'column-reverse',
    label: 'Column reverse',
  },
];

function AlignCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Flex
      align={row.key as LayoutAlign}
      className="border-border h-28 rounded-md border border-dashed p-2"
      gap={1}
      justify={column.key as LayoutJustify}
    >
      <Story.Item className="px-2 py-1">1</Story.Item>
      <Story.Item className="px-2 py-2.5">2</Story.Item>
      <Story.Item className="px-2 py-4">3</Story.Item>
    </Flex>
  );
}

function GapCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Flex
      direction={row.key as NonNullable<FlexProps['direction']>}
      gap={Number(column.key) as LayoutGap}
    >
      <Story.Item className="px-2 py-1">1</Story.Item>
      <Story.Item className="px-2 py-1">2</Story.Item>
      <Story.Item className="px-2 py-1">3</Story.Item>
    </Flex>
  );
}

export const Default: StoryDefinition = {
  args: {
    align: 'center',
    children: (
      <>
        <Text className="flex-1" variant="h4">
          Team members
        </Text>
        <Button size="sm" variant="outline">
          Invite
        </Button>
      </>
    ),
    gap: 3,
  },
};

export const Column: StoryDefinition = {
  render: () => (
    <Flex direction="column" gap={1}>
      <Text variant="h4">Ada Lovelace</Text>
      <Text tone="muted">ada@example.com</Text>
      <Badge className="mt-1" variant="secondary">
        Admin
      </Badge>
    </Flex>
  ),
};

export const Wrap: StoryDefinition = {
  render: () => (
    <Flex className="max-w-64" gap={2} wrap="wrap">
      {['Design', 'Engineering', 'Marketing', 'Sales', 'Support', 'Finance'].map((team) => (
        <Badge key={team} variant="secondary">
          {team}
        </Badge>
      ))}
    </Flex>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Flex">
      <Story.Section title="Alignment and distribution">
        <Story.Matrix
          Cell={AlignCell}
          cellClassName="items-stretch"
          columns={JUSTIFY_COLUMNS}
          rows={ALIGN_ROWS}
        />
      </Story.Section>

      <Story.Section title="Direction and gap">
        <Story.Matrix Cell={GapCell} columns={GAP_COLUMNS} rows={DIRECTION_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
};
