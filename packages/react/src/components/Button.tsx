'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { variantDefaults, type VariantStyles } from '@pickle-ui/tokens/variant-spec';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn, type SlotClassNames } from '../lib/utils';
import { Spinner } from './Spinner';

/** The shrink a pressed control shows, with `scale` in its transition; `Tabs.Tab` uses it too. */
const buttonPressClassName = 'motion-safe:active:scale-[0.96]';

const defaults = variantDefaults.button;

const buttonVariants = cva(
  cn(
    buttonPressClassName,
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2',
    'whitespace-nowrap rounded-lg border font-medium text-sm outline-none',
    'transition-[box-shadow,scale]',
    'before:pointer-events-none before:absolute before:inset-0',
    'before:rounded-[calc(var(--radius-lg)-1px)]',
    'pointer-coarse:after:absolute pointer-coarse:after:size-full',
    'pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1',
    'focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-64',
    'data-loading:select-none data-loading:text-transparent',
    "[&_svg:not([class*='opacity-'])]:opacity-80",
    "[&_svg:not([class*='size-'])]:size-4",
    '[&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0',
    '[&_svg]:[shape-rendering:geometricPrecision]',
  ),
  {
    defaultVariants: defaults,
    variants: {
      size: {
        icon: 'size-8',
        'icon-lg': 'size-9',
        'icon-sm': 'size-7',
        'icon-xl': "size-10 [&_svg:not([class*='size-'])]:size-4.5",
        'icon-xs': [
          'size-6 rounded-md',
          'before:rounded-[calc(var(--radius-md)-1px)]',
          'in-data-[slot=input-group]:rounded-sm',
          'in-data-[slot=input-group]:before:rounded-[calc(var(--radius-sm)-1px)]',
          "not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-3.5",
        ],
        lg: 'h-9 px-3.5',
        md: 'h-8 px-3',
        sm: 'h-7 gap-1.5 px-2.5',
        xl: "h-10 px-4 text-base [&_svg:not([class*='size-'])]:size-4.5",
        xs: [
          'h-6 gap-1 rounded-md px-2 text-xs',
          'before:rounded-[calc(var(--radius-md)-1px)]',
          'in-data-[slot=input-group]:rounded-sm',
          'in-data-[slot=input-group]:before:rounded-[calc(var(--radius-sm)-1px)]',
          "[&_svg:not([class*='size-'])]:size-3.5",
        ],
      } satisfies VariantStyles<'button', 'size'>,
      variant: {
        default: [
          'border-primary bg-primary text-primary-foreground shadow-primary/24 shadow-xs',
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-primary/90',
          'data-pressed:bg-primary/90',
          '*:data-[slot=button-loading-indicator]:text-primary-foreground',
          '[:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)]',
          '[:disabled,:active,[data-pressed]]:shadow-none',
        ],
        destructive: [
          'border-destructive bg-destructive text-destructive-foreground',
          'shadow-destructive/24 shadow-xs',
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-destructive/90',
          'data-pressed:bg-destructive/90',
          '*:data-[slot=button-loading-indicator]:text-destructive-foreground',
          '[:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)]',
          '[:disabled,:active,[data-pressed]]:shadow-none',
        ],
        ghost: [
          'border-transparent text-foreground',
          'hover:bg-accent',
          'data-pressed:bg-accent',
          '*:data-[slot=button-loading-indicator]:text-foreground',
        ],
        'ghost-destructive': [
          'border-transparent text-destructive-subtle-foreground',
          'hover:bg-accent',
          'data-pressed:bg-accent',
          '*:data-[slot=button-loading-indicator]:text-destructive-subtle-foreground',
        ],
        link: [
          'border-transparent text-foreground underline-offset-4',
          'active:scale-100',
          'hover:underline',
          'data-pressed:underline',
          '*:data-[slot=button-loading-indicator]:text-foreground',
        ],
        outline: [
          'border-input bg-popover text-foreground shadow-xs/5',
          'not-dark:bg-clip-padding',
          'not-data-pressed:not-active:not-disabled:before:shadow-[0_1px_--theme(--color-black/4%)]',
          'hover:bg-accent/50',
          'data-pressed:bg-accent/50',
          '*:data-[slot=button-loading-indicator]:text-foreground',
          'dark:bg-input/32 dark:data-pressed:bg-input/64 dark:hover:bg-input/64',
          'dark:not-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)]',
          'dark:not-data-pressed:not-active:not-disabled:before:shadow-[0_-1px_--theme(--color-white/6%)]',
          '[:disabled,:active,[data-pressed]]:shadow-none',
        ],
        'outline-destructive': [
          'border-input bg-popover text-destructive-subtle-foreground shadow-xs/5',
          'not-dark:bg-clip-padding',
          'not-data-pressed:not-active:not-disabled:before:shadow-[0_1px_--theme(--color-black/4%)]',
          'hover:border-destructive/32 hover:bg-destructive/4',
          'data-pressed:border-destructive/32 data-pressed:bg-destructive/4',
          '*:data-[slot=button-loading-indicator]:text-foreground',
          'dark:bg-input/32',
          'dark:not-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)]',
          'dark:not-data-pressed:not-active:not-disabled:before:shadow-[0_-1px_--theme(--color-white/6%)]',
          '[:disabled,:active,[data-pressed]]:shadow-none',
        ],
        secondary: [
          'border-transparent bg-secondary text-secondary-foreground',
          'hover:bg-secondary/90',
          'data-pressed:bg-secondary/90',
          '*:data-[slot=button-loading-indicator]:text-secondary-foreground',
          '[:active,[data-pressed]]:bg-secondary/80',
        ],
        'secondary-destructive': [
          'border-transparent bg-destructive-subtle text-destructive-subtle-foreground',
          'hover:bg-destructive-subtle/90',
          'data-pressed:bg-destructive-subtle/90',
          '*:data-[slot=button-loading-indicator]:text-destructive-subtle-foreground',
          '[:active,[data-pressed]]:bg-destructive-subtle/80',
        ],
      } satisfies VariantStyles<'button', 'variant'>,
    },
  },
);

export interface ButtonProps
  extends useRender.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  classNames?: SlotClassNames<'loadingIndicator'>;
  loading?: boolean;
}

/**
 * Icon-only buttons need an explicit `size="icon"` (or `icon-*`) and
 * `aria-label`. Use `render` to render a semantic element such as an anchor
 * while keeping button styling: `<Button render={<a href="/docs" />}>`.
 */
function Button({
  children,
  className,
  classNames,
  disabled,
  loading = false,
  ref,
  render,
  size = defaults.size,
  type,
  variant = defaults.variant,
  ...props
}: ButtonProps) {
  // A rendered element such as a link has no `disabled` or `type`: it only
  // reports the state through `aria-disabled`.
  const isNativeButton = render === undefined;
  const isDisabled = Boolean(loading || disabled);
  const iconSides = getIconSides(children);
  const defaultProps = {
    'aria-disabled': (isNativeButton ? loading : isDisabled) || undefined,
    children: (
      <>
        {children}
        {loading ? (
          <Spinner
            aria-hidden
            className={cn('pointer-events-none absolute', classNames?.loadingIndicator)}
            data-slot="button-loading-indicator"
          />
        ) : null}
      </>
    ),
    // Before `className`, so a consumer's padding replaces the trim.
    className: cn(
      buttonVariants({ size, variant }),
      iconSides.start && size && iconStartPadding[size],
      iconSides.end && size && iconEndPadding[size],
      className,
    ),
    'data-icon-end': iconSides.end ? '' : undefined,
    'data-icon-start': iconSides.start ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    'data-size': size,
    'data-slot': 'button',
    'data-variant': variant,
    disabled: isNativeButton ? isDisabled : undefined,
    type: isNativeButton ? (type ?? 'button') : type,
  };

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(defaultProps, props),
    ref,
    render,
  });
}

// 2px less than the size's padding, on the side holding an icon.
const iconStartPadding: Partial<Record<string, string>> = {
  lg: 'ps-3',
  md: 'ps-2.5',
  sm: 'ps-2',
  xl: 'ps-3.5',
  xs: 'ps-1.5',
};
const iconEndPadding: Partial<Record<string, string>> = {
  lg: 'pe-3',
  md: 'pe-2.5',
  sm: 'pe-2',
  xl: 'pe-3.5',
  xs: 'pe-1.5',
};

/**
 * Which ends hold an icon next to a label. An icon is an element without
 * children (`<IconPlus />`); text, or an element wrapping it (`<span>Add</span>`),
 * is a label.
 */
function getIconSides(children: React.ReactNode) {
  const items = React.Children.toArray(children);
  const isIcon = (item: React.ReactNode) =>
    React.isValidElement<{ children?: React.ReactNode }>(item) && item.props.children == null;
  const hasLabel = (rest: React.ReactNode[]) => rest.some((item) => !isIcon(item));

  return {
    end: isIcon(items[items.length - 1]) && hasLabel(items.slice(0, -1)),
    start: isIcon(items[0]) && hasLabel(items.slice(1)),
  };
}

export { Button, buttonPressClassName, buttonVariants };
