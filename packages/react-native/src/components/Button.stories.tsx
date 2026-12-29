import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconArrowRight, IconPlus } from '@tabler/icons-react-native';
import { View } from 'react-native';

import { Badge } from './Badge';
import { Button, type ButtonProps } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { XStack } from './layout/XStack';

const meta = {
  // `children` is required, so stories written with `render` need a value.
  args: { children: 'Button' },
  component: Button,
  subcomponents: { 'Button.Icon': Button.Icon },
  title: 'Actions/Button',
} satisfies Meta<typeof Button>;

export default meta;
type ButtonSize = NonNullable<ButtonProps['size']>;
type ButtonVariant = NonNullable<ButtonProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

const BADGE_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'loading', label: 'Loading' },
];

const BADGE_ROWS = [
  { description: 'Its own colors hide too', key: 'with-badge', label: 'With a badge' },
];

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: Partial<ButtonProps>;
}[] = [
  { key: 'default', label: 'Default', props: {} },
  // The class draws the `active:` styles in the browser, the prop the ones set from JavaScript.
  {
    key: 'pressed',
    label: 'Pressed',
    props: { className: 'pseudo-active', testOnly_pressed: true },
  },
  { key: 'disabled', label: 'Disabled', props: { disabled: true } },
  { key: 'loading', label: 'Loading', props: { loading: true } },
];

const VARIANT_ROWS: {
  key: ButtonVariant;
  label: string;
}[] = [
  { key: 'default', label: 'Default' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'secondary-destructive', label: 'Secondary destructive' },
  { key: 'destructive', label: 'Destructive' },
  { key: 'outline', label: 'Outline' },
  { key: 'outline-destructive', label: 'Outline destructive' },
  { key: 'ghost', label: 'Ghost' },
  { key: 'ghost-destructive', label: 'Ghost destructive' },
  { key: 'link', label: 'Link' },
];

const SIZE_COLUMNS: {
  description: string;
  icon: ButtonSize;
  key: ButtonSize;
  label: string;
}[] = [
  { description: 'h-6', icon: 'icon-xs', key: 'xs', label: 'Extra small' },
  { description: 'h-7', icon: 'icon-sm', key: 'sm', label: 'Small' },
  { description: 'h-8', icon: 'icon', key: 'md', label: 'Medium' },
  { description: 'h-9', icon: 'icon-lg', key: 'lg', label: 'Large' },
  { description: 'h-10', icon: 'icon-xl', key: 'xl', label: 'Extra large' },
];

const CONTENT_ROWS = [
  { key: 'text', label: 'Text' },
  { description: 'The icon side loses 4px of padding', key: 'with-icon', label: 'Icon and text' },
  {
    description: 'The icon side loses 4px of padding',
    key: 'trailing-icon',
    label: 'Text and icon',
  },
  {
    description: 'Use an icon size with accessibilityLabel',
    key: 'icon',
    label: 'Icon only',
  },
];

function ButtonBadgeCell({ column }: ComponentMatrixCellProps) {
  return (
    <Button loading={column.key === 'loading'} variant="outline">
      Fork
      <Badge className="self-center" variant="info">
        48
      </Badge>
    </Button>
  );
}

function ButtonSizeCell({ column, row }: ComponentMatrixCellProps<typeof SIZE_COLUMNS>) {
  if (row.key === 'icon') {
    return (
      <Button accessibilityLabel="Add" size={column.icon}>
        <Button.Icon icon={IconPlus} />
      </Button>
    );
  }

  return (
    <Button size={column.key}>
      {row.key === 'with-icon' ? <Button.Icon icon={IconPlus} /> : null}
      {row.key === 'trailing-icon' ? 'Next' : 'Add'}
      {row.key === 'trailing-icon' ? <Button.Icon icon={IconArrowRight} /> : null}
    </Button>
  );
}

function ButtonStateCell({
  column,
  row,
}: ComponentMatrixCellProps<typeof STATE_COLUMNS, typeof VARIANT_ROWS>) {
  return (
    <Button variant={row.key} {...column.props}>
      Button
    </Button>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Save changes' },
};

/** An icon alone needs an `icon` size and an `accessibilityLabel`. */
export const WithIcon: StoryDefinition = {
  render: () => (
    <XStack gap={2}>
      <Button>
        <Button.Icon icon={IconPlus} />
        Add member
      </Button>
      <Button variant="outline">
        Next
        <Button.Icon icon={IconArrowRight} />
      </Button>
      <Button accessibilityLabel="Add member" size="icon" variant="outline">
        <Button.Icon icon={IconPlus} />
      </Button>
    </XStack>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Button">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={ButtonStateCell} columns={STATE_COLUMNS} rows={VARIANT_ROWS} />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={ButtonSizeCell} columns={SIZE_COLUMNS} rows={CONTENT_ROWS} />
      </Story.Section>

      <Story.Section title="Edge cases">
        <Story.Matrix Cell={ButtonBadgeCell} columns={BADGE_COLUMNS} rows={BADGE_ROWS} />
        <View className="mt-4 w-40">
          <Button>Subscribe to the weekly report</Button>
        </View>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
