import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import * as React from 'react';
import { useForm } from 'react-hook-form';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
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

const SIZE_ROWS: { key: 'invalid' | RadioSize; label: string }[] = [
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
  { key: 'invalid', label: 'Invalid' },
];

const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { key: 'disabled', label: 'Disabled' },
];

function RadioStateCell({ column, row }: ComponentMatrixCellProps) {
  const isInvalid = row.key === 'invalid';

  return (
    <RadioGroup defaultValue={column.key === 'checked' ? 'option' : undefined} invalid={isInvalid}>
      <RadioGroup.Item
        disabled={column.key === 'disabled'}
        label={column.label}
        size={isInvalid ? 'md' : (row.key as RadioSize)}
        value="option"
      />
    </RadioGroup>
  );
}

/** Outside a `Form.Field`, an `accessibilityLabel` names the group. */
export const Default: StoryDefinition = {
  render: () => (
    <RadioGroup accessibilityLabel="Notifications" defaultValue="email">
      <RadioGroup.Item label="Email" value="email" />
      <RadioGroup.Item label="SMS" value="sms" />
      <RadioGroup.Item disabled label="Push" value="push" />
    </RadioGroup>
  ),
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [channel, setChannel] = React.useState('email');

    return (
      <YStack gap={3}>
        <RadioGroup accessibilityLabel="Notifications" onValueChange={setChannel} value={channel}>
          <RadioGroup.Item label="Email" value="email" />
          <RadioGroup.Item label="SMS" value="sms" />
        </RadioGroup>
        <Text tone="muted">Alerts go to your {channel === 'email' ? 'inbox' : 'phone'}.</Text>
      </YStack>
    );
  },
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({ defaultValues: { channel: 'email' } });
    const [saved, setSaved] = React.useState('');

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => setSaved(values.channel)}>
        <Form.Field
          description="How should we reach you for account alerts?"
          label="Notification channel"
          name="channel"
        >
          <Form.RadioGroup>
            <Form.RadioGroup.Item label="Email" value="email" />
            <Form.RadioGroup.Item label="SMS" value="sms" />
            <Form.RadioGroup.Item disabled label="Push (coming soon)" value="push" />
          </Form.RadioGroup>
        </Form.Field>
        <Form.Button>Save</Form.Button>
        {saved ? <Text tone="muted">Alerts will be sent by {saved}.</Text> : null}
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="RadioGroup">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={RadioStateCell} columns={STATE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <RadioGroup accessibilityLabel="Plan" className="max-w-60">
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
