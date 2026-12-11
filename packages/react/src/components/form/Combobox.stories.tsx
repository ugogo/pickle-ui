import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import {
  type ComponentMatrixCellProps,
  type ComponentMatrixColumn,
  type ComponentMatrixRow,
  Story,
} from '../_internal/Story';
import { Text } from '../Text';
import { Combobox } from './Combobox';

const meta = {
  component: Combobox,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/Form/Combobox',
} satisfies Meta<typeof Combobox>;

export default meta;
type Fruit = {
  label: string;
  value: string;
};

type FruitGroup = {
  items: Fruit[];
  value: string;
};

type StoryDefinition = StoryObj<typeof meta>;

const FRUITS: Fruit[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Blueberry', value: 'blueberry' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Grape', value: 'grape' },
  { label: 'Kiwi', value: 'kiwi' },
  { label: 'Mango', value: 'mango' },
  { label: 'Orange', value: 'orange' },
  { label: 'Peach', value: 'peach' },
  { label: 'Pear', value: 'pear' },
  { label: 'Pineapple', value: 'pineapple' },
  { label: 'Strawberry', value: 'strawberry' },
];

const PRODUCE: FruitGroup[] = [
  {
    items: [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Cherry', value: 'cherry' },
    ],
    value: 'Fruits',
  },
  {
    items: [
      { label: 'Carrot', value: 'carrot' },
      { label: 'Leek', value: 'leek' },
      { label: 'Spinach', value: 'spinach' },
    ],
    value: 'Vegetables',
  },
];

type ComboboxMode = 'clearable' | 'multiple' | 'single';

type FruitComboboxProps = {
  disabled?: boolean;
  focus?: boolean;
  invalid?: boolean;
  mode?: ComboboxMode;
  selected?: boolean;
  size?: 'lg' | 'md';
};

const STATE_COLUMNS: (ComponentMatrixColumn & { props: FruitComboboxProps })[] = [
  { description: 'Nothing picked yet', key: 'placeholder', label: 'Placeholder', props: {} },
  { key: 'selected', label: 'Selected', props: { selected: true } },
  {
    description: 'Keyboard focus on the input',
    key: 'focus',
    label: 'Focus',
    props: { focus: true, selected: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true, selected: true } },
  {
    description: 'aria-invalid on the input',
    key: 'invalid',
    label: 'Invalid',
    props: { invalid: true, selected: true },
  },
];

const MODE_ROWS: (ComponentMatrixRow & { mode: ComboboxMode })[] = [
  { description: 'Combobox.Input', key: 'single', label: 'Single', mode: 'single' },
  { description: 'showClear', key: 'clearable', label: 'Clearable', mode: 'clearable' },
  {
    description: 'multiple, Combobox.Chips',
    key: 'multiple',
    label: 'Multiple',
    mode: 'multiple',
  },
];

const SIZE_COLUMNS: (ComponentMatrixColumn & { size: 'lg' | 'md' })[] = [
  { description: 'Default, 32px', key: 'md', label: 'md', size: 'md' },
  { description: '36px', key: 'lg', label: 'lg', size: 'lg' },
];

const FEATURE_COLUMNS: ComponentMatrixColumn[] = [
  { description: 'A label wired to the input', key: 'label', label: 'Label' },
  { description: 'Combobox.Group and GroupLabel', key: 'groups', label: 'Groups' },
  { description: 'filter prop', key: 'filter', label: 'Custom filter' },
  { description: 'onCreate on a single value', key: 'creatable', label: 'Creatable' },
  { description: 'onCreate with multiple', key: 'tags', label: 'Creatable tags' },
];

function CreatableFruit() {
  const [fruits, setFruits] = React.useState(FRUITS);

  return (
    <Combobox
      createLabel={(inputValue) => `Add "${inputValue}" to the list`}
      items={fruits}
      onCreate={(label) => {
        const fruit = { label, value: label.toLowerCase() };
        setFruits((current) => [...current, fruit]);

        return fruit;
      }}
    >
      <Combobox.Input aria-label="Fruit" placeholder="Type a new fruit…" />
      <Combobox.Content>
        <Combobox.List>
          {(fruit: Fruit) => (
            <Combobox.Item key={fruit.value} value={fruit}>
              {fruit.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  );
}

function CreatableTags() {
  const [tags, setTags] = React.useState<Fruit[]>([
    { label: 'Design', value: 'design' },
    { label: 'Engineering', value: 'engineering' },
    { label: 'Marketing', value: 'marketing' },
  ]);

  return (
    <Combobox
      defaultValue={[tags[0]]}
      items={tags}
      multiple
      onCreate={(label) => {
        const tag = { label, value: label.toLowerCase() };
        setTags((current) => [...current, tag]);

        return tag;
      }}
    >
      <Combobox.Chips className="w-full">
        <Combobox.Value>
          {(value: Fruit[]) => (
            <>
              {value.map((tag) => (
                <Combobox.Chip key={tag.value}>{tag.label}</Combobox.Chip>
              ))}
              <Combobox.ChipsInput
                aria-label="Tags"
                placeholder={value.length > 0 ? '' : 'Add tags…'}
              />
            </>
          )}
        </Combobox.Value>
      </Combobox.Chips>
      <Combobox.Content>
        <Combobox.List>
          {(tag: Fruit) => (
            <Combobox.Item key={tag.value} value={tag}>
              {tag.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  );
}

function FeatureCell({ column }: ComponentMatrixCellProps) {
  const Feature = FEATURES[column.key];

  return <Feature />;
}

function FruitCombobox({
  disabled,
  focus,
  invalid,
  mode = 'single',
  selected,
  size,
}: FruitComboboxProps) {
  // Targeted by the pseudo-states parameter below: only the inner <input>
  // gets :focus-visible, not the trigger or clear buttons.
  const inputProps = {
    'aria-invalid': invalid || undefined,
    'data-pseudo-focus': focus || undefined,
  };

  if (mode === 'multiple') {
    return (
      <Combobox
        defaultValue={selected ? [FRUITS[0], FRUITS[3]] : []}
        disabled={disabled}
        items={FRUITS}
        multiple
      >
        <Combobox.Chips className="w-full">
          <Combobox.Value>
            {(value: Fruit[]) => (
              <>
                {value.map((fruit) => (
                  <Combobox.Chip key={fruit.value}>{fruit.label}</Combobox.Chip>
                ))}
                <Combobox.ChipsInput
                  aria-label="Fruits"
                  placeholder={value.length > 0 ? '' : 'Select fruits…'}
                  {...inputProps}
                />
              </>
            )}
          </Combobox.Value>
        </Combobox.Chips>
        <FruitItems />
      </Combobox>
    );
  }

  return (
    <Combobox defaultValue={selected ? FRUITS[0] : undefined} disabled={disabled} items={FRUITS}>
      <Combobox.Input
        aria-label="Fruit"
        placeholder="Select a fruit"
        showClear={mode === 'clearable'}
        size={size}
        {...inputProps}
      />
      <FruitItems />
    </Combobox>
  );
}

function FruitItems() {
  return (
    <Combobox.Content>
      <Combobox.Empty>No fruit found.</Combobox.Empty>
      <Combobox.List>
        {(fruit: Fruit) => (
          <Combobox.Item key={fruit.value} value={fruit}>
            {fruit.label}
          </Combobox.Item>
        )}
      </Combobox.List>
    </Combobox.Content>
  );
}

function GroupedProduce() {
  return (
    <Combobox items={PRODUCE}>
      <Combobox.Input aria-label="Produce" placeholder="Search produce…" />
      <Combobox.Content>
        <Combobox.Empty>Nothing found.</Combobox.Empty>
        <Combobox.List>
          {(group: FruitGroup, index: number) => (
            <Combobox.Group items={group.items} key={group.value}>
              {index > 0 ? <Combobox.Separator /> : null}
              <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
              <Combobox.Collection>
                {(item: Fruit) => (
                  <Combobox.Item key={item.value} value={item}>
                    {item.label}
                  </Combobox.Item>
                )}
              </Combobox.Collection>
            </Combobox.Group>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  );
}

function LabelledFruit() {
  return (
    <Combobox defaultValue={FRUITS[6]} items={FRUITS}>
      <div className="flex w-full flex-col gap-2">
        <label htmlFor="favorite-fruit">
          <Text as="span" className="font-medium">
            Favorite fruit
          </Text>
        </label>
        <Combobox.Input id="favorite-fruit" placeholder="Search fruits…" showClear />
      </div>
      <FruitItems />
    </Combobox>
  );
}

function SizeCell({ column, row }: ComponentMatrixCellProps) {
  const { size } = SIZE_COLUMNS.find((item) => item.key === column.key)!;
  const { mode } = MODE_ROWS.find((item) => item.key === row.key)!;

  return <FruitCombobox mode={mode} selected size={size} />;
}

function StartsWithFruit() {
  return (
    <Combobox
      filter={(fruit: Fruit, query) => fruit.label.toLowerCase().startsWith(query.toLowerCase())}
      items={FRUITS}
    >
      <Combobox.Input aria-label="Fruit (starts with)" placeholder="Type the first letters" />
      <Combobox.Content>
        <Combobox.Empty>No fruit starts with that.</Combobox.Empty>
        <Combobox.List>
          {(fruit: Fruit) => (
            <Combobox.Item key={fruit.value} value={fruit}>
              {fruit.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  );
}

function StateCell({ column, row }: ComponentMatrixCellProps) {
  const { props } = STATE_COLUMNS.find((state) => state.key === column.key)!;
  const { mode } = MODE_ROWS.find((item) => item.key === row.key)!;

  return <FruitCombobox {...props} mode={mode} />;
}

const FEATURES: Record<string, () => React.ReactNode> = {
  creatable: CreatableFruit,
  filter: StartsWithFruit,
  groups: GroupedProduce,
  label: LabelledFruit,
  tags: CreatableTags,
};

export const All: StoryDefinition = {
  parameters: {
    pseudo: { focusVisible: ['[data-pseudo-focus]'] },
  },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Combobox">
      <Story.Section title="States">
        <Story.Matrix
          Cell={StateCell}
          cellClassName="*:w-full"
          cellWidth="14rem"
          columns={STATE_COLUMNS}
          rows={MODE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeCell}
          cellClassName="*:w-full"
          cellWidth="16rem"
          columns={SIZE_COLUMNS}
          rows={MODE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Features">
        <Story.Matrix
          Cell={FeatureCell}
          cellClassName="*:w-full"
          cellWidth="14rem"
          columns={FEATURE_COLUMNS}
          rows={[{ description: 'Open to try it', key: 'example', label: 'Example' }]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
