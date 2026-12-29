import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { RadioGroup, type RadioGroupItemProps } from './RadioGroup';

const meta = {
  component: RadioGroup,
  subcomponents: {
    'RadioGroup.Item': RadioGroup.Item,
  },
  title: 'Forms/RadioGroup',
} satisfies Meta<typeof RadioGroup>;

export default meta;
type RadioSize = NonNullable<RadioGroupItemProps['size']>;
type StoryDefinition = StoryObj<typeof meta>;

const SIZE_ROWS: {
  key: 'invalid' | RadioSize;
  label: string;
}[] = [
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
  { key: 'invalid', label: 'Invalid' },
];

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: Omit<RadioGroupItemProps, 'value'>;
}[] = [
  { key: 'unchecked', label: 'Unchecked', props: {} },
  { key: 'checked', label: 'Checked', props: {} },
  { key: 'focus', label: 'Focus', props: { className: 'pseudo-focus-visible' } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
  {
    key: 'disabled-unchecked',
    label: 'Disabled, unchecked',
    props: { disabled: true, label: 'Disabled' },
  },
];

function RadioStateCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  return (
    <RadioGroup defaultValue={column.key.endsWith('unchecked') ? undefined : 'option'}>
      <RadioGroup.Item
        aria-invalid={row.key === 'invalid' || undefined}
        label={column.label}
        size={row.key === 'invalid' ? 'md' : (row.key as RadioSize)}
        value="option"
        {...column.props}
      />
    </RadioGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <RadioGroup aria-label="Notification channel" defaultValue="email">
      <RadioGroup.Item label="Email" value="email" />
      <RadioGroup.Item label="SMS" value="sms" />
      <RadioGroup.Item disabled label="Push" value="push" />
    </RadioGroup>
  ),
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [plan, setPlan] = React.useState('team');

    return (
      <div className="grid gap-3">
        <RadioGroup aria-label="Plan" onValueChange={setPlan} value={plan}>
          <RadioGroup.Item label="Free" value="free" />
          <RadioGroup.Item label="Team" value="team" />
          <RadioGroup.Item label="Enterprise" value="enterprise" />
        </RadioGroup>
        <Text variant="small">Selected: {plan}</Text>
      </div>
    );
  },
};

/** The field's label names the group, and each item keeps its own. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { channel: '' },
      resolver: zodResolver(z.object({ channel: z.string().min(1, 'Pick a channel.') })),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field
          description="How should we reach you for account alerts?"
          label="Notification channel"
          name="channel"
        >
          <Form.RadioGroup>
            <Form.RadioGroup.Item label="Email" value="email" />
            <Form.RadioGroup.Item label="SMS" value="sms" />
          </Form.RadioGroup>
        </Form.Field>
        <Form.Button type="submit">Save preferences</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="RadioGroup">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={RadioStateCell}
          cellWidth="9rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
      <Story.Section title="Edge cases">
        <RadioGroup aria-label="Plan" className="max-w-60">
          <RadioGroup.Item
            label="A label that wraps keeps its control on its first line"
            value="md"
          />
          <RadioGroup.Item
            label="A label that wraps keeps its control on its first line"
            size="sm"
            value="sm"
          />
        </RadioGroup>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
