import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import {
  type ComponentMatrixCellProps,
  type ComponentMatrixColumn,
  type ComponentMatrixRow,
  Story,
} from '../helpers/Story';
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
  clearable?: boolean;
  disabled?: boolean;
  filled?: boolean;
  focus?: boolean;
  hover?: boolean;
  invalid?: boolean;
  size?: 'lg' | 'md';
};

type StoryDefinition = StoryObj<typeof meta>;

const FRUITS = [
  'Apple',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Kiwi',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
];

const STATE_COLUMNS: (ComponentMatrixColumn & { props: FruitAutocompleteProps })[] = [
  { description: 'Nothing typed yet', key: 'placeholder', label: 'Placeholder', props: {} },
  { key: 'filled', label: 'Filled', props: { filled: true } },
  { key: 'hover', label: 'Hover', props: { filled: true, hover: true } },
  {
    description: 'Keyboard focus on the input',
    key: 'focus',
    label: 'Focus',
    props: { filled: true, focus: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true, filled: true } },
  {
    description: 'aria-invalid on the input',
    key: 'invalid',
    label: 'Invalid',
    props: { filled: true, invalid: true },
  },
];

const INPUT_ROWS: (ComponentMatrixRow & { clearable: boolean })[] = [
  { clearable: false, description: 'Autocomplete.Input', key: 'default', label: 'Default' },
  { clearable: true, description: 'showClear', key: 'clearable', label: 'Clearable' },
];

const SIZE_COLUMNS: (ComponentMatrixColumn & { size: 'lg' | 'md' })[] = [
  { description: 'Default, 32px', key: 'md', label: 'md', size: 'md' },
  { description: '36px', key: 'lg', label: 'lg', size: 'lg' },
];

const POPUP_COLUMNS: (ComponentMatrixColumn & { text: string })[] = [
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
  hover,
  invalid,
  size,
}: FruitAutocompleteProps) {
  return (
    <Autocomplete defaultValue={filled ? 'Apple' : undefined} disabled={disabled} items={FRUITS}>
      <Autocomplete.Input
        aria-invalid={invalid || undefined}
        aria-label="Fruit"
        // Targeted by the pseudo-states parameter of `Review`: only the input gets the
        // state, not the clear button.
        data-pseudo-focus={focus || undefined}
        data-pseudo-hover={hover || undefined}
        placeholder="Type a fruit"
        showClear={clearable}
        size={size}
      />
      <Autocomplete.Content>
        <FruitList />
      </Autocomplete.Content>
    </Autocomplete>
  );
}

function FruitList() {
  return (
    <Autocomplete.List>
      {(fruit: string) => (
        <Autocomplete.Item key={fruit} value={fruit}>
          {fruit}
        </Autocomplete.Item>
      )}
    </Autocomplete.List>
  );
}

function PopupCell({ column }: ComponentMatrixCellProps) {
  const { key, text } = POPUP_COLUMNS.find((item) => item.key === column.key)!;
  const matches = FRUITS.filter((fruit) => fruit.toLowerCase().includes(text.toLowerCase()));

  return (
    <Story.Frame className="h-72 p-4">
      {(container) => (
        <Autocomplete filteredItems={matches} items={FRUITS} open value={text}>
          <Autocomplete.Input aria-label="Fruit" />
          <Autocomplete.Content portalProps={{ container }}>
            {key === 'status' ? (
              <Autocomplete.Status>{matches.length} suggestions</Autocomplete.Status>
            ) : null}
            <Autocomplete.Empty>No suggestion.</Autocomplete.Empty>
            <FruitList />
          </Autocomplete.Content>
        </Autocomplete>
      )}
    </Story.Frame>
  );
}

function SizeCell({ column, row }: ComponentMatrixCellProps) {
  const { size } = SIZE_COLUMNS.find((item) => item.key === column.key)!;
  const { clearable } = INPUT_ROWS.find((item) => item.key === row.key)!;

  return <FruitAutocomplete clearable={clearable} filled size={size} />;
}

function StateCell({ column, row }: ComponentMatrixCellProps) {
  const { props } = STATE_COLUMNS.find((state) => state.key === column.key)!;
  const { clearable } = INPUT_ROWS.find((item) => item.key === row.key)!;

  return <FruitAutocomplete {...props} clearable={clearable} />;
}

/** Without `Autocomplete.Empty`, text that matches nothing shows no popup. */
export const Default: StoryDefinition = {
  render: () => (
    <Autocomplete items={['Apple', 'Banana', 'Cherry', 'Mango', 'Orange', 'Pear']}>
      <Autocomplete.Input
        aria-label="Fruit"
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
      <Autocomplete.Input aria-label="Produce" className="max-w-xs" placeholder="Search produce…" />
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
            <Form.Autocomplete.Input autoComplete="off" />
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
        <Form.Button type="submit">Save</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: {
    layout: 'fullscreen',
    pseudo: { focusVisible: ['[data-pseudo-focus]'], hover: ['[data-pseudo-hover]'] },
  },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Autocomplete">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={StateCell}
          cellClassName="*:w-full"
          cellWidth="9rem"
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
          cellClassName="*:w-full"
          cellWidth="16rem"
          columns={SIZE_COLUMNS}
          rows={INPUT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
