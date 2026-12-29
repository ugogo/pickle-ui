import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
import { Text } from '../Text';
import { Checkbox, type CheckboxProps } from './Checkbox';
import { Form } from './Form';

const meta = {
  component: Checkbox,
  title: 'Forms/Checkbox',
} satisfies Meta<typeof Checkbox>;

export default meta;
type CheckboxSize = NonNullable<CheckboxProps['size']>;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: Partial<CheckboxProps>;
}[] = [
  { key: 'unchecked', label: 'Unchecked', props: {} },
  { key: 'checked', label: 'Checked', props: { defaultChecked: true } },
  { key: 'indeterminate', label: 'Mixed', props: { indeterminate: true } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const CONTENT_ROWS = [
  { description: 'size="sm"', key: 'sm', label: 'Small' },
  { description: 'size="md", the default', key: 'md', label: 'Medium' },
  { description: 'At the default size', key: 'label', label: 'With a label' },
  { description: 'At the default size', key: 'invalid', label: 'Invalid' },
];

function CheckboxCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  if (row.key === 'label') {
    return <Checkbox label="Accept terms" {...column.props} />;
  }

  const isInvalid = row.key === 'invalid';

  return (
    // As wide as the box, which aligns itself to the start, so the cell centers it.
    <View>
      <Checkbox
        accessibilityLabel={`${row.label} ${column.label}`}
        invalid={isInvalid}
        size={isInvalid ? 'md' : (row.key as CheckboxSize)}
        {...column.props}
      />
    </View>
  );
}

export const Default: StoryDefinition = {
  args: { label: 'Accept terms' },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [isChecked, setChecked] = React.useState(true);

    return (
      <YStack gap={3}>
        <Checkbox checked={isChecked} label="Email me a receipt" onCheckedChange={setChecked} />
        <Text variant="small">Receipt: {isChecked ? 'on' : 'off'}</Text>
      </YStack>
    );
  },
};

/** The field takes the `name`. The checkbox keeps its own label, so the field has none. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { terms: false },
      resolver: zodResolver(
        z.object({
          terms: z.boolean().refine(Boolean, 'Accept the terms to continue.'),
        }),
      ),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field name="terms">
          <Form.Checkbox label="I agree to the terms of service" />
        </Form.Field>
        <Form.Button className="self-start">Create account</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Checkbox">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={CheckboxCell} columns={STATE_COLUMNS} rows={CONTENT_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <YStack className="max-w-60" gap={3}>
          <Checkbox label="A label that wraps keeps its control on its first line" />
          <Checkbox label="A label that wraps keeps its control on its first line" size="sm" />
        </YStack>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
