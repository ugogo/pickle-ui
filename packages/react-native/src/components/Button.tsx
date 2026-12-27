import { Children, isValidElement } from 'react';
import { type Insets, Pressable, Text, View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { joinText } from './helpers/labelText';
import { Spinner } from './Spinner';

const button = tv({
  compoundVariants: [{ className: { label: 'underline' }, pressed: true, variant: 'link' }],
  slots: {
    base: 'flex-row items-center justify-center gap-2 rounded-lg border disabled:opacity-64',
    // The web's 1px inner highlight on solid buttons. Uniwind draws
    // `inset-shadow` outside the view, so a top border on an overlay stands in.
    highlight: 'absolute inset-0 rounded-lg border-t',
    // The web's `[&_svg]` classes.
    icon: '-mx-0.5 size-4 opacity-80',
    label: 'font-sans font-medium',
    // Sized and dimmed like the web button's icons, in the label's color.
    spinner: 'size-4 opacity-80',
  },
  variants: {
    pressed: {
      false: { highlight: 'border-white/16' },
      true: { highlight: 'border-black/8' },
    },
    size: {
      icon: { base: 'size-8', label: 'text-sm' },
      'icon-lg': { base: 'size-9', label: 'text-sm' },
      'icon-sm': { base: 'size-7', label: 'text-sm' },
      'icon-xl': { base: 'size-10', icon: 'size-4.5', label: 'text-sm', spinner: 'size-4.5' },
      'icon-xs': {
        base: 'size-6 rounded-md',
        highlight: 'rounded-md',
        icon: 'size-3.5',
        label: 'text-sm',
        spinner: 'size-3.5',
      },
      lg: { base: 'h-9 px-3.5', label: 'text-sm' },
      md: { base: 'h-8 px-3', label: 'text-sm' },
      sm: { base: 'h-7 gap-1.5 px-2.5', label: 'text-sm' },
      xl: { base: 'h-10 px-4', icon: 'size-4.5', label: 'text-base', spinner: 'size-4.5' },
      xs: {
        base: 'h-6 gap-1 rounded-md px-2',
        highlight: 'rounded-md',
        icon: 'size-3.5',
        label: 'text-xs',
        spinner: 'size-3.5',
      },
    },
    variant: {
      default: {
        base: [
          'border-primary bg-primary shadow-primary/24 shadow-xs',
          'active:bg-primary/90',
          'disabled:shadow-none',
        ],
        label: 'text-primary-foreground',
        spinner: 'text-primary-foreground',
      },
      destructive: {
        base: [
          'border-destructive bg-destructive shadow-destructive/24 shadow-xs',
          'active:bg-destructive/90',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-foreground',
        spinner: 'text-destructive-foreground',
      },
      ghost: {
        base: 'active:bg-accent border-transparent',
        label: 'text-foreground',
        spinner: 'text-foreground',
      },
      'ghost-destructive': {
        base: 'active:bg-accent border-transparent',
        label: 'text-destructive-subtle-foreground',
        spinner: 'text-destructive-subtle-foreground',
      },
      link: {
        base: 'border-transparent',
        label: 'text-foreground',
        spinner: 'text-foreground',
      },
      outline: {
        base: [
          'border-input bg-popover shadow-xs shadow-black/5',
          'active:bg-accent/50',
          'dark:bg-input/32 dark:active:bg-input/64',
          'disabled:shadow-none',
        ],
        label: 'text-foreground',
        spinner: 'text-foreground',
      },
      'outline-destructive': {
        base: [
          'border-input bg-popover shadow-xs shadow-black/5',
          'active:border-destructive/32 active:bg-destructive/4',
          'dark:bg-input/32',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-subtle-foreground',
        spinner: 'text-foreground',
      },
      secondary: {
        base: 'bg-secondary active:bg-secondary/80 border-transparent',
        label: 'text-secondary-foreground',
        spinner: 'text-secondary-foreground',
      },
      'secondary-destructive': {
        base: 'bg-destructive-subtle active:bg-destructive-subtle/80 border-transparent',
        label: 'text-destructive-subtle-foreground',
        spinner: 'text-destructive-subtle-foreground',
      },
    },
  },
});

type ButtonSize = NonNullable<ButtonVariants['size']>;
// `pressed` is the button's own state, not a prop.
type ButtonVariants = Omit<VariantProps<typeof button>, 'pressed'>;

// Half the gap between each size and a 44pt touch target, vertical only for
// buttons with a label, whose width already reaches it.
const HIT_SLOP: Record<ButtonSize, Insets | number> = {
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

// 2px less than the size's padding on the side holding an icon, like the web.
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
  const isSolid = variant === 'default' || variant === 'destructive';
  const iconSides = getIconSides(children);
  const styles = button({ size, variant });

  return (
    <Pressable
      accessibilityRole="button"
      aria-busy={loading}
      // Before `className`, so a consumer's padding replaces the trim.
      className={styles.base({
        className: [
          iconSides.start && iconStartPadding[size],
          iconSides.end && iconEndPadding[size],
          className,
        ],
      })}
      disabled={isDisabled}
      hitSlop={HIT_SLOP[size]}
      {...props}
    >
      {({ pressed }) => (
        <>
          {isSolid && !isDisabled ? (
            <View className={styles.highlight({ pressed })} pointerEvents="none" />
          ) : null}
          {/* While loading, the content stays in place, invisible, so the
              button keeps its width under the spinner. */}
          <IconLook icon={styles.icon()} label={styles.label({ className: labelClassName })}>
            {Children.map(joinText(children), (child) =>
              typeof child === 'string' ? (
                <Text
                  className={styles.label({
                    className: [loading && 'opacity-0', labelClassName],
                    pressed,
                  })}
                >
                  {child}
                </Text>
              ) : loading ? (
                <View className="opacity-0">{child}</View>
              ) : (
                child
              ),
            )}
          </IconLook>
          {loading ? (
            <View className="absolute">
              <Spinner aria-hidden className={styles.spinner()} />
            </View>
          ) : null}
        </>
      )}
    </Pressable>
  );
}

/** Which ends hold an icon (an element without children) next to a label. */
function getIconSides(children: React.ReactNode) {
  const items = Children.toArray(children);
  const isIcon = (item: React.ReactNode) =>
    isValidElement<{ children?: React.ReactNode }>(item) && item.props.children == null;
  const hasLabel = (rest: React.ReactNode[]) => rest.some((item) => !isIcon(item));

  return {
    end: isIcon(items[items.length - 1]) && hasLabel(items.slice(0, -1)),
    start: isIcon(items[0]) && hasLabel(items.slice(1)),
  };
}

/** Runs an action when pressed. */
const Button = Object.assign(ButtonRoot, { Icon });

export { Button };
