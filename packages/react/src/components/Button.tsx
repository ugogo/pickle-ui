'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { button as sharedButton } from '@pickle-ui/core/styles/button';
import { type ClassValue } from 'clsx';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { Spinner } from './Spinner';
import { touch } from './styles/touch';

/** What only the web draws: hover, inner shadows, transitions. The rest is in the shared styles. */
const button = tv({
  extend: sharedButton,
  slots: {
    base: [
      'relative inline-flex shrink-0 cursor-pointer whitespace-nowrap',
      'transition-[box-shadow,scale] ease-out-strong',
      'motion-safe:active:scale-[0.96]',
      touch.target,
      'disabled:pointer-events-none',
      'aria-disabled:pointer-events-none aria-disabled:opacity-64',
      'data-loading:text-transparent',
    ],
  },
  variants: {
    size: {
      'icon-xs': { base: 'in-data-[slot=input-group]:rounded-sm' },
      xs: { base: 'in-data-[slot=input-group]:rounded-sm' },
    },
    variant: {
      default: {
        base: [
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-primary/90',
          'data-pressed:bg-primary/90',
          '[:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)]',
          '[:active,[data-pressed]]:shadow-none',
        ],
      },
      destructive: {
        base: [
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-destructive/90',
          'data-pressed:bg-destructive/90',
          '[:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)]',
          '[:active,[data-pressed]]:shadow-none',
        ],
      },
      ghost: { base: 'hover:bg-accent data-pressed:bg-accent' },
      'ghost-destructive': { base: 'hover:bg-accent data-pressed:bg-accent' },
      link: {
        base: [
          'underline-offset-4',
          'motion-safe:active:scale-100',
          'hover:underline',
          'data-pressed:underline',
        ],
      },
      outline: {
        base: [
          'not-dark:bg-clip-padding',
          'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
          'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
          'hover:bg-accent/50',
          'data-pressed:bg-accent/50',
          'dark:data-pressed:bg-input/64 dark:hover:bg-input/64',
          '[:active,[data-pressed]]:shadow-none',
          '[:disabled,:active,[data-pressed]]:inset-shadow-transparent',
        ],
      },
      'outline-destructive': {
        base: [
          'not-dark:bg-clip-padding',
          'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
          'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
          'hover:border-destructive/32 hover:bg-destructive/4',
          'data-pressed:border-destructive/32 data-pressed:bg-destructive/4',
          '[:active,[data-pressed]]:shadow-none',
          '[:disabled,:active,[data-pressed]]:inset-shadow-transparent',
        ],
      },
      secondary: { base: 'hover:bg-secondary/90 data-pressed:bg-secondary/80' },
      'secondary-destructive': {
        base: 'hover:bg-destructive-subtle/90 data-pressed:bg-destructive-subtle/80',
      },
    },
  },
});

type ButtonVariants = VariantProps<typeof button>;

/** The classes of a button as one string, for an element `Button` doesn't render. */
const buttonVariants = Object.assign(
  ({ className, size, variant }: ButtonVariants & { className?: ClassValue } = {}) => {
    const styles = button({ size, variant });

    return cn(styles.base(), styles.label(), className);
  },
  { variants: button.variants },
);

export type ButtonIconProps = IconProps;

export interface ButtonProps extends ButtonVariants, useRender.ComponentProps<'button'> {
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
  const styles = button({ size, variant });
  const defaultProps = {
    'aria-disabled': (isNativeButton ? loading : isDisabled) || undefined,
    children: (
      <>
        <IconLook className={styles.icon()}>{children}</IconLook>
        {loading ? (
          <Spinner
            aria-hidden
            className={cn(styles.label(), styles.icon(), styles.spinner(), 'absolute')}
            data-slot="button-loading-indicator"
          />
        ) : null}
      </>
    ),
    // Before `className`, so a consumer's padding replaces the trim.
    className: buttonVariants({
      className: [
        iconSides.start && styles.iconStart(),
        iconSides.end && styles.iconEnd(),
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

export { Button, buttonVariants };
