'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Spinner } from './Spinner';
import { focus } from './styles/focus';
import { touch } from './styles/touch';

const buttonVariants = tv({
  base: [
    focus.ring,
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2',
    'whitespace-nowrap rounded-lg border font-medium text-sm',
    'transition-[box-shadow,scale] motion-safe:active:scale-[0.96]',
    touch.target,
    'disabled:pointer-events-none disabled:opacity-64',
    'aria-disabled:pointer-events-none aria-disabled:opacity-64',
    'data-loading:select-none data-loading:text-transparent',
    "[&_svg:not([class*='opacity-'])]:opacity-80",
    "[&_svg:not([class*='size-'])]:size-4",
    '[&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0',
    '[&_svg]:[shape-rendering:geometricPrecision]',
  ],
  defaultVariants: { size: 'md', variant: 'default' },
  variants: {
    size: {
      icon: 'size-8',
      'icon-lg': 'size-9',
      'icon-sm': 'size-7',
      'icon-xl': "size-10 [&_svg:not([class*='size-'])]:size-4.5",
      'icon-xs': [
        'size-6 rounded-md',
        'in-data-[slot=input-group]:rounded-sm',
        "not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-3.5",
      ],
      lg: 'h-9 px-3.5',
      md: 'h-8 px-3',
      sm: 'h-7 gap-1.5 px-2.5',
      xl: "h-10 px-4 text-base [&_svg:not([class*='size-'])]:size-4.5",
      xs: [
        'h-6 gap-1 rounded-md px-2 text-xs',
        'in-data-[slot=input-group]:rounded-sm',
        "[&_svg:not([class*='size-'])]:size-3.5",
      ],
    },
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
        'motion-safe:active:scale-100',
        'hover:underline',
        'data-pressed:underline',
        '*:data-[slot=button-loading-indicator]:text-foreground',
      ],
      outline: [
        'border-input bg-popover text-foreground shadow-xs/5',
        'not-dark:bg-clip-padding',
        'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
        'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
        'hover:bg-accent/50',
        'data-pressed:bg-accent/50',
        '*:data-[slot=button-loading-indicator]:text-foreground',
        'dark:bg-input/32 dark:data-pressed:bg-input/64 dark:hover:bg-input/64',
        '[:disabled,:active,[data-pressed]]:shadow-none',
        '[:disabled,:active,[data-pressed]]:inset-shadow-transparent',
      ],
      'outline-destructive': [
        'border-input bg-popover text-destructive-subtle-foreground shadow-xs/5',
        'not-dark:bg-clip-padding',
        'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
        'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
        'hover:border-destructive/32 hover:bg-destructive/4',
        'data-pressed:border-destructive/32 data-pressed:bg-destructive/4',
        '*:data-[slot=button-loading-indicator]:text-foreground',
        'dark:bg-input/32',
        '[:disabled,:active,[data-pressed]]:shadow-none',
        '[:disabled,:active,[data-pressed]]:inset-shadow-transparent',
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
    },
  },
});

export interface ButtonProps
  extends useRender.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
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
  disabled,
  loading = false,
  ref,
  render,
  size = 'md',
  type,
  variant = 'default',
  ...props
}: ButtonProps) {
  // A rendered element such as a link has no `disabled` or `type`: it only
  // reports the state through `aria-disabled`. A component, such as
  // `Dialog.Trigger`, takes `disabled` itself, but one may render a link, so
  // anything but a button also leaves the tab order and ignores clicks.
  const isNativeButton = render === undefined;
  const isDisabled = Boolean(loading || disabled);
  const renderType = React.isValidElement(render) ? render.type : undefined;
  const takesDisabled = typeof renderType !== 'string' || renderType === 'button';
  const isDisabledElement = isDisabled && !isNativeButton && renderType !== 'button';
  const iconSides = getIconSides(children);
  const defaultProps = {
    'aria-disabled': (isNativeButton ? loading : isDisabled) || undefined,
    children: (
      <>
        {children}
        {loading ? (
          <Spinner
            aria-hidden
            className="pointer-events-none absolute"
            data-slot="button-loading-indicator"
          />
        ) : null}
      </>
    ),
    // Before `className`, so a consumer's padding replaces the trim.
    className: buttonVariants({
      className: [
        iconSides.start && iconStartPadding[size],
        iconSides.end && iconEndPadding[size],
        className,
      ],
      size,
      variant,
    }),
    'data-icon-end': iconSides.end ? '' : undefined,
    'data-icon-start': iconSides.start ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    'data-size': size,
    'data-slot': 'button',
    'data-variant': variant,
    disabled: takesDisabled ? isDisabled : undefined,
    onClick: isDisabledElement ? (event: React.MouseEvent) => event.preventDefault() : undefined,
    tabIndex: isDisabledElement ? -1 : undefined,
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

export { Button, buttonVariants };
