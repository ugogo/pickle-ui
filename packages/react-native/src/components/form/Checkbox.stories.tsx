import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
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
  { description: 'Medium, pressed by its label too', key: 'label', label: 'With a label' },
  { description: 'invalid, at the default size', key: 'invalid', label: 'Invalid' },
];

function CheckboxCell({ column, row }: ComponentMatrixCellProps<typeof STATE_COLUMNS>) {
  if (row.key === 'label') {
    return <Checkbox label="Accept terms" {...column.props} />;
  }

  const isInvalid = row.key === 'invalid';

  return (
    <Checkbox
      accessibilityLabel={`${row.label} ${column.label}`}
      invalid={isInvalid}
      size={isInvalid ? 'md' : (row.key as CheckboxSize)}
      {...column.props}
    />
  );
}

export const Default: StoryDefinition = {
  args: { label: 'Accept terms' },
};

/** A parent checkbox holds the state of its group: native has no `CheckboxGroup`. */
export const Controlled: StoryDefinition = {
  render: () => {
    const lists = ['Groceries', 'Chores', 'Calendar'];
    const [shared, setShared] = React.useState(['Groceries']);

    return (
      <YStack gap={3}>
        <Checkbox
          checked={shared.length === lists.length}
          indeterminate={shared.length > 0 && shared.length < lists.length}
          label="Share all lists"
          onCheckedChange={(checked) => setShared(checked ? lists : [])}
        />
        <YStack className="ps-6" gap={3}>
          {lists.map((list) => (
            <Checkbox
              checked={shared.includes(list)}
              key={list}
              label={list}
              onCheckedChange={(checked) =>
                setShared(checked ? [...shared, list] : shared.filter((name) => name !== list))
              }
            />
          ))}
        </YStack>
      </YStack>
    );
  },
};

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
    const [isAccepted, setAccepted] = React.useState(false);

    return (
      <Form className="max-w-md" form={form} onSubmit={() => setAccepted(true)}>
        <Form.Field name="terms">
          <Form.Checkbox label="I agree to the terms of service" />
        </Form.Field>
        <Form.Button>Continue</Form.Button>
        {isAccepted ? <Text tone="muted">Terms accepted.</Text> : null}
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
