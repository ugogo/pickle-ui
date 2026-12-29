import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconCat, IconDog, IconFeather, IconFish } from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { useColorToken } from '../../hooks/useColorToken';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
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
  { description: 'invalid, text only', key: 'invalid', label: 'Invalid' },
];

// Native has no hover, and a card shows no focus ring.
const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { description: 'testOnly_pressed', key: 'pressed', label: 'Pressed' },
  { key: 'disabled', label: 'Disabled' },
];

const STATE_PROPS: Record<string, Omit<RadioCardsItemProps, 'value'>> = {
  checked: {},
  disabled: { disabled: true },
  pressed: { className: 'pseudo-active', testOnly_pressed: true },
  unchecked: {},
};

function RadioCardsStateCell({ column, row }: ComponentMatrixCellProps) {
  const color = useColorToken('foreground');

  return (
    <RadioCards
      accessibilityLabel={column.label}
      // A fixed width, so the cards wrap alike on web and native.
      className="w-30"
      defaultValue={column.key === 'checked' ? 'option' : undefined}
    >
      <RadioCards.Item invalid={row.key === 'invalid'} value="option" {...STATE_PROPS[column.key]}>
        {['invalid', 'text'].includes(row.key) && 'Monthly'}
        {row.key === 'icon' && <IconCat color={color} size={16} />}
        {row.key === 'icon' && 'Cat'}
        {row.key === 'indicator' && <RadioCards.Indicator />}
        {row.key === 'indicator' && (
          <View className="shrink">
            <Text weight="bold">Pro</Text>
            <Text tone="muted" variant="small">
              For families
            </Text>
          </View>
        )}
      </RadioCards.Item>
    </RadioCards>
  );
}

/** No CSS grid on native: `flex-row flex-wrap` and a `basis-*` on each card place two per row. */
export const Default: StoryDefinition = {
  render: () => {
    const color = useColorToken('foreground');

    return (
      <RadioCards
        accessibilityLabel="Species"
        className="max-w-sm flex-row flex-wrap"
        defaultValue="cat"
      >
        <RadioCards.Item className="grow basis-[40%]" value="cat">
          <IconCat color={color} size={16} />
          Cat
        </RadioCards.Item>
        <RadioCards.Item className="grow basis-[40%]" value="dog">
          <IconDog color={color} size={16} />
          Dog
        </RadioCards.Item>
        <RadioCards.Item className="grow basis-[40%]" value="bird">
          <IconFeather color={color} size={16} />
          Bird
        </RadioCards.Item>
        <RadioCards.Item className="grow basis-[40%]" disabled value="fish">
          <IconFish color={color} size={16} />
          Fish
        </RadioCards.Item>
      </RadioCards>
    );
  },
};

/** The field's label names the group, and its error marks every card. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { plan: '' },
      resolver: zodResolver(z.object({ plan: z.string().min(1, 'Pick a plan.') })),
    });
    const [saved, setSaved] = React.useState('');

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => setSaved(values.plan)}>
        <Form.Field label="Plan" name="plan">
          <Form.RadioCards>
            <Form.RadioCards.Item value="solo">
              <Form.RadioCards.Indicator />
              <View className="shrink">
                <Text weight="bold">Solo</Text>
                <Text tone="muted" variant="small">
                  One person, one pet.
                </Text>
              </View>
            </Form.RadioCards.Item>
            <Form.RadioCards.Item value="family">
              <Form.RadioCards.Indicator />
              <View className="shrink">
                <Text weight="bold">Family</Text>
                <Text tone="muted" variant="small">
                  Up to six people share every pet.
                </Text>
              </View>
            </Form.RadioCards.Item>
          </Form.RadioCards>
        </Form.Field>
        <Form.Button>Continue</Form.Button>
        {saved ? <Text tone="muted">Plan: {saved}.</Text> : null}
      </Form>
    );
  },
};

// Without the web's right-to-left case: an app flips its whole layout with `I18nManager`.
export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const color = useColorToken('foreground');

    return (
      <Story.Layout className="max-w-6xl" title="RadioCards">
        <Story.Section title="Variants and states">
          <Story.Matrix Cell={RadioCardsStateCell} columns={STATE_COLUMNS} rows={CONTENT_ROWS} />
        </Story.Section>

        <Story.Section title="Edge cases">
          <YStack className="max-w-sm" gap={3}>
            <Text tone="muted" variant="small">
              Long names wrap, and cards in a row keep one height
            </Text>
            <RadioCards
              accessibilityLabel="Breed"
              className="flex-row flex-wrap"
              defaultValue="short"
            >
              <RadioCards.Item className="grow basis-[40%]" value="short">
                <IconCat color={color} size={16} />
                Siamese
              </RadioCards.Item>
              <RadioCards.Item className="grow basis-[40%]" value="long">
                <IconCat color={color} size={16} />
                Norwegian Forest Cat with a semi-long coat
              </RadioCards.Item>
            </RadioCards>
          </YStack>
        </Story.Section>
      </Story.Layout>
    );
  },
  tags: ['!autodocs'],
};
