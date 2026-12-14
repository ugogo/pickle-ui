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
  title: 'components/Form/RadioGroup',
} satisfies Meta<typeof RadioGroup>;

export default meta;
type RadioSize = NonNullable<RadioGroupItemProps['size']>;
type StoryDefinition = StoryObj<typeof meta>;

const SIZE_ROWS: {
  key: RadioSize;
  label: string;
}[] = [
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
];

const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { key: 'disabled', label: 'Disabled' },
];

function RadioStateCell({ column, row }: ComponentMatrixCellProps) {
  const value = column.key === 'checked' ? 'option' : undefined;

  return (
    <RadioGroup defaultValue={value}>
      <RadioGroup.Item
        disabled={column.key === 'disabled'}
        label={column.label}
        size={row.key as RadioSize}
        value="option"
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
        <RadioGroup
          aria-label="Plan"
          onValueChange={(next) => setPlan(next as string)}
          value={plan}
        >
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
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="RadioGroup">
      <Story.Section title="Sizes and states">
        <Story.Matrix
          Cell={RadioStateCell}
          cellWidth="9rem"
          columns={STATE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
