import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconChevronDown, IconGitFork, IconZoomIn, IconZoomOut } from '@tabler/icons-react';

import { cn } from '../lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';
import { Input } from './form/Input';
import { Group } from './Group';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from './helpers/Story';
import { Popover } from './Popover';

const meta = {
  component: Group,
  title: 'components/Group',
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
    description: 'Action button with popover trigger',
    key: 'with-popup',
    label: 'With popup',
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
];

function GroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const disabled = column.key === 'disabled';

  if (row.key === 'vertical') {
    return (
      <Group aria-label="Zoom controls" orientation="vertical">
        <Button aria-label="Zoom in" size="icon" variant="outline">
          <IconZoomIn aria-hidden="true" stroke={2} />
        </Button>
        <Group.Separator orientation="horizontal" />
        <Button aria-label="Zoom out" disabled={disabled} size="icon" variant="outline">
          <IconZoomOut aria-hidden="true" stroke={2} />
        </Button>
      </Group>
    );
  }

  if (row.key === 'with-popup') {
    return (
      <Group aria-label="Repository actions">
        <Button disabled={disabled} variant="outline">
          <IconGitFork aria-hidden="true" stroke={2} />
          Fork
          <Badge variant="secondary">48</Badge>
        </Button>
        <Group.Separator />
        <Popover>
          <Popover.Trigger
            render={<Button aria-label="Fork options" size="icon" variant="outline" />}
          >
            <IconChevronDown aria-hidden="true" stroke={2} />
          </Popover.Trigger>
          <Popover.Content align="end" className="w-64">
            <Popover.Header>
              <Popover.Title>Existing forks</Popover.Title>
              <Popover.Description>
                You do not have any forks of this repository.
              </Popover.Description>
            </Popover.Header>
          </Popover.Content>
        </Popover>
      </Group>
    );
  }

  if (row.key === 'with-text') {
    return (
      <Group aria-label="Website" className="w-full max-w-xs">
        <Group.Text>https://</Group.Text>
        <Group.Separator />
        <Input aria-label="Domain" disabled={disabled} placeholder="example.com" />
        <Group.Separator />
        <Button disabled={disabled} variant="outline">
          Visit
        </Button>
      </Group>
    );
  }

  return (
    <Group aria-label="Full name" className="w-full max-w-xs">
      <Input aria-label="First name" placeholder="First name" />
      <Group.Separator />
      <Input aria-label="Last name" disabled={disabled} placeholder="Last name" />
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

/** A vertical group takes horizontal separators. */
export const Vertical: StoryDefinition = {
  render: () => (
    <Group aria-label="Zoom controls" orientation="vertical">
      <Button aria-label="Zoom in" size="icon" variant="outline">
        <IconZoomIn aria-hidden="true" stroke={2} />
      </Button>
      <Group.Separator orientation="horizontal" />
      <Button aria-label="Zoom out" size="icon" variant="outline">
        <IconZoomOut aria-hidden="true" stroke={2} />
      </Button>
    </Group>
  ),
};

export const WithPopup: StoryDefinition = {
  render: () => (
    <Group aria-label="Repository actions">
      <Button variant="outline">
        <IconGitFork aria-hidden="true" stroke={2} />
        Fork
        <Badge variant="secondary">48</Badge>
      </Button>
      <Group.Separator />
      <Popover>
        <Popover.Trigger
          render={<Button aria-label="Fork options" size="icon" variant="outline" />}
        >
          <IconChevronDown aria-hidden="true" stroke={2} />
        </Popover.Trigger>
        <Popover.Content align="end" className="w-64">
          <Popover.Header>
            <Popover.Title>Existing forks</Popover.Title>
            <Popover.Description>You do not have any forks of this repository.</Popover.Description>
          </Popover.Header>
        </Popover.Content>
      </Popover>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Group">
      <Story.Section title="Patterns and states">
        <Story.Matrix
          Cell={GroupMatrixCell}
          cellClassName="justify-start"
          cellWidth="18rem"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>

      <Story.Section title="Anatomy">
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
              <IconZoomOut aria-hidden="true" stroke={2} />
            </Button>
            <Button aria-label="Zoom in" size="icon-sm" variant="outline">
              <IconZoomIn aria-hidden="true" stroke={2} />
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
              <IconZoomIn aria-hidden="true" stroke={2} />
            </Button>
            <Button aria-label="Zoom out" size="icon-sm" variant="outline">
              <IconZoomOut aria-hidden="true" stroke={2} />
            </Button>
          </Group>
        </Story.Anatomy>
      </Story.Section>
    </Story.Layout>
  ),
};
