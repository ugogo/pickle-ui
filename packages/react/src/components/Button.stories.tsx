import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconArrowRight, IconPlus } from '@tabler/icons-react';
import * as React from 'react';

import { Button, type ButtonProps } from './Button';
import { type ComponentMatrixCellProps, hitAreaClassName, Story } from './helpers/Story';

const meta = {
  component: Button,
  title: 'components/Button',
} satisfies Meta<typeof Button>;

export default meta;
type ButtonVariant = NonNullable<ButtonProps['variant']>;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS: {
  key: string;
  label: string;
  props: Partial<ButtonProps>;
}[] = [
  { key: 'default', label: 'Default', props: {} },
  { key: 'hover', label: 'Hover', props: { className: 'pseudo-hover' } },
  {
    key: 'focus',
    label: 'Focus',
    props: { className: 'pseudo-focus-visible' },
  },
  { key: 'active', label: 'Active', props: { className: 'pseudo-active' } },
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

const SIZE_COLUMNS = [
  { description: 'h-6', key: 'xs', label: 'Extra small' },
  { description: 'h-7', key: 'sm', label: 'Small' },
  { description: 'h-8', key: 'md', label: 'Medium' },
  { description: 'h-9', key: 'lg', label: 'Large' },
  { description: 'h-10', key: 'xl', label: 'Extra large' },
];

const CONTENT_ROWS = [
  { key: 'text', label: 'Text' },
  { description: 'The icon side loses 2px of padding', key: 'with-icon', label: 'Icon and text' },
  {
    description: 'The icon side loses 2px of padding',
    key: 'trailing-icon',
    label: 'Text and icon',
  },
  {
    description: 'Use size="icon" with aria-label',
    key: 'icon',
    label: 'Icon only',
  },
];

type ButtonSize = NonNullable<ButtonProps['size']>;

const ICON_SIZES: Record<string, ButtonSize> = {
  lg: 'icon-lg',
  md: 'icon',
  sm: 'icon-sm',
  xl: 'icon-xl',
  xs: 'icon-xs',
};

/** Draws the touch hit area that `pointer-coarse` adds, on any pointer. */
const SHOW_HIT_AREA =
  'after:absolute after:size-full after:min-h-11 after:min-w-11 after:rounded-md after:bg-fuchsia-500/15 after:outline after:outline-dashed after:outline-fuchsia-500/50';

function ButtonContentCell({ column, row }: ComponentMatrixCellProps) {
  const variant = column.key as ButtonVariant;

  if (row.key === 'icon') {
    return (
      <Button aria-label="Add" size="icon" variant={variant}>
        <IconPlus aria-hidden="true" stroke={2} />
      </Button>
    );
  }

  return (
    <Button variant={variant}>
      {row.key === 'with-icon' ? <IconPlus aria-hidden="true" stroke={2} /> : null}
      {row.key === 'trailing-icon' ? 'Next' : 'Add'}
      {row.key === 'trailing-icon' ? <IconArrowRight aria-hidden="true" stroke={2} /> : null}
    </Button>
  );
}

function ButtonSizeCell({ column, row }: ComponentMatrixCellProps) {
  const size = column.key as ButtonSize;

  if (row.key === 'icon') {
    return (
      <Button aria-label="Add" size={ICON_SIZES[size]}>
        <IconPlus aria-hidden="true" stroke={2} />
      </Button>
    );
  }

  return (
    <Button size={size}>
      {row.key === 'with-icon' ? <IconPlus aria-hidden="true" stroke={2} /> : null}
      {row.key === 'trailing-icon' ? 'Next' : 'Add'}
      {row.key === 'trailing-icon' ? <IconArrowRight aria-hidden="true" stroke={2} /> : null}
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

export const WithIcon: StoryDefinition = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <IconPlus aria-hidden="true" stroke={2} />
        Add member
      </Button>
      <Button variant="outline">
        Next
        <IconArrowRight aria-hidden="true" stroke={2} />
      </Button>
    </div>
  ),
};

/** An icon alone takes an `icon` size and an `aria-label`. */
export const IconOnly: StoryDefinition = {
  render: () => (
    <Button aria-label="Add member" size="icon" variant="outline">
      <IconPlus aria-hidden="true" stroke={2} />
    </Button>
  ),
};

/** `loading` shows a spinner over the label and blocks clicks. */
export const Loading: StoryDefinition = {
  render: () => {
    const [saving, setSaving] = React.useState(false);

    return (
      <Button
        loading={saving}
        onClick={() => {
          setSaving(true);
          setTimeout(() => setSaving(false), 1500);
        }}
      >
        Save changes
      </Button>
    );
  },
};

/** `render` swaps the element and keeps the button's look. */
export const AsLink: StoryDefinition = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button render={<a href="#docs" />} variant="outline">
        Documentation
      </Button>
      <Button render={<a href="#signup" />}>Create account</Button>
      <Button disabled render={<a href="#billing" />} variant="outline">
        Billing (disabled)
      </Button>
    </div>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Button">
      <Story.Section title="Variants and states">
        <Story.Matrix Cell={ButtonStateCell} columns={STATE_COLUMNS} rows={VARIANT_ROWS} />
      </Story.Section>

      <Story.Section title="Content patterns">
        <Story.Matrix
          Cell={ButtonContentCell}
          columns={[
            { key: 'default', label: 'Default' },
            { key: 'outline', label: 'Outline' },
            { key: 'ghost', label: 'Ghost' },
          ]}
          rows={CONTENT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={ButtonSizeCell} columns={SIZE_COLUMNS} rows={CONTENT_ROWS} />
      </Story.Section>

      <Story.Section title="Anatomy">
        <Story.Anatomy
          legend={[
            {
              description:
                'On touch screens, an ::after pseudo-element grows every button to at least 44px, centered on it, without changing its visual size. Drawn here on any pointer.',
              swatchClassName: hitAreaClassName,
              title: 'Touch hit area',
            },
          ]}
        >
          <Button className={SHOW_HIT_AREA} size="xs" variant="outline">
            Extra small
          </Button>
          <Button className={SHOW_HIT_AREA} size="sm" variant="outline">
            Small
          </Button>
          <Button aria-label="Add" className={SHOW_HIT_AREA} size="icon-xs" variant="outline">
            <IconPlus aria-hidden="true" stroke={2} />
          </Button>
          <Button aria-label="Add" className={SHOW_HIT_AREA} size="icon-sm" variant="outline">
            <IconPlus aria-hidden="true" stroke={2} />
          </Button>
        </Story.Anatomy>
      </Story.Section>
    </Story.Layout>
  ),
};
