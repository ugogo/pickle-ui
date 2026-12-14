import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { cn } from '../../lib/utils';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { Select } from './Select';

const meta = {
  component: Select,
  title: 'components/Form/Select',
} satisfies Meta<typeof Select>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

type ThemeSelectStateProps = {
  disabled?: boolean;
  invalid?: boolean;
  triggerClassName?: string;
  value?: string;
};

// More than fits on screen, so the popup shows its scroll arrows.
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
  {
    key: 'invalid',
    label: 'Invalid',
    props: { invalid: true, value: 'system' },
  },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((state) => [state.key, state.props]),
) as Record<string, ThemeSelectStateProps>;

function SelectMatrixCell({ column }: ComponentMatrixCellProps) {
  return <ThemeSelect {...STATE_PROPS[column.key]} />;
}

function ThemeSelect({ disabled, invalid, triggerClassName, value }: ThemeSelectStateProps) {
  return (
    <Select defaultValue={value} disabled={disabled}>
      <Select.Label className="sr-only">Theme</Select.Label>
      <Select.Trigger aria-invalid={invalid || undefined} className={cn('w-44', triggerClassName)}>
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
 * see the ones inside a component of your own, here `RoleItem`: pass them as `items`.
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Select">
      <Story.Section title="States">
        <Story.Matrix
          Cell={SelectMatrixCell}
          columns={STATE_COLUMNS}
          rows={[{ key: 'select', label: 'Select' }]}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            A list taller than the screen, opened over the trigger
          </Text>
          <Select defaultValue="50">
            <Select.Trigger aria-label="Quantity" className="w-44">
              <Select.Value />
            </Select.Trigger>
            <Select.Content position="item-aligned">
              {QUANTITIES.map((quantity) => (
                <Select.Item key={quantity} value={quantity}>
                  {quantity}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
