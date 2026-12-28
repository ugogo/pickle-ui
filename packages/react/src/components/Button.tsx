'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { buttonStyles } from '@pickle-ui/core/styles/button';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { Spinner } from './Spinner';
import { touch } from './styles/touch';

const button = tv({
  extend: buttonStyles,
  slots: {
    base: [
      'relative inline-flex cursor-pointer whitespace-nowrap',
      'transition-[scale] ease-out-strong motion-safe:active:scale-[0.96]',
      touch.target,
      'disabled:pointer-events-none',
      'aria-disabled:pointer-events-none aria-disabled:opacity-64',
    ],
  },
  variants: {
    variant: {
      default: { base: 'hover:bg-primary/90 data-pressed:bg-primary/90' },
      destructive: { base: 'hover:bg-destructive/90 data-pressed:bg-destructive/90' },
      ghost: { base: 'hover:bg-accent data-pressed:bg-accent' },
      'ghost-destructive': { base: 'hover:bg-accent data-pressed:bg-accent' },
      link: {
        base: [
          'underline-offset-4 hover:underline data-pressed:underline',
          'motion-safe:active:scale-100',
        ],
      },
      outline: {
        base: [
          'hover:bg-accent/50 data-pressed:bg-accent/50',
          'dark:data-pressed:bg-input/64 dark:hover:bg-input/64',
        ],
      },
      'outline-destructive': {
        base: [
          'hover:border-destructive/32 hover:bg-destructive/4',
          'data-pressed:border-destructive/32 data-pressed:bg-destructive/4',
        ],
      },
      secondary: { base: 'hover:bg-secondary/90 data-pressed:bg-secondary/80' },
      'secondary-destructive': {
        base: 'hover:bg-destructive-subtle/90 data-pressed:bg-destructive-subtle/80',
      },
    },
  },
});

export type ButtonIconProps = IconProps;

export type ButtonProps = Omit<VariantProps<typeof button>, 'loading'> &
  useRender.ComponentProps<'button'> & {
    /** Shows a spinner in place of the content and disables the button. */
    loading?: boolean;
  };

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
  const isDisabled = Boolean(disabled || loading);
  const isBlocked = isDisabled && !isNativeButton;
  const styles = button({ size, variant });
  const defaultProps = {
    'aria-disabled': (isNativeButton ? loading : isDisabled) || undefined,
    children: (
      <>
        <IconLook icon={styles.icon()}>{children}</IconLook>
        {loading ? (
          <Spinner
            aria-hidden
            className={cn(styles.label(), styles.icon(), 'absolute')}
            data-slot="button-loading-indicator"
          />
        ) : null}
      </>
    ),
    className: styles.base({ className: [styles.label({ loading }), className] }),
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

// In the capture phase, so no `onClick` runs: not the button's, the rendered element's or a parent's.
function preventClick(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

/** Runs an action, or links to a page through `render`. */
const Button = Object.assign(ButtonRoot, { Icon: ButtonIcon });

export { Button };
