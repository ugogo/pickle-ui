import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconChevronDown, IconGitFork, IconZoomIn, IconZoomOut } from '@tabler/icons-react';

import { cn } from '../lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { Autocomplete } from './form/autocomplete';
import { Input, type InputProps } from './form/input';
import { Group } from './group';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from './helpers/story';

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

const BUTTON_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'disabled', label: 'Disabled' },
];

const BUTTON_ROWS = [
  {
    key: 'vertical',
    label: 'Vertical',
  },
  {
    key: 'split',
    label: 'Split button',
  },
];

const FIELD_COLUMNS: { key: string; label: string; props: InputProps }[] = [
  { key: 'default', label: 'Default', props: {} },
  { key: 'focus', label: 'Focus', props: { className: 'pseudo-focus-visible' } },
  { key: 'invalid', label: 'Invalid', props: { 'aria-invalid': true } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const FIELD_ROWS = [
  {
    key: 'two-inputs',
    label: 'Two inputs',
  },
  {
    key: 'with-text',
    label: 'With text',
  },
  {
    key: 'with-text-lg',
    label: 'With text, large',
  },
  { key: 'autocomplete', label: 'Autocomplete' },
];

function ButtonsCell({ column, row }: ComponentMatrixCellProps) {
  const isDisabled = column.key === 'disabled';

  if (row.key === 'vertical') {
    return (
      <Group aria-label="Zoom controls" orientation="vertical">
        <Button aria-label="Zoom in" size="icon" variant="outline">
          <Button.Icon icon={IconZoomIn} />
        </Button>
        <Group.Separator />
        <Button aria-label="Zoom out" disabled={isDisabled} size="icon" variant="outline">
          <Button.Icon icon={IconZoomOut} />
        </Button>
      </Group>
    );
  }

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

function FieldsCell({ column, row }: ComponentMatrixCellProps<typeof FIELD_COLUMNS>) {
  const { props } = column;

  if (row.key === 'two-inputs') {
    return (
      <Group aria-label="Full name" className="w-full">
        <Input aria-label="First name" placeholder="First name" />
        <Group.Separator />
        <Input aria-label="Last name" placeholder="Last name" {...props} />
      </Group>
    );
  }

  if (row.key === 'autocomplete') {
    return (
      <Group aria-label="Search" className="w-full">
        <Group.Text>In</Group.Text>
        <Group.Separator />
        <Autocomplete>
          <Autocomplete.Input aria-label="Repository" placeholder="pickle-ui" {...props} />
        </Autocomplete>
        <Group.Separator />
        <Button disabled={column.key === 'disabled'} variant="outline">
          Search
        </Button>
      </Group>
    );
  }

  const size = row.key === 'with-text-lg' ? 'lg' : 'md';

  return (
    <Group aria-label="Username" className="w-full">
      <Group.Text>@</Group.Text>
      <Group.Separator />
      <Input aria-label="Username" placeholder="ada" size={size} {...props} />
      <Group.Separator />
      <Button disabled={column.key === 'disabled'} size={size} variant="outline">
        Save
      </Button>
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
    <Story.Layout className="max-w-6xl" title="Group">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ButtonsCell}
          cellClassName="justify-start"
          cellWidth="14rem"
          columns={BUTTON_COLUMNS}
          rows={BUTTON_ROWS}
          title="Buttons"
        />
        <Story.Matrix
          Cell={FieldsCell}
          cellWidth="14rem"
          columns={FIELD_COLUMNS}
          rows={FIELD_ROWS}
          title="Fields"
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        {/* A grouped button drops the 44px along the group, so neighbors never share a hit area. */}
        <Story.Anatomy
          legend={[
            {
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
