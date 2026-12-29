import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconChevronDown, IconGitFork, IconZoomIn, IconZoomOut } from '@tabler/icons-react';

import { cn } from '../lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';
import { Input } from './form/Input';
import { Group } from './Group';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from './helpers/Story';

const meta = {
  component: Group,
  subcomponents: {
    'Group.Separator': Group.Separator,
    'Group.Text': Group.Text,
  },
  title: 'Actions/Group',
} satisfies Meta<typeof Group>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'disabled', label: 'Disabled' },
];

const PATTERN_ROWS = [
  {
    description: 'Icon buttons stacked vertically',
    key: 'vertical',
    label: 'Vertical',
  },
  {
    description: 'Action button with an icon button',
    key: 'split',
    label: 'Split button',
  },
  {
    description: 'Adjacent inputs with separator',
    key: 'two-inputs',
    label: 'Two inputs',
  },
  {
    description: 'Input between a prefix and a button',
    key: 'with-text',
    label: 'With text',
  },
  {
    description: 'The prefix takes the height of the field',
    key: 'with-text-lg',
    label: 'With text, large',
  },
];

function GroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const isDisabled = column.key === 'disabled';

  if (row.key === 'vertical') {
    return (
      <Group aria-label="Zoom controls" orientation="vertical">
        <Button aria-label="Zoom in" size="icon" variant="outline">
          <Button.Icon icon={IconZoomIn} />
        </Button>
        <Group.Separator orientation="horizontal" />
        <Button aria-label="Zoom out" disabled={isDisabled} size="icon" variant="outline">
          <Button.Icon icon={IconZoomOut} />
        </Button>
      </Group>
    );
  }

  if (row.key === 'split') {
    return (
      <Group aria-label="Repository actions">
        <Button disabled={isDisabled} variant="outline">
          <Button.Icon icon={IconGitFork} />
          Fork
          <Badge variant="secondary">48</Badge>
        </Button>
        <Group.Separator />
        <Button aria-label="Fork options" size="icon" variant="outline">
          <Button.Icon icon={IconChevronDown} />
        </Button>
      </Group>
    );
  }

  if (row.key === 'with-text' || row.key === 'with-text-lg') {
    const size = row.key === 'with-text-lg' ? 'lg' : 'md';

    return (
      <Group aria-label="Website" className="w-full max-w-xs">
        <Group.Text>https://</Group.Text>
        <Group.Separator />
        <Input aria-label="Domain" disabled={isDisabled} placeholder="example.com" size={size} />
        <Group.Separator />
        <Button disabled={isDisabled} size={size} variant="outline">
          Visit
        </Button>
      </Group>
    );
  }

  return (
    <Group aria-label="Full name" className="w-full max-w-xs">
      <Input aria-label="First name" placeholder="First name" />
      <Group.Separator />
      <Input aria-label="Last name" disabled={isDisabled} placeholder="Last name" />
    </Group>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Group aria-label="Pagination">
      <Button variant="outline">Previous</Button>
      <Group.Separator />
      <Button variant="outline">Next</Button>
    </Group>
  ),
};

/** `Group.Text` is a label that takes the look of a control. */
export const WithInput: StoryDefinition = {
  render: () => (
    <Group aria-label="Website" className="w-full max-w-xs">
      <Group.Text>https://</Group.Text>
      <Group.Separator />
      <Input aria-label="Domain" placeholder="example.com" />
      <Group.Separator />
      <Button variant="outline">Visit</Button>
    </Group>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Group">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={GroupMatrixCell}
          cellClassName="justify-start"
          cellWidth="18rem"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <Story.Anatomy
          legend={[
            {
              description:
                'Grouped buttons keep the 44px touch height but drop the 44px width along the group, so neighbors never share a hit area. Drawn here on any pointer.',
              swatchClassName: hitAreaClassName,
              title: 'Touch hit area',
            },
          ]}
        >
          <Group
            aria-label="Zoom controls"
            className={cn(
              '*:after:absolute *:after:size-full *:after:min-h-11 *:after:rounded-md',
              '*:after:bg-fuchsia-500/15 *:after:outline *:after:outline-fuchsia-500/50',
              '*:after:outline-dashed',
            )}
          >
            <Button aria-label="Zoom out" size="icon-sm" variant="outline">
              <Button.Icon icon={IconZoomOut} />
            </Button>
            <Button aria-label="Zoom in" size="icon-sm" variant="outline">
              <Button.Icon icon={IconZoomIn} />
            </Button>
          </Group>
          <Group
            aria-label="Zoom controls"
            className={cn(
              '*:after:absolute *:after:size-full *:after:min-w-11 *:after:rounded-md',
              '*:after:bg-fuchsia-500/15 *:after:outline *:after:outline-fuchsia-500/50',
              '*:after:outline-dashed',
            )}
            orientation="vertical"
          >
            <Button aria-label="Zoom in" size="icon-sm" variant="outline">
              <Button.Icon icon={IconZoomIn} />
            </Button>
            <Button aria-label="Zoom out" size="icon-sm" variant="outline">
              <Button.Icon icon={IconZoomOut} />
            </Button>
          </Group>
        </Story.Anatomy>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
