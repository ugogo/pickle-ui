import { buttonStyles, getIconSides } from '@pickle-ui/core/styles/button';
import { Children } from 'react';
import { type Insets, Pressable, View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { Spinner } from './Spinner';

const button = tv({
  compoundVariants: [{ className: { label: 'underline' }, pressed: true, variant: 'link' }],
  extend: buttonStyles,
  slots: {
    // The web's 1px inner highlight on solid buttons. Uniwind draws `inset-shadow` outside the
    // view, so a top border on an overlay stands in.
    highlight: 'absolute inset-0 rounded-lg border-t',
    label: 'font-sans',
  },
  variants: {
    // The content keeps its place, so the button keeps its width under the spinner.
    loading: { true: { icon: 'opacity-0', label: 'opacity-0' } },
    pressed: {
      false: { highlight: 'border-white/16' },
      true: { highlight: 'border-black/8' },
    },
    size: {
      'icon-xs': { highlight: 'rounded-md' },
      xs: { highlight: 'rounded-md' },
    },
  },
});

// `pressed` is the button's own state, not a prop.
type ButtonVariants = Omit<VariantProps<typeof button>, 'pressed'>;

// Half the gap between each size and a 44pt touch target, vertical only for
// buttons with a label, whose width already reaches it.
const HIT_SLOP: Record<NonNullable<ButtonVariants['size']>, Insets | number> = {
  icon: 6,
  'icon-lg': 4,
  'icon-sm': 8,
  'icon-xl': 2,
  'icon-xs': 10,
  lg: { bottom: 4, top: 4 },
  md: { bottom: 6, top: 6 },
  sm: { bottom: 8, top: 8 },
  xl: { bottom: 2, top: 2 },
  xs: { bottom: 10, top: 10 },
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
    labelClassName?: string;
    /** Shows a spinner in place of the content and disables the button. */
    loading?: boolean;
  };

function ButtonIcon(props: ButtonIconProps) {
  return <Icon {...props} />;
}

function ButtonRoot({
  children,
  className,
  disabled,
  labelClassName,
  loading = false,
  size = 'md',
  variant = 'default',
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const isHighlighted = !isDisabled && (variant === 'default' || variant === 'destructive');
  const iconSides = getIconSides(Children.toArray(children));
  const styles = button({ size, variant });

  return (
    <Pressable
      accessibilityRole="button"
      aria-busy={loading}
      // Before `className`, so a consumer's padding replaces the trim.
      className={styles.base({
        className: [
          iconSides.start && styles.iconStart(),
          iconSides.end && styles.iconEnd(),
          className,
        ],
      })}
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
            icon={styles.icon({ loading })}
            label={styles.label({ className: labelClassName, loading, pressed })}
          >
            {children}
          </IconLook>
          {loading ? (
            <Spinner aria-hidden className={cn(styles.label(), styles.icon(), 'absolute')} />
          ) : null}
        </>
      )}
    </Pressable>
  );
}

/** Runs an action when pressed. */
const Button = Object.assign(ButtonRoot, { Icon: ButtonIcon });

export { Button };
