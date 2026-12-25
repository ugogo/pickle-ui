import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconCat, IconCheese, IconDog, IconEgg, IconFish, IconMeat } from '@tabler/icons-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { CheckboxCards, type CheckboxCardsItemProps } from './CheckboxCards';
import { Form } from './Form';

const meta = {
  component: CheckboxCards,
  subcomponents: {
    'CheckboxCards.Indicator': CheckboxCards.Indicator,
    'CheckboxCards.Item': CheckboxCards.Item,
  },
  title: 'Forms/CheckboxCards',
} satisfies Meta<typeof CheckboxCards>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_ROWS = [
  { description: 'Text only', key: 'text', label: 'Text' },
  { description: 'An icon and a name', key: 'icon', label: 'Icon' },
  {
    description: 'CheckboxCards.Indicator, a name and a description',
    key: 'indicator',
    label: 'Indicator',
  },
  { description: 'aria-invalid, text only', key: 'invalid', label: 'Invalid' },
];

const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { description: 'indeterminate', key: 'indeterminate', label: 'Mixed' },
  { description: 'pseudo-hover', key: 'hover', label: 'Hover' },
  { description: 'pseudo-focus-visible', key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const STATE_PROPS: Record<string, Omit<CheckboxCardsItemProps, 'value'>> = {
  checked: {},
  disabled: { disabled: true },
  focus: { className: 'pseudo-focus-visible' },
  hover: { className: 'pseudo-hover' },
  indeterminate: { indeterminate: true },
  unchecked: {},
};

function CheckboxCardsStateCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <CheckboxCards
      aria-label={column.label}
      // A fixed width, so the cards wrap alike on web and native.
      className="w-30"
      defaultValue={column.key === 'checked' ? ['option'] : undefined}
    >
      <CheckboxCards.Item
        aria-invalid={row.key === 'invalid' || undefined}
        value="option"
        {...STATE_PROPS[column.key]}
      >
        {['invalid', 'text'].includes(row.key) && 'Monthly'}
        {row.key === 'icon' && (
          <>
            <IconCat />
            Cat
          </>
        )}
        {row.key === 'indicator' && (
          <>
            <CheckboxCards.Indicator />
            <div>
              <Text weight="bold">Pro</Text>
              <Text tone="muted" variant="small">
                For families
              </Text>
            </div>
          </>
        )}
      </CheckboxCards.Item>
    </CheckboxCards>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <CheckboxCards aria-label="Diet" className="max-w-sm grid-cols-2" defaultValue={['cheese']}>
      <CheckboxCards.Item value="cheese">
        <IconCheese />
        Cheese
      </CheckboxCards.Item>
      <CheckboxCards.Item value="eggs">
        <IconEgg />
        Eggs
      </CheckboxCards.Item>
      <CheckboxCards.Item value="fish">
        <IconFish />
        Fish
      </CheckboxCards.Item>
      <CheckboxCards.Item disabled value="meat">
        <IconMeat />
        Meat
      </CheckboxCards.Item>
    </CheckboxCards>
  ),
};

/** The field's label names the group, and its error marks every card. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { alerts: [] as string[] },
      resolver: zodResolver(
        z.object({ alerts: z.array(z.string()).min(1, 'Pick at least one alert.') }),
      ),
    });

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field label="Alerts" name="alerts">
          <Form.CheckboxCards className="sm:grid-cols-2">
            <Form.CheckboxCards.Item value="meals">
              <Form.CheckboxCards.Indicator />
              <div>
                <Text weight="bold">Meals</Text>
                <Text tone="muted" variant="small">
                  When it is time to feed a pet.
                </Text>
              </div>
            </Form.CheckboxCards.Item>
            <Form.CheckboxCards.Item value="vet">
              <Form.CheckboxCards.Indicator />
              <div>
                <Text weight="bold">Vet visits</Text>
                <Text tone="muted" variant="small">
                  A day before each appointment.
                </Text>
              </div>
            </Form.CheckboxCards.Item>
          </Form.CheckboxCards>
        </Form.Field>
        <Form.Button type="submit">Save alerts</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="CheckboxCards">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={CheckboxCardsStateCell}
          cellWidth="9.5rem"
          columns={STATE_COLUMNS}
          rows={CONTENT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid max-w-sm gap-6">
          <div className="grid gap-3">
            <Text tone="muted" variant="small">
              Long names wrap, and cards in a row keep one height
            </Text>
            <CheckboxCards aria-label="Breeds" className="grid-cols-2" defaultValue={['short']}>
              <CheckboxCards.Item value="short">
                <IconCat />
                Siamese
              </CheckboxCards.Item>
              <CheckboxCards.Item value="long">
                <IconCat />
                Norwegian Forest Cat with a semi-long coat
              </CheckboxCards.Item>
            </CheckboxCards>
          </div>
          <div className="grid gap-3">
            <Text tone="muted" variant="small">
              Right to left
            </Text>
            <CheckboxCards
              aria-label="النوع"
              className="grid-cols-2"
              defaultValue={['cat']}
              dir="rtl"
            >
              <CheckboxCards.Item value="cat">
                <IconCat />
                قطة
              </CheckboxCards.Item>
              <CheckboxCards.Item value="dog">
                <IconDog />
                كلب
              </CheckboxCards.Item>
            </CheckboxCards>
          </div>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
