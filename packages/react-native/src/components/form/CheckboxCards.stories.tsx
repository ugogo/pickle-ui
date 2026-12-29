import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconCat, IconCheese, IconEgg, IconFish, IconMeat } from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { useColorToken } from '../../hooks/useColorToken';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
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
  { description: 'invalid, text only', key: 'invalid', label: 'Invalid' },
];

// Native has no hover, and a card shows no focus ring.
const STATE_COLUMNS = [
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'checked', label: 'Checked' },
  { description: 'testOnly_pressed', key: 'pressed', label: 'Pressed' },
  { key: 'disabled', label: 'Disabled' },
];

const STATE_PROPS: Record<string, Omit<CheckboxCardsItemProps, 'value'>> = {
  checked: {},
  disabled: { disabled: true },
  pressed: { className: 'pseudo-active', testOnly_pressed: true },
  unchecked: {},
};

function CheckboxCardsStateCell({ column, row }: ComponentMatrixCellProps) {
  const color = useColorToken('foreground');

  return (
    <CheckboxCards
      accessibilityLabel={column.label}
      // A fixed width, so the cards wrap alike on web and native.
      className="w-30"
      defaultValue={column.key === 'checked' ? ['option'] : undefined}
    >
      <CheckboxCards.Item
        invalid={row.key === 'invalid'}
        value="option"
        {...STATE_PROPS[column.key]}
      >
        {['invalid', 'text'].includes(row.key) && 'Monthly'}
        {row.key === 'icon' && <IconCat color={color} size={16} />}
        {row.key === 'icon' && 'Cat'}
        {row.key === 'indicator' && <CheckboxCards.Indicator />}
        {row.key === 'indicator' && (
          <View className="shrink">
            <Text weight="bold">Pro</Text>
            <Text tone="muted" variant="small">
              For families
            </Text>
          </View>
        )}
      </CheckboxCards.Item>
    </CheckboxCards>
  );
}

/** No CSS grid on native: `flex-row flex-wrap` and a `basis-*` on each card place two per row. */
export const Default: StoryDefinition = {
  render: () => {
    const color = useColorToken('foreground');

    return (
      <CheckboxCards
        accessibilityLabel="Diet"
        className="max-w-sm flex-row flex-wrap"
        defaultValue={['cheese']}
      >
        <CheckboxCards.Item className="grow basis-[40%]" value="cheese">
          <IconCheese color={color} size={16} />
          Cheese
        </CheckboxCards.Item>
        <CheckboxCards.Item className="grow basis-[40%]" value="eggs">
          <IconEgg color={color} size={16} />
          Eggs
        </CheckboxCards.Item>
        <CheckboxCards.Item className="grow basis-[40%]" value="fish">
          <IconFish color={color} size={16} />
          Fish
        </CheckboxCards.Item>
        <CheckboxCards.Item className="grow basis-[40%]" disabled value="meat">
          <IconMeat color={color} size={16} />
          Meat
        </CheckboxCards.Item>
      </CheckboxCards>
    );
  },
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
    const [saved, setSaved] = React.useState('');

    return (
      <Form
        className="max-w-md"
        form={form}
        onSubmit={(values) => setSaved(values.alerts.join(', '))}
      >
        <Form.Field label="Alerts" name="alerts">
          <Form.CheckboxCards>
            <Form.CheckboxCards.Item value="meals">
              <Form.CheckboxCards.Indicator />
              <View className="shrink">
                <Text weight="bold">Meals</Text>
                <Text tone="muted" variant="small">
                  When it is time to feed a pet.
                </Text>
              </View>
            </Form.CheckboxCards.Item>
            <Form.CheckboxCards.Item value="vet">
              <Form.CheckboxCards.Indicator />
              <View className="shrink">
                <Text weight="bold">Vet visits</Text>
                <Text tone="muted" variant="small">
                  A day before each appointment.
                </Text>
              </View>
            </Form.CheckboxCards.Item>
          </Form.CheckboxCards>
        </Form.Field>
        <Form.Button>Save alerts</Form.Button>
        {saved ? <Text tone="muted">Alerts: {saved}.</Text> : null}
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
      <Story.Layout className="max-w-6xl" title="CheckboxCards">
        <Story.Section title="Variants and states">
          <Story.Matrix Cell={CheckboxCardsStateCell} columns={STATE_COLUMNS} rows={CONTENT_ROWS} />
        </Story.Section>

        <Story.Section title="Edge cases">
          <YStack className="max-w-sm" gap={3}>
            <Text tone="muted" variant="small">
              Long names wrap, and cards in a row keep one height
            </Text>
            <CheckboxCards
              accessibilityLabel="Breeds"
              className="flex-row flex-wrap"
              defaultValue={['short']}
            >
              <CheckboxCards.Item className="grow basis-[40%]" value="short">
                <IconCat color={color} size={16} />
                Siamese
              </CheckboxCards.Item>
              <CheckboxCards.Item className="grow basis-[40%]" value="long">
                <IconCat color={color} size={16} />
                Norwegian Forest Cat with a semi-long coat
              </CheckboxCards.Item>
            </CheckboxCards>
          </YStack>
        </Story.Section>
      </Story.Layout>
    );
  },
  tags: ['!autodocs'],
};
