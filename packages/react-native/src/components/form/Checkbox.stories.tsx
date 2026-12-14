import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { YStack } from '../YStack';
import { Checkbox, type CheckboxProps } from './Checkbox';
import { Form } from './Form';

const meta = {
  component: Checkbox,
  title: 'components/Form/Checkbox',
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
  {
    key: 'invalid',
    label: 'Invalid',
    props: { defaultChecked: true, invalid: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
];

const SIZE_ROWS: { key: CheckboxSize; label: string }[] = [
  { key: 'md', label: 'Medium' },
  { key: 'sm', label: 'Small' },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((state) => [state.key, state.props]),
) as Record<string, Partial<CheckboxProps>>;

function CheckboxStateCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Checkbox
      accessibilityLabel={`${row.label} ${column.label}`}
      size={row.key as CheckboxSize}
      {...STATE_PROPS[column.key]}
    />
  );
}

export const Default: StoryDefinition = {
  args: { label: 'Accept terms' },
};

export const Controlled: StoryDefinition = {
  render: () => {
    const [subscribed, setSubscribed] = React.useState(false);

    return (
      <YStack gap={3}>
        <Checkbox
          checked={subscribed}
          label="Email me product updates"
          onCheckedChange={setSubscribed}
        />
        <Text tone="muted">{subscribed ? 'Subscribed' : 'Not subscribed'}</Text>
      </YStack>
    );
  },
};

/** `indeterminate` shows a minus while only some of the group is checked. */
export const Indeterminate: StoryDefinition = {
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
    const [accepted, setAccepted] = React.useState(false);

    return (
      <Form className="max-w-md" form={form} onSubmit={() => setAccepted(true)}>
        <Form.Field name="terms">
          <Form.Checkbox label="I agree to the terms of service" />
        </Form.Field>
        <Form.Button>Continue</Form.Button>
        {accepted ? <Text tone="muted">Terms accepted.</Text> : null}
      </Form>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Checkbox">
      <Story.Section title="Sizes and states">
        <Story.Matrix Cell={CheckboxStateCell} columns={STATE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>

      <Story.Section title="Label">
        <YStack gap={3}>
          <Checkbox label="Accept terms" />
          <Checkbox disabled label="Disabled" />
        </YStack>
      </Story.Section>
    </Story.Layout>
  ),
};
