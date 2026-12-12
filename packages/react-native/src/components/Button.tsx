import { variantDefaults, type VariantStyles } from '@pickle-ui/tokens/variant-spec';
import { cva, type VariantProps } from 'class-variance-authority';
import { Children, isValidElement } from 'react';
import { type Insets, Pressable, Text, View } from 'react-native';

import { cn } from '../lib/cn';
import { Spinner } from './Spinner';

// Same variants, sizes and dimensions as `Button` in @pickle-ui/react on a
// phone, with the same text sizes. `hitSlop` stretches every size to a
// 44pt touch target, like the web's `pointer-coarse` hit area.
const defaults = variantDefaults.button;

const buttonVariants = cva(
  'flex-row items-center justify-center gap-2 rounded-lg border disabled:opacity-64',
  {
    defaultVariants: defaults,
    variants: {
      size: {
        icon: 'size-8',
        'icon-lg': 'size-9',
        'icon-sm': 'size-7',
        'icon-xl': 'size-10',
        'icon-xs': 'size-6 rounded-md',
        lg: 'h-9 px-3.5',
        md: 'h-8 px-3',
        sm: 'h-7 gap-1.5 px-2.5',
        xl: 'h-10 px-4',
        xs: 'h-6 gap-1 rounded-md px-2',
      } satisfies VariantStyles<'button', 'size'>,
      variant: {
        default: [
          'border-primary bg-primary shadow-primary/24 shadow-xs',
          'active:bg-primary/90',
          'disabled:shadow-none',
        ],
        destructive: [
          'border-destructive bg-destructive shadow-destructive/24 shadow-xs',
          'active:bg-destructive/90',
          'disabled:shadow-none',
        ],
        ghost: 'active:bg-accent border-transparent',
        'ghost-destructive': 'active:bg-accent border-transparent',
        link: 'border-transparent',
        outline: [
          'border-input bg-popover shadow-xs shadow-black/5',
          'active:bg-accent/50',
          'dark:bg-input/32 dark:active:bg-input/64',
          'disabled:shadow-none',
        ],
        'outline-destructive': [
          'border-input bg-popover shadow-xs shadow-black/5',
          'active:border-destructive/32 active:bg-destructive/4',
          'dark:bg-input/32',
          'disabled:shadow-none',
        ],
        secondary: 'bg-secondary active:bg-secondary/80 border-transparent',
        'secondary-destructive':
          'bg-destructive-subtle active:bg-destructive-subtle/80 border-transparent',
      } satisfies VariantStyles<'button', 'variant'>,
    },
  },
);

const labelVariants = cva('font-sans font-medium', {
  compoundVariants: [{ className: 'underline', pressed: true, variant: 'link' }],
  defaultVariants: { size: 'md', variant: 'default' },
  variants: {
    pressed: { false: '', true: '' },
    size: {
      icon: 'text-sm',
      'icon-lg': 'text-sm',
      'icon-sm': 'text-sm',
      'icon-xl': 'text-sm',
      'icon-xs': 'text-sm',
      lg: 'text-sm',
      md: 'text-sm',
      sm: 'text-sm',
      xl: 'text-base',
      xs: 'text-xs',
    },
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      ghost: 'text-foreground',
      'ghost-destructive': 'text-destructive-subtle-foreground',
      link: 'text-foreground',
      outline: 'text-foreground',
      'outline-destructive': 'text-destructive-subtle-foreground',
      secondary: 'text-secondary-foreground',
      'secondary-destructive': 'text-destructive-subtle-foreground',
    },
  },
});

// Sized and dimmed like the web button's icons, in the label's color.
const spinnerVariants = cva('size-4 opacity-80', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      ghost: 'text-foreground',
      'ghost-destructive': 'text-destructive-subtle-foreground',
      link: 'text-foreground',
      outline: 'text-foreground',
      'outline-destructive': 'text-foreground',
      secondary: 'text-secondary-foreground',
      'secondary-destructive': 'text-destructive-subtle-foreground',
    },
  },
});

// The web's 1px inner highlight on solid buttons. Uniwind draws
// `inset-shadow` outside the view, so a top border on an overlay stands in.
const highlightVariants = cva('absolute inset-0 rounded-lg border-t', {
  variants: {
    pressed: { false: 'border-white/16', true: 'border-black/8' },
    size: {
      icon: '',
      'icon-lg': '',
      'icon-sm': '',
      'icon-xl': '',
      'icon-xs': 'rounded-md',
      lg: '',
      md: '',
      sm: '',
      xl: '',
      xs: 'rounded-md',
    },
  },
});

type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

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

export type ButtonProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> &
  VariantProps<typeof buttonVariants> & {
    /**
     * Text is wrapped in the label; other children, such as icons, render as
     * they are. Icon-only buttons need an `icon*` size and an
     * `accessibilityLabel`.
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

export function Button({
  accessibilityState,
  children,
  className,
  disabled,
  labelClassName,
  loading = false,
  size = defaults.size,
  variant = defaults.variant,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const isSolid = variant === 'default' || variant === 'destructive';
  const iconSides = getIconSides(children);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{
        ...accessibilityState,
        busy: loading,
        disabled: isDisabled,
      }}
      // Before `className`, so a consumer's padding replaces the trim.
      className={cn(
        buttonVariants({ size, variant }),
        iconSides.start && size && iconStartPadding[size],
        iconSides.end && size && iconEndPadding[size],
        className,
      )}
      disabled={isDisabled}
      hitSlop={size ? HIT_SLOP[size] : undefined}
      {...props}
    >
      {({ pressed }) => (
        <>
          {isSolid && !isDisabled ? (
            <View className={highlightVariants({ pressed, size })} pointerEvents="none" />
          ) : null}
          {/* While loading, the content stays in place, invisible, so the
              button keeps its width under the spinner. */}
          {Children.map(children, (child) =>
            typeof child === 'string' || typeof child === 'number' ? (
              <Text
                className={cn(
                  labelVariants({ pressed, size, variant }),
                  loading && 'opacity-0',
                  labelClassName,
                )}
              >
                {child}
              </Text>
            ) : isValidElement(child) ? (
              loading ? (
                <View className="opacity-0">{child}</View>
              ) : (
                child
              )
            ) : null,
          )}
          {loading ? (
            <View className="absolute">
              <Spinner aria-hidden className={spinnerVariants({ variant })} />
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
