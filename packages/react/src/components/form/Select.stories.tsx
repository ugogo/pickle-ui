import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconMoon, IconSun } from '@tabler/icons-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { Select } from './Select';

const meta = {
  component: Select,
  subcomponents: {
    'Select.Content': Select.Content,
    'Select.Group': Select.Group,
    'Select.GroupLabel': Select.GroupLabel,
    'Select.Item': Select.Item,
    'Select.Label': Select.Label,
    'Select.Separator': Select.Separator,
    'Select.Trigger': Select.Trigger,
    'Select.Value': Select.Value,
  },
  title: 'Forms/Select',
} satisfies Meta<typeof Select>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

type ThemeSelectStateProps = {
  disabled?: boolean;
  invalid?: boolean;
  size?: 'lg' | 'md' | 'sm';
  triggerClassName?: string;
  value?: string;
};

// More than fits in the frame, so the popup scrolls.
const QUANTITIES = Array.from({ length: 100 }, (_, index) => String(index + 1));

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: ThemeSelectStateProps;
}[] = [
  { key: 'placeholder', label: 'Placeholder', props: {} },
  { key: 'selected', label: 'Selected', props: { value: 'system' } },
  {
    key: 'hover',
    label: 'Hover',
    props: { triggerClassName: 'pseudo-hover', value: 'system' },
  },
  {
    key: 'focus',
    label: 'Focus',
    props: { triggerClassName: 'pseudo-focus-visible', value: 'system' },
  },
  {
    key: 'disabled',
    label: 'Disabled',
    props: { disabled: true, value: 'system' },
  },
];

const SELECT_ROWS = [
  { key: 'select', label: 'Select' },
  { description: 'aria-invalid', key: 'invalid', label: 'Invalid' },
];

// `item-aligned` places the popup from the window, so a frame can't hold it open.
const POPUP_COLUMNS = [
  { description: 'Every state of an item', key: 'items', label: 'Items' },
  { description: 'Select.GroupLabel and Select.Separator', key: 'groups', label: 'Groups' },
  { description: 'An icon in Select.Item', key: 'icons', label: 'Icons' },
];

const POPUP_ROWS = [{ key: 'open', label: 'Open' }];

const SIZE_COLUMNS: { key: string; label: string; size: 'lg' | 'md' | 'sm' }[] = [
  { key: 'sm', label: 'Small', size: 'sm' },
  { key: 'md', label: 'Medium', size: 'md' },
  { key: 'lg', label: 'Large', size: 'lg' },
];

const SIZE_ROWS = [{ description: 'size on Select.Trigger', key: 'select', label: 'Select' }];

function LongLabelSelect() {
  return (
    // Opens upwards: below the fold, Base UI would flip it out of the frame.
    <Story.Frame className="flex h-40 max-w-xs items-end px-4">
      {(container) => (
        <Select defaultValue="paris" modal={false} open>
          <Select.Trigger aria-label="Time zone">
            <Select.Value />
          </Select.Trigger>
          <Select.Content portalProps={{ container }} side="top">
            <Select.Item value="paris">
              Central European Standard Time, Paris, Madrid, Rome, Berlin
            </Select.Item>
            <Select.Item value="lisbon">Western European Time</Select.Item>
          </Select.Content>
        </Select>
      )}
    </Story.Frame>
  );
}

function LongSelect() {
  return (
    <Story.Frame className="h-80 max-w-md">
      {(container) => (
        <Select defaultValue="50" modal={false} open>
          <Select.Trigger aria-label="Quantity" className="w-44">
            <Select.Value />
          </Select.Trigger>
          <Select.Content portalProps={{ container }}>
            {QUANTITIES.map((quantity) => (
              <Select.Item key={quantity} value={quantity}>
                {quantity}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
      )}
    </Story.Frame>
  );
}

function PopupCell({ column }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="flex h-64 justify-center pt-4">
      {(container) => (
        <Select defaultValue="light" modal={false} open>
          <Select.Trigger aria-label="Theme" className="w-52">
            <Select.Value />
          </Select.Trigger>
          <Select.Content portalProps={{ container }}>
            {column.key === 'items' && (
              <>
                <Select.Item value="light">Light, selected</Select.Item>
                <Select.Item data-highlighted="" value="dark">
                  Dark, highlighted
                </Select.Item>
                <Select.Item disabled value="system">
                  System, disabled
                </Select.Item>
              </>
            )}
            {column.key === 'groups' && (
              <>
                <Select.Group>
                  <Select.GroupLabel>Theme</Select.GroupLabel>
                  <Select.Item value="light">Light</Select.Item>
                  <Select.Item value="dark">Dark</Select.Item>
                </Select.Group>
                <Select.Separator />
                <Select.Group>
                  <Select.GroupLabel>Automatic</Select.GroupLabel>
                  <Select.Item value="system">System</Select.Item>
                </Select.Group>
              </>
            )}
            {column.key === 'icons' && (
              <>
                <Select.Item value="light">
                  <IconSun />
                  Light
                </Select.Item>
                <Select.Item value="dark">
                  <IconMoon />
                  Dark
                </Select.Item>
              </>
            )}
          </Select.Content>
        </Select>
      )}
    </Story.Frame>
  );
}

function SelectMatrixCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return <ThemeSelect {...column.props} invalid={row.key === 'invalid'} />;
}

function SizeCell({ column }: ComponentMatrixCellProps<typeof SIZE_COLUMNS>) {
  return <ThemeSelect size={column.size} value="system" />;
}

function ThemeSelect({ disabled, invalid, size, triggerClassName, value }: ThemeSelectStateProps) {
  return (
    <Select defaultValue={value} disabled={disabled}>
      <Select.Trigger
        aria-invalid={invalid || undefined}
        aria-label="Theme"
        className={triggerClassName}
        size={size}
      >
        <Select.Value placeholder="Theme" />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.GroupLabel>Theme</Select.GroupLabel>
          <Select.Item value="light">Light</Select.Item>
          <Select.Item value="dark">Dark</Select.Item>
          <Select.Item value="system">System</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Select defaultValue="designer">
      <Select.Label>Role</Select.Label>
      <Select.Trigger className="mt-2 w-56">
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.GroupLabel>Product</Select.GroupLabel>
          <Select.Item value="designer">Designer</Select.Item>
          <Select.Item value="engineer">Engineer</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <Select.GroupLabel>Operations</Select.GroupLabel>
          <Select.Item value="manager">Manager</Select.Item>
          <Select.Item value="recruiter">Recruiter</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  ),
};

function RoleItem({ label, value }: { label: string; value: string }) {
  return <Select.Item value={value}>{label}</Select.Item>;
}

/**
 * `Select` reads the trigger's labels from the `Select.Item`s among its children. It can't
 * see the ones inside a component of your own, here `RoleItem`: pass them as `items`, as for a
 * long list.
 */
export const CustomItems: StoryDefinition = {
  render: () => (
    <Select
      defaultValue="engineer"
      items={{ designer: 'Designer', engineer: 'Engineer', manager: 'Manager' }}
    >
      <Select.Trigger aria-label="Role" className="w-56">
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <RoleItem label="Designer" value="designer" />
        <RoleItem label="Engineer" value="engineer" />
        <RoleItem label="Manager" value="manager" />
      </Select.Content>
    </Select>
  ),
};

/** An empty value shows the placeholder. `multiple` holds an array. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { role: '', teams: ['design'] },
      resolver: zodResolver(
        z.object({
          role: z.string().min(1, 'Select a role.'),
          teams: z.array(z.string()).min(1, 'Select at least one team.'),
        }),
      ),
    });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field description="You can change it later." label="Role" name="role">
          <Form.Select>
            <Form.Select.Trigger>
              <Form.Select.Value placeholder="Select a role" />
            </Form.Select.Trigger>
            <Form.Select.Content>
              <Form.Select.Item value="designer">Designer</Form.Select.Item>
              <Form.Select.Item value="engineer">Engineer</Form.Select.Item>
              <Form.Select.Item value="manager">Manager</Form.Select.Item>
            </Form.Select.Content>
          </Form.Select>
        </Form.Field>
        <Form.Field label="Teams" name="teams">
          <Form.Select multiple>
            <Form.Select.Trigger>
              <Form.Select.Value placeholder="Select teams" />
            </Form.Select.Trigger>
            <Form.Select.Content>
              <Form.Select.Item value="design">Design</Form.Select.Item>
              <Form.Select.Item value="platform">Platform</Form.Select.Item>
              <Form.Select.Item value="growth">Growth</Form.Select.Item>
            </Form.Select.Content>
          </Form.Select>
        </Form.Field>
        <Form.Button type="submit">Save</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Select">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={SelectMatrixCell}
          columns={STATE_COLUMNS}
          rows={SELECT_ROWS}
          title="Trigger"
        />
        <Story.Matrix
          Cell={PopupCell}
          cellClassName="p-0"
          cellWidth="15rem"
          columns={POPUP_COLUMNS}
          rows={POPUP_ROWS}
          title="Popup"
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={SizeCell} columns={SIZE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            A list taller than the room it has
          </Text>
          <LongSelect />
        </div>
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            A label wider than the room it has
          </Text>
          <LongLabelSelect />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
