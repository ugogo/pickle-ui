import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconCat, IconDog, IconFeather, IconFish } from '@tabler/icons-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { RadioCards, type RadioCardsItemProps } from './RadioCards';

const meta = {
  component: RadioCards,
  subcomponents: {
    'RadioCards.Indicator': RadioCards.Indicator,
    'RadioCards.Item': RadioCards.Item,
  },
  title: 'Forms/RadioCards',
} satisfies Meta<typeof RadioCards>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_ROWS = [
  { description: 'Text only', key: 'text', label: 'Text' },
  { description: 'An icon and a name', key: 'icon', label: 'Icon' },
  {
    description: 'RadioCards.Indicator, a name and a description',
    key: 'indicator',
    label: 'Indicator',
  },
  { description: 'aria-invalid, text only', key: 'invalid', label: 'Invalid' },
];

const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { description: 'pseudo-hover', key: 'hover', label: 'Hover' },
  { description: 'pseudo-focus-visible', key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const STATE_PROPS: Record<string, Omit<RadioCardsItemProps, 'value'>> = {
  checked: {},
  disabled: { disabled: true },
  focus: { className: 'pseudo-focus-visible' },
  hover: { className: 'pseudo-hover' },
  unchecked: {},
};

function RadioCardsStateCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <RadioCards
      aria-label={column.label}
      // A fixed width, so the cards wrap alike on web and native.
      className="w-30"
      defaultValue={column.key === 'checked' ? 'option' : undefined}
    >
      <RadioCards.Item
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
            <RadioCards.Indicator />
            <div>
              <Text weight="bold">Pro</Text>
              <Text tone="muted" variant="small">
                For families
              </Text>
            </div>
          </>
        )}
      </RadioCards.Item>
    </RadioCards>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <RadioCards aria-label="Species" className="max-w-sm grid-cols-2" defaultValue="cat">
      <RadioCards.Item value="cat">
        <IconCat />
        Cat
      </RadioCards.Item>
      <RadioCards.Item value="dog">
        <IconDog />
        Dog
      </RadioCards.Item>
      <RadioCards.Item value="bird">
        <IconFeather />
        Bird
      </RadioCards.Item>
      <RadioCards.Item disabled value="fish">
        <IconFish />
        Fish
      </RadioCards.Item>
    </RadioCards>
  ),
};

/** The field's label names the group, and its error marks every card. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { plan: '' },
      resolver: zodResolver(z.object({ plan: z.string().min(1, 'Pick a plan.') })),
    });

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => form.reset(values)}>
        <Form.Field label="Plan" name="plan">
          <Form.RadioCards className="sm:grid-cols-2">
            <Form.RadioCards.Item value="solo">
              <Form.RadioCards.Indicator />
              <div>
                <Text weight="bold">Solo</Text>
                <Text tone="muted" variant="small">
                  One person, one pet.
                </Text>
              </div>
            </Form.RadioCards.Item>
            <Form.RadioCards.Item value="family">
              <Form.RadioCards.Indicator />
              <div>
                <Text weight="bold">Family</Text>
                <Text tone="muted" variant="small">
                  Up to six people share every pet.
                </Text>
              </div>
            </Form.RadioCards.Item>
          </Form.RadioCards>
        </Form.Field>
        <Form.Button type="submit">Continue</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="RadioCards">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={RadioCardsStateCell}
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
            <RadioCards aria-label="Breed" className="grid-cols-2" defaultValue="short">
              <RadioCards.Item value="short">
                <IconCat />
                Siamese
              </RadioCards.Item>
              <RadioCards.Item value="long">
                <IconCat />
                Norwegian Forest Cat with a semi-long coat
              </RadioCards.Item>
            </RadioCards>
          </div>
          <div className="grid gap-3">
            <Text tone="muted" variant="small">
              Right to left
            </Text>
            <RadioCards aria-label="النوع" className="grid-cols-2" defaultValue="cat" dir="rtl">
              <RadioCards.Item value="cat">
                <IconCat />
                قطة
              </RadioCards.Item>
              <RadioCards.Item value="dog">
                <IconDog />
                كلب
              </RadioCards.Item>
            </RadioCards>
          </div>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
