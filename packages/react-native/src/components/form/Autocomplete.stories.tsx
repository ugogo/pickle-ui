import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { PortalHost } from '../PortalHost';
import { Autocomplete } from './Autocomplete';
import { Form } from './Form';

const meta = {
  component: Autocomplete,
  subcomponents: {
    'Autocomplete.Collection': Autocomplete.Collection,
    'Autocomplete.Content': Autocomplete.Content,
    'Autocomplete.Empty': Autocomplete.Empty,
    'Autocomplete.Group': Autocomplete.Group,
    'Autocomplete.GroupLabel': Autocomplete.GroupLabel,
    'Autocomplete.Input': Autocomplete.Input,
    'Autocomplete.Item': Autocomplete.Item,
    'Autocomplete.List': Autocomplete.List,
    'Autocomplete.Separator': Autocomplete.Separator,
    'Autocomplete.Status': Autocomplete.Status,
  },
  title: 'Forms/Autocomplete',
} satisfies Meta<typeof Autocomplete>;

export default meta;

type FruitAutocompleteProps = {
  clearable: boolean;
  disabled?: boolean;
  filled?: boolean;
  focus?: boolean;
  invalid?: boolean;
  size?: 'lg' | 'md' | 'sm';
};
type StoryDefinition = StoryObj<typeof meta>;

const FRUITS = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Peach', 'Pear'];

const STATE_COLUMNS: { key: string; label: string; props: Partial<FruitAutocompleteProps> }[] = [
  { key: 'placeholder', label: 'Placeholder', props: {} },
  { key: 'filled', label: 'Filled', props: { filled: true } },
  { key: 'focus', label: 'Focus', props: { filled: true, focus: true } },
  { key: 'disabled', label: 'Disabled', props: { disabled: true, filled: true } },
  { key: 'invalid', label: 'Invalid', props: { filled: true, invalid: true } },
];

const INPUT_ROWS = [
  { clearable: false, description: 'Autocomplete.Input', key: 'default', label: 'Default' },
  { clearable: true, description: 'showClear', key: 'clearable', label: 'Clearable' },
];

const SIZE_COLUMNS: { description: string; key: 'lg' | 'md' | 'sm'; label: string }[] = [
  { description: '28px', key: 'sm', label: 'Small' },
  { description: '32px, the default', key: 'md', label: 'Medium' },
  { description: '36px', key: 'lg', label: 'Large' },
];

const POPUP_COLUMNS = [
  { description: 'Autocomplete.List', key: 'list', label: 'Suggestions', text: 'p' },
  { description: 'Autocomplete.Status', key: 'status', label: 'Status', text: 'an' },
  { description: 'Autocomplete.Empty', key: 'empty', label: 'No match', text: 'Walnut' },
];

const POPUP_ROWS = [{ key: 'open', label: 'Open' }];

function FruitAutocomplete({
  clearable,
  disabled,
  filled,
  focus,
  invalid,
  size,
}: FruitAutocompleteProps) {
  return (
    <Autocomplete defaultValue={filled ? 'Apple' : ''} disabled={disabled} items={FRUITS}>
      <Autocomplete.Input
        accessibilityLabel="Fruit"
        className={focus ? 'pseudo-focus-all' : undefined}
        invalid={invalid}
        placeholder="Type a fruit"
        showClear={clearable}
        size={size}
      />
    </Autocomplete>
  );
}

/** A host of its own keeps the open popup in the cell. */
function PopupCell({ column: { key, text } }: ComponentMatrixCellProps<typeof POPUP_COLUMNS>) {
  const hostName = React.useId();

  return (
    <View className="h-72 w-full p-4">
      <Autocomplete defaultValue={text} items={FRUITS} open>
        <Autocomplete.Input accessibilityLabel="Fruit" />
        <Autocomplete.Content portalProps={{ hostName }}>
          {key === 'status' ? <Autocomplete.Status>2 suggestions</Autocomplete.Status> : null}
          <Autocomplete.Empty>No suggestion.</Autocomplete.Empty>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item key={fruit} value={fruit}>
                {fruit}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>
      <PortalHost name={hostName} />
    </View>
  );
}

function SizeCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof SIZE_COLUMNS, typeof INPUT_ROWS>) {
  return <FruitAutocomplete clearable={row.clearable} filled size={column.key} />;
}

function StateCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof STATE_COLUMNS, typeof INPUT_ROWS>) {
  return <FruitAutocomplete {...column.props} clearable={row.clearable} />;
}

/** Without `Autocomplete.Empty`, text that matches nothing shows no popup. */
export const Default: StoryDefinition = {
  render: () => (
    <Autocomplete items={['Apple', 'Banana', 'Cherry', 'Mango', 'Orange', 'Pear']}>
      <Autocomplete.Input
        accessibilityLabel="Fruit"
        className="max-w-xs"
        placeholder="Type a fruit"
        showClear
      />
      <Autocomplete.Content>
        <Autocomplete.Empty>No suggestion.</Autocomplete.Empty>
        <Autocomplete.List>
          {(fruit: string) => (
            <Autocomplete.Item key={fruit} value={fruit}>
              {fruit}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete>
  ),
};

/** Grouped `items` hold their own `items`, which `Autocomplete.Collection` draws. */
export const Grouped: StoryDefinition = {
  render: () => (
    <Autocomplete
      items={[
        { items: ['Apple', 'Banana', 'Cherry'], value: 'Fruits' },
        { items: ['Carrot', 'Leek', 'Spinach'], value: 'Vegetables' },
      ]}
    >
      <Autocomplete.Input
        accessibilityLabel="Produce"
        className="max-w-xs"
        placeholder="Search produce…"
      />
      <Autocomplete.Content>
        <Autocomplete.List>
          {(group: { items: string[]; value: string }, index: number) => (
            <Autocomplete.Group items={group.items} key={group.value}>
              {index > 0 ? <Autocomplete.Separator /> : null}
              <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
              <Autocomplete.Collection>
                {(item: string) => (
                  <Autocomplete.Item key={item} value={item}>
                    {item}
                  </Autocomplete.Item>
                )}
              </Autocomplete.Collection>
            </Autocomplete.Group>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete>
  ),
};

export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { city: '' },
      resolver: zodResolver(z.object({ city: z.string().trim().min(1, 'Enter your city.') })),
    });

    return (
      <Form className="max-w-xs" form={form} onSubmit={() => {}}>
        <Form.Field description="Pick a suggestion or type any city." label="City" name="city">
          <Form.Autocomplete items={['Amsterdam', 'Berlin', 'Lisbon', 'London', 'Paris', 'Rome']}>
            <Form.Autocomplete.Input />
            <Form.Autocomplete.Content>
              <Form.Autocomplete.List>
                {(city: string) => (
                  <Form.Autocomplete.Item key={city} value={city}>
                    {city}
                  </Form.Autocomplete.Item>
                )}
              </Form.Autocomplete.List>
            </Form.Autocomplete.Content>
          </Form.Autocomplete>
        </Form.Field>
        <Form.Button className="self-start">Save</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Autocomplete">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={StateCell}
          cellClassName="items-stretch"
          columns={STATE_COLUMNS}
          rows={INPUT_ROWS}
          title="Input"
        />
        <Story.Matrix
          Cell={PopupCell}
          cellClassName="p-0"
          columns={POPUP_COLUMNS}
          rows={POPUP_ROWS}
          title="Popup"
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeCell}
          cellClassName="items-stretch"
          columns={SIZE_COLUMNS}
          rows={INPUT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
