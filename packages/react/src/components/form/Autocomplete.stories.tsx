import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconPlus, IconX } from '@tabler/icons-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { badgeVariants } from '../Badge';
import {
  type ComponentMatrixCellProps,
  type ComponentMatrixColumn,
  type ComponentMatrixRow,
  Story,
} from '../helpers/Story';
import { Text } from '../Text';
import { Autocomplete } from './Autocomplete';
import { Form } from './Form';

const meta = {
  component: Autocomplete,
  title: 'components/Form/Autocomplete',
} satisfies Meta<typeof Autocomplete>;

export default meta;

type FruitAutocompleteProps = {
  clearable?: boolean;
  disabled?: boolean;
  filled?: boolean;
  focus?: boolean;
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

const FEATURE_COLUMNS: ComponentMatrixColumn[] = [
  { description: 'A label wired to the input', key: 'label', label: 'Label' },
  { description: 'filter prop', key: 'filter', label: 'Custom filter' },
  { description: 'mode="both"', key: 'inline', label: 'Inline completion' },
  { description: 'Autocomplete.Status', key: 'status', label: 'Status' },
  { description: 'Several values, kept by the app', key: 'tags', label: 'Creatable tags' },
];

function CountedFruit() {
  const [text, setText] = React.useState('');
  const matches = FRUITS.filter((fruit) => fruit.toLowerCase().includes(text.trim().toLowerCase()));

  return (
    <Autocomplete filteredItems={matches} items={FRUITS} onValueChange={setText} value={text}>
      <Autocomplete.Input aria-label="Fruit (counted)" placeholder="Type to count…" />
      <Autocomplete.Content>
        <Autocomplete.Status>
          {matches.length} {matches.length === 1 ? 'suggestion' : 'suggestions'}
        </Autocomplete.Status>
        <FruitList />
      </Autocomplete.Content>
    </Autocomplete>
  );
}

function CreatableList({ known }: { known: string[] }) {
  return (
    <Autocomplete.Content>
      <Autocomplete.List>
        {(item: string) => (
          <Autocomplete.Item key={item} value={item}>
            {known.includes(item) ? (
              item
            ) : (
              <>
                <IconPlus className="text-muted-foreground" />
                Create "{item}"
              </>
            )}
          </Autocomplete.Item>
        )}
      </Autocomplete.List>
    </Autocomplete.Content>
  );
}

function CreatableTags() {
  const [known, setKnown] = React.useState(['Design', 'Engineering', 'Marketing']);
  const [tags, setTags] = React.useState(['Design']);
  const [text, setText] = React.useState('');
  const suggestions = known.filter((tag) => !tags.includes(tag));

  return (
    <div className="flex flex-col gap-2">
      <Autocomplete
        items={isMissing(known, text) ? [...suggestions, text.trim()] : suggestions}
        onValueChange={(nextText, { reason }) => {
          if (reason !== 'item-press') {
            setText(nextText);
            return;
          }

          setKnown([...new Set([...known, nextText])]);
          setTags([...tags, nextText]);
          setText('');
        }}
        value={text}
      >
        <Autocomplete.Input aria-label="Tags" placeholder="Add tags…" />
        <CreatableList known={known} />
      </Autocomplete>
      <div className="flex min-h-6 flex-wrap gap-1">
        {tags.map((tag) => (
          <button
            aria-label={`Remove ${tag}`}
            className={badgeVariants({ variant: 'secondary' })}
            key={tag}
            onClick={() => setTags(tags.filter((item) => item !== tag))}
            type="button"
          >
            {tag}
            <IconX />
          </button>
        ))}
      </div>
    </div>
  );
}

function FeatureCell({ column }: ComponentMatrixCellProps) {
  const Feature = FEATURES[column.key];

  return <Feature />;
}

function FruitAutocomplete({
  clearable,
  disabled,
  filled,
  focus,
  invalid,
  size,
}: FruitAutocompleteProps) {
  return (
    <Autocomplete defaultValue={filled ? 'Apple' : undefined} disabled={disabled} items={FRUITS}>
      <Autocomplete.Input
        aria-invalid={invalid || undefined}
        aria-label="Fruit"
        // Targeted by the pseudo-states parameter below: only the input gets
        // :focus-visible, not the clear button.
        data-pseudo-focus={focus || undefined}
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

function InlineFruit() {
  return (
    <Autocomplete items={FRUITS} mode="both">
      <Autocomplete.Input aria-label="Fruit (inline)" placeholder="Type, then arrow down" />
      <Autocomplete.Content>
        <FruitList />
      </Autocomplete.Content>
    </Autocomplete>
  );
}

function isMissing(items: string[], text: string) {
  const name = text.trim().toLowerCase();

  return name !== '' && !items.some((item) => item.toLowerCase() === name);
}

function LabelledFruit() {
  return (
    <Autocomplete defaultValue="Mango" items={FRUITS}>
      <div className="flex w-full flex-col gap-2">
        <label htmlFor="favorite-fruit">
          <Text as="span" className="font-medium">
            Favorite fruit
          </Text>
        </label>
        <Autocomplete.Input id="favorite-fruit" placeholder="Any fruit…" showClear />
      </div>
      <Autocomplete.Content>
        <FruitList />
      </Autocomplete.Content>
    </Autocomplete>
  );
}

function SizeCell({ column, row }: ComponentMatrixCellProps) {
  const { size } = SIZE_COLUMNS.find((item) => item.key === column.key)!;
  const { clearable } = INPUT_ROWS.find((item) => item.key === row.key)!;

  return <FruitAutocomplete clearable={clearable} filled size={size} />;
}

function StartsWithFruit() {
  return (
    <Autocomplete
      filter={(fruit, query) => fruit.toLowerCase().startsWith(query.toLowerCase())}
      items={FRUITS}
    >
      <Autocomplete.Input aria-label="Fruit (starts with)" placeholder="Type the first letters" />
      <Autocomplete.Content>
        <FruitList />
      </Autocomplete.Content>
    </Autocomplete>
  );
}

function StateCell({ column, row }: ComponentMatrixCellProps) {
  const { props } = STATE_COLUMNS.find((state) => state.key === column.key)!;
  const { clearable } = INPUT_ROWS.find((item) => item.key === row.key)!;

  return <FruitAutocomplete {...props} clearable={clearable} />;
}

const FEATURES: Record<string, () => React.ReactNode> = {
  filter: StartsWithFruit,
  inline: InlineFruit,
  label: LabelledFruit,
  status: CountedFruit,
  tags: CreatableTags,
};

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

/** Without `Autocomplete.Empty`, text that matches nothing shows no popup. */
export const WithEmptyMessage: StoryDefinition = {
  render: () => (
    <Autocomplete items={['Apple', 'Banana', 'Cherry', 'Mango', 'Orange', 'Pear']}>
      <Autocomplete.Input aria-label="Fruit" className="max-w-xs" placeholder="Type “zzz”" />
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

/** The app adds the typed text to `items` as a last one, and keeps it once picked. */
export const Creatable: StoryDefinition = {
  render: () => {
    const [fruits, setFruits] = React.useState(['Apple', 'Banana', 'Cherry']);
    const [text, setText] = React.useState('');
    const name = text.trim();
    const isNew =
      name !== '' && !fruits.some((fruit) => fruit.toLowerCase() === name.toLowerCase());

    return (
      <Autocomplete
        items={isNew ? [...fruits, name] : fruits}
        onValueChange={(nextText, { reason }) => {
          setText(nextText);

          if (reason === 'item-press') {
            setFruits([...new Set([...fruits, nextText])]);
          }
        }}
        value={text}
      >
        <Autocomplete.Input
          aria-label="Fruit"
          className="max-w-xs"
          placeholder="Type a new fruit…"
        />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item key={fruit} value={fruit}>
                {fruits.includes(fruit) ? (
                  fruit
                ) : (
                  <>
                    <IconPlus aria-hidden="true" className="text-muted-foreground" />
                    Create "{fruit}"
                  </>
                )}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>
    );
  },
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

export const All: StoryDefinition = {
  parameters: {
    layout: 'fullscreen',
    pseudo: { focusVisible: ['[data-pseudo-focus]'] },
  },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Autocomplete">
      <Story.Section title="States">
        <Story.Matrix
          Cell={StateCell}
          cellClassName="*:w-full"
          cellWidth="14rem"
          columns={STATE_COLUMNS}
          rows={INPUT_ROWS}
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

      <Story.Section title="Features">
        <Story.Matrix
          Cell={FeatureCell}
          cellClassName="*:w-full"
          cellWidth="14rem"
          columns={FEATURE_COLUMNS}
          rows={[{ description: 'Type to try it', key: 'example', label: 'Example' }]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
