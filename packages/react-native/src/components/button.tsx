import { buttonStyles, getIconSides } from '@pickle-ui/core/styles/button';
import { Children, use } from 'react';
import { type Insets, Pressable, View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { FadedContext } from './helpers/faded-context';
import { flattenChildren } from './helpers/flatten-children';
import { Icon, IconLook, type IconProps } from './helpers/icon';
import { joinText } from './helpers/label-text';
import { Spinner } from './spinner';

const button = tv({
  compoundVariants: [{ className: { label: 'underline' }, pressed: true, variant: 'link' }],
  extend: buttonStyles,
  slots: {
    // Around an icon, a badge or another child while the button loads.
    hidden: 'flex-row items-center opacity-0',
    // The web's 1px inner highlight on solid buttons. Uniwind draws `inset-shadow` outside the
    // view, so a top border on an overlay stands in.
    highlight: 'absolute inset-0 rounded-lg border-t',
    label: 'shrink font-sans',
  },
  variants: {
    faded: { true: { base: 'disabled:opacity-100' } },
    // The content keeps its place, so the button keeps its width under the spinner.
    loading: { true: { label: 'opacity-0' } },
    pressed: {
      false: { highlight: 'border-white/16' },
      true: { highlight: 'border-black/8' },
    },
    size: {
      'icon-xs': { highlight: 'rounded-md' },
      xs: { highlight: 'rounded-md' },
    },
    // The web's dark fills are opaque.
    variant: {
      outline: { base: 'dark:bg-input/32 dark:active:bg-input/64' },
      'outline-destructive': { base: 'dark:bg-input/32 dark:active:bg-destructive/8' },
    },
  },
});

// `faded` and `pressed` are the button's own states, not props.
type ButtonVariants = Omit<VariantProps<typeof button>, 'faded' | 'pressed'>;

// Half the gap between each size and a 44pt touch target. A label's width reaches it from `md` up.
// Below, a short one ("OK") falls up to 9pt short: 4pt a side, as buttons can sit 8pt apart.
const HIT_SLOP: Record<NonNullable<ButtonVariants['size']>, Insets | number> = {
  icon: 4,
  'icon-lg': 2,
  'icon-sm': 6,
  'icon-xs': 10,
  lg: { bottom: 2, top: 2 },
  md: { bottom: 4, top: 4 },
  sm: { bottom: 6, left: 4, right: 4, top: 6 },
  xs: { bottom: 10, left: 4, right: 4, top: 10 },
};

export type ButtonIconProps = IconProps;

export type ButtonProps = ButtonVariants &
  Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
    /**
     * Text is wrapped in the label, and `Button.Icon` takes its color. Other
     * children render as they are. Icon-only buttons need an `icon*` size and
     * an `accessibilityLabel`.
     */
    children: React.ReactNode;
    classNames?: Partial<Record<'label', string>>;
    /** Shows a spinner in place of the content and disables the button. */
    loading?: boolean;
  };

function ButtonIcon(props: ButtonIconProps) {
  return <Icon {...props} />;
}

function ButtonRoot({
  children,
  className,
  classNames,
  disabled,
  loading = false,
  size = 'md',
  variant = 'default',
  ...props
}: ButtonProps) {
  const isFaded = use(FadedContext);
  const isDisabled = Boolean(disabled || loading);
  const isHighlighted = !isDisabled && (variant === 'default' || variant === 'destructive');
  const iconSides = getIconSides(flattenChildren(children));
  const styles = button({ size, variant });

  return (
    <Pressable
      accessibilityRole="button"
      aria-busy={loading}
      // Before `className`, so a consumer's padding replaces the trim.
      className={cn(
        styles.base({ faded: isFaded }),
        iconSides.start && styles.iconStart(),
        iconSides.end && styles.iconEnd(),
        className,
      )}
      disabled={isDisabled}
      hitSlop={HIT_SLOP[size]}
      {...props}
    >
      {({ pressed }) => (
        <>
          {isHighlighted ? (
            <View className={styles.highlight({ pressed })} pointerEvents="none" />
          ) : null}
          <IconLook
            icon={styles.icon()}
            label={cn(styles.label({ loading, pressed }), classNames?.label)}
            numberOfLines={1}
          >
            {loading ? hideElements(children, styles.hidden()) : children}
          </IconLook>
          {loading ? (
            <Spinner aria-hidden className={cn(styles.label(), styles.icon(), 'absolute')} />
          ) : null}
        </>
      )}
    </Pressable>
  );
}

/** Hides what the label's `opacity-0` doesn't reach: the children that aren't text. */
function hideElements(children: React.ReactNode, className: string) {
  return Children.map(joinText(children), (child) =>
    typeof child === 'string' ? child : <View className={className}>{child}</View>,
  );
}

/** Runs an action when pressed. */
const Button = Object.assign(ButtonRoot, { Icon: ButtonIcon });

export { Button, HIT_SLOP };
