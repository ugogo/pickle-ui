'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { buttonStyles, getIconSides } from '@pickle-ui/core/styles/button';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { flattenChildren } from './helpers/flattenChildren';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { Spinner } from './Spinner';
import { touch } from './styles/touch';

const button = tv({
  extend: buttonStyles,
  slots: {
    base: [
      'relative inline-flex cursor-pointer whitespace-nowrap',
      'transition-[box-shadow,scale] ease-out-strong',
      'motion-safe:active:scale-96',
      touch.target,
      'disabled:pointer-events-none',
      // `loading`, and a disabled link: neither matches `:disabled`.
      'aria-disabled:pointer-events-none aria-disabled:opacity-disabled',
      'aria-disabled:shadow-none',
      // The text, then the children with a color of their own: a badge, a picture.
      'data-loading:text-transparent',
      // Forced colors draw transparent text.
      'forced-colors:data-loading:text-[ButtonFace]',
      // It keeps its focus, and its fade would leave the ring under 3:1.
      'data-loading:focus-visible:outline-foreground',
      // The spinner comes last.
      'data-loading:*:not-last:opacity-0',
    ],
  },
  variants: {
    variant: {
      default: {
        base: [
          'not-aria-disabled:not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-primary/90',
          'data-pressed:bg-primary/90',
          '[:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)]',
          '[:active,[data-pressed]]:shadow-none',
        ],
      },
      destructive: {
        base: [
          'not-aria-disabled:not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)]',
          'hover:bg-[color-mix(in_srgb,var(--color-destructive)_90%,black)]',
          'data-pressed:bg-[color-mix(in_srgb,var(--color-destructive)_90%,black)]',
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
          // Touch screens have no hover.
          'active:underline',
          'data-pressed:underline',
        ],
      },
      outline: {
        base: [
          'not-dark:bg-clip-padding',
          'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
          'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
          'hover:bg-[color-mix(in_srgb,var(--color-popover)_98%,var(--color-foreground))]',
          'data-pressed:bg-[color-mix(in_srgb,var(--color-popover)_98%,var(--color-foreground))]',
          // Opaque, as in light mode. Mixed with `card`, the middle of the dark surfaces, so the fill
          // stays close to a tint on each of them.
          'dark:bg-[color-mix(in_srgb,var(--color-card)_97.5%,var(--color-foreground))]',
          'dark:hover:bg-[color-mix(in_srgb,var(--color-card)_95%,var(--color-foreground))]',
          'dark:active:bg-[color-mix(in_srgb,var(--color-card)_95%,var(--color-foreground))]',
          'dark:data-pressed:bg-[color-mix(in_srgb,var(--color-card)_95%,var(--color-foreground))]',
          '[:active,[data-pressed]]:shadow-none',
          '[:disabled,[aria-disabled=true],:active,[data-pressed]]:inset-shadow-transparent',
        ],
      },
      'outline-destructive': {
        base: [
          'not-dark:bg-clip-padding',
          'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
          'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
          'hover:border-destructive/32 data-pressed:border-destructive/32',
          'hover:bg-[color-mix(in_srgb,var(--color-popover)_96%,var(--color-destructive))]',
          'data-pressed:bg-[color-mix(in_srgb,var(--color-popover)_96%,var(--color-destructive))]',
          'dark:bg-[color-mix(in_srgb,var(--color-card)_97.5%,var(--color-foreground))]',
          'dark:hover:bg-[color-mix(in_srgb,var(--color-card)_92%,var(--color-destructive))]',
          'dark:active:bg-[color-mix(in_srgb,var(--color-card)_92%,var(--color-destructive))]',
          'dark:data-pressed:bg-[color-mix(in_srgb,var(--color-card)_92%,var(--color-destructive))]',
          '[:active,[data-pressed]]:shadow-none',
          '[:disabled,[aria-disabled=true],:active,[data-pressed]]:inset-shadow-transparent',
        ],
      },
      secondary: { base: 'hover:bg-input/70 data-pressed:bg-input' },
      'secondary-destructive': {
        base: [
          'hover:bg-destructive/12 dark:hover:bg-destructive/22',
          'data-pressed:bg-destructive/16 dark:data-pressed:bg-destructive/28',
        ],
      },
    },
  },
});

export type ButtonIconProps = IconProps;

export type ButtonProps = useRender.ComponentProps<'button'> &
  VariantProps<typeof button> & {
    /** Shows a spinner in place of the content and ignores clicks. The button keeps its focus. */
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
  // A disabled rendered element reports the state through `aria-disabled`, leaves the tab order and
  // ignores clicks. It also gets `disabled`, which a component such as `Dialog.Trigger` reads and a
  // link ignores.
  // A loading button only ignores clicks: `disabled` would drop its focus to the page. Enter in a
  // field clicks the form's submit button, so the form stays blocked too.
  const isNativeButton = render === undefined;
  const isDisabled = Boolean(disabled);
  const isBlocked = loading || (isDisabled && !isNativeButton);
  const iconSides = getIconSides(flattenChildren(children));
  const styles = button({ size, variant });
  const defaultProps = {
    'aria-busy': loading || undefined,
    'aria-disabled': isBlocked || undefined,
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
    // Before `className`, so a consumer's padding replaces the trim.
    className: cn(
      styles.base(),
      styles.label(),
      iconSides.start && styles.iconStart(),
      iconSides.end && styles.iconEnd(),
      className,
    ),
    'data-icon-end': iconSides.end ? '' : undefined,
    'data-icon-start': iconSides.start ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    'data-size': size,
    'data-slot': 'button',
    'data-variant': variant,
    disabled: isDisabled || (loading && !isNativeButton),
    onClickCapture: isBlocked ? preventClick : undefined,
    onKeyDownCapture: isBlocked ? keepPopupClosed : undefined,
    onMouseDownCapture: isBlocked ? stopPropagation : undefined,
    tabIndex: isDisabled && !isNativeButton ? -1 : undefined,
    type: isNativeButton ? (type ?? 'button') : type,
  };

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(defaultProps, props),
    ref,
    render,
  });
}

// `Menu.Trigger` opens on an arrow key. Other keys, such as Escape in a dialog, still go through.
function keepPopupClosed(event: React.KeyboardEvent) {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') event.stopPropagation();
}

// In the capture phase, so no `onClick` runs: not the button's, the rendered element's or a parent's.
function preventClick(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

function stopPropagation(event: React.SyntheticEvent) {
  event.stopPropagation();
}

/** Runs an action, or links to a page through `render`. */
const Button = Object.assign(ButtonRoot, { Icon: ButtonIcon });

export { Button };
