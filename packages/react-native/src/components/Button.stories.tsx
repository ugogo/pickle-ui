import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { IconDots, IconPlus } from '@tabler/icons-react-native';

import { useColorToken } from '../hooks/useColorToken';
import { Button, type ButtonProps } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { XStack } from './layout/XStack';

const meta = {
  // `children` is required, so stories written with `render` need a value.
  args: { children: 'Button' },
  component: Button,
  title: 'Actions/Button',
} satisfies Meta<typeof Button>;

export default meta;
type ButtonSize = NonNullable<ButtonProps['size']>;
type ButtonVariant = NonNullable<ButtonProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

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

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((state) => [state.key, state.props]),
) as Record<string, Partial<ButtonProps>>;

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

const ICON_SIZES = Object.fromEntries(
  SIZE_COLUMNS.map((column) => [column.key, column.icon]),
) as Record<string, ButtonSize>;

// The web's `[&_svg]:size-*` per button size, in points.
const ICON_PIXELS: Record<string, number> = { xl: 18, xs: 14 };

const CONTENT_ROWS = [
  { key: 'text', label: 'Text' },
  { key: 'with-icon', label: 'Icon and text' },
  {
    description: 'Use an icon size with accessibilityLabel',
    key: 'icon',
    label: 'Icon only',
  },
];

function ButtonSizeCell({ column, row }: ComponentMatrixCellProps) {
  // Icons don't inherit the label's color on native; pass it to the icon.
  const icon = (
    <Story.Icon
      className="text-primary-foreground"
      icon={IconPlus}
      size={ICON_PIXELS[column.key]}
    />
  );

  if (row.key === 'icon') {
    return (
      <Button accessibilityLabel="Add" size={ICON_SIZES[column.key]}>
        {icon}
      </Button>
    );
  }

  return (
    <Button size={column.key as ButtonSize}>
      {row.key === 'with-icon' ? icon : null}
      Add
    </Button>
  );
}

function ButtonStateCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Button variant={row.key as ButtonVariant} {...STATE_PROPS[column.key]}>
      Button
    </Button>
  );
}

export const Default: StoryDefinition = {
  args: { children: 'Save changes' },
};

/**
 * Icons don't inherit the label's color on native: pass it with `useColorToken`.
 * An icon alone takes an `icon` size and an `accessibilityLabel`.
 */
export const WithIcon: StoryDefinition = {
  render: () => {
    const primaryForeground = useColorToken('primary-foreground');
    const foreground = useColorToken('foreground');

    return (
      <XStack gap={2}>
        <Button>
          <IconPlus color={primaryForeground} size={16} strokeWidth={2} />
          Add member
        </Button>
        <Button accessibilityLabel="More actions" size="icon" variant="outline">
          <IconDots color={foreground} size={16} strokeWidth={2} />
        </Button>
      </XStack>
    );
  },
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
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
