'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { Spinner } from './Spinner';
import { touch } from './styles/touch';

const buttonVariants = tv({
  base: [
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2',
    'whitespace-nowrap rounded-lg border font-medium text-sm',
    'transition-[box-shadow,scale] ease-out-strong',
    'motion-safe:active:scale-[0.96]',
    touch.target,
    'disabled:pointer-events-none disabled:opacity-64',
    'aria-disabled:pointer-events-none aria-disabled:opacity-64',
    'data-loading:text-transparent',
  ],
  defaultVariants: { size: 'md', variant: 'default' },
  variants: {
    size: {
      icon: 'size-8',
      'icon-lg': 'size-9',
      'icon-sm': 'size-7',
      'icon-xl': 'size-10',
      'icon-xs': 'size-6 rounded-md in-data-[slot=input-group]:rounded-sm',
      lg: 'h-9 px-3.5',
      md: 'h-8 px-3',
      sm: 'h-7 gap-1.5 px-2.5',
      xl: 'h-10 px-4 text-base',
      xs: 'h-6 gap-1 rounded-md px-2 text-xs in-data-[slot=input-group]:rounded-sm',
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
        '*:data-[slot=button-loading-indicator]:text-secondary-foreground',
        '[:active,[data-pressed]]:bg-secondary/80',
      ],
      'secondary-destructive': [
        'border-transparent bg-destructive-subtle text-destructive-subtle-foreground',
        'hover:bg-destructive-subtle/90',
        '*:data-[slot=button-loading-indicator]:text-destructive-subtle-foreground',
        '[:active,[data-pressed]]:bg-destructive-subtle/80',
      ],
    },
  },
});

/** What `buttonVariants` can't hold, since it returns one string: the look of the icons and spinner. */
const button = tv({
  slots: {
    icon: '-mx-0.5 opacity-80 [shape-rendering:geometricPrecision]',
  },
  variants: {
    size: {
      icon: { icon: 'size-4' },
      'icon-lg': { icon: 'size-4' },
      'icon-sm': { icon: 'size-4' },
      'icon-xl': { icon: 'size-4.5' },
      'icon-xs': { icon: 'size-3.5' },
      lg: { icon: 'size-4' },
      md: { icon: 'size-4' },
      sm: { icon: 'size-4' },
      xl: { icon: 'size-4.5' },
      xs: { icon: 'size-3.5' },
    },
  },
});

export type ButtonIconProps = IconProps;

export interface ButtonProps
  extends useRender.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

function ButtonIcon(props: ButtonIconProps) {
  return <Icon data-slot="button-icon" {...props} />;
}

function ButtonRoot({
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
  // A rendered element reports the state through `aria-disabled`, leaves the
  // tab order and ignores clicks. It also gets `disabled`, which a component
  // such as `Dialog.Trigger` reads and a link ignores.
  const isNativeButton = render === undefined;
  const isDisabled = Boolean(loading || disabled);
  const isBlocked = isDisabled && !isNativeButton;
  const iconSides = getIconSides(children);
  const styles = button({ size });
  const defaultProps = {
    'aria-disabled': (isNativeButton ? loading : isDisabled) || undefined,
    children: (
      <>
        <IconLook className={styles.icon()}>{children}</IconLook>
        {loading ? (
          <Spinner
            aria-hidden
            className={styles.icon({ className: 'absolute' })}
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
    disabled: isDisabled,
    onClickCapture: isBlocked ? preventClick : undefined,
    tabIndex: isBlocked ? -1 : undefined,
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
 * children (`<Button.Icon icon={IconPlus} />`); text, or an element wrapping it
 * (`<span>Add</span>`), is a label.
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

// In the capture phase, so no `onClick` runs: not the button's, the rendered element's or a parent's.
function preventClick(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

/** Runs an action, or links to a page through `render`. */
const Button = Object.assign(ButtonRoot, { Icon: ButtonIcon });

export { Button, button, buttonVariants };
