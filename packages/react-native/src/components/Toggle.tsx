import { toggleStyles } from '@pickle-ui/core/styles/toggle';
import { Children, createContext, use, useMemo } from 'react';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { Button, type ButtonIconProps, type ButtonProps, HIT_SLOP } from './Button';
import { flattenChildren } from './helpers/flattenChildren';
import { useControllableState } from './helpers/useControllableState';

const toggle = tv({
  compoundVariants: [
    // The web joins the toggles from their group. Here each one knows its place.
    {
      className: { base: 'rounded-e-none' },
      orientation: 'horizontal',
      place: ['first', 'middle'],
    },
    {
      className: { base: 'rounded-s-none border-s-0' },
      orientation: 'horizontal',
      place: ['last', 'middle'],
    },
    {
      className: { base: 'rounded-b-none' },
      orientation: 'vertical',
      place: ['first', 'middle'],
    },
    {
      className: { base: 'rounded-t-none border-t-0' },
      orientation: 'vertical',
      place: ['last', 'middle'],
    },
    // The web's fills. Opaque on `outline`: a tint would show the surface under the button.
    {
      className: {
        base: ['bg-input active:bg-input', 'dark:bg-foreground/15 dark:active:bg-foreground/15'],
      },
      pressed: true,
      variant: ['ghost', 'secondary'],
    },
    {
      className: {
        base: [
          'bg-[color-mix(in_srgb,var(--color-popover)_90%,var(--color-foreground))]',
          'active:bg-[color-mix(in_srgb,var(--color-popover)_90%,var(--color-foreground))]',
          'dark:bg-[color-mix(in_srgb,var(--color-popover)_85%,var(--color-foreground))]',
          'dark:active:bg-[color-mix(in_srgb,var(--color-popover)_85%,var(--color-foreground))]',
          'shadow-none',
        ],
      },
      pressed: true,
      variant: 'outline',
    },
  ],
  extend: toggleStyles,
  slots: {
    group: 'self-start',
  },
  variants: {
    invalid: { true: { base: 'border-destructive/36' } },
    place: { first: {}, last: {}, middle: {} },
    pressed: { true: {} },
  },
});

const styles = toggle();

type Orientation = 'horizontal' | 'vertical';

type Place = VariantProps<typeof toggle>['place'];
type ToggleGroupContextValue = Required<Pick<ToggleProps, 'size' | 'variant'>> & {
  disabled: boolean;
  invalid: boolean;
  /** Whether the toggle turned: a `required` group keeps its last one on. */
  onToggle: (value: string) => boolean;
  orientation: Orientation;
  value: string[];
};

const ToggleGroupContext = createContext<null | ToggleGroupContextValue>(null);
/** Where a toggle sits among those it joins. */
const TogglePlaceContext = createContext<Place>(undefined);

export type ToggleGroupProps<Value extends string = string> = Pick<
  ToggleProps,
  'size' | 'variant'
> &
  React.ComponentProps<typeof View> & {
    defaultValue?: Value[];
    disabled?: boolean;
    /** Marks every toggle as invalid, as a field error does on the web. */
    invalid?: boolean;
    /** Lets several toggles be on. */
    multiple?: boolean;
    onValueChange?: (value: Value[]) => void;
    orientation?: Orientation;
    /** Keeps a toggle on: pressing the last one that is on does nothing. */
    required?: boolean;
    /** The `value` of every toggle that is on. */
    value?: Value[];
  };

export type ToggleIconProps = ButtonIconProps;

export type ToggleProps = Omit<ButtonProps, 'children' | 'loading' | 'variant'> &
  Pick<VariantProps<typeof toggle>, 'variant'> & {
    /** As in `Button`. An icon alone needs an `icon*` size and an `accessibilityLabel`. */
    children?: React.ReactNode;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    pressed?: boolean;
    /** Names the toggle in its group's `value`. */
    value?: string;
  };

/** A button's, but it stops at each toggle along the group, so neighbors never share a touch. */
function getHitSlop(size: NonNullable<ToggleProps['size']>, orientation?: Orientation) {
  const hitSlop = HIT_SLOP[size];

  if (!orientation) return hitSlop;

  const { bottom, left, right, top } =
    typeof hitSlop === 'number'
      ? { bottom: hitSlop, left: hitSlop, right: hitSlop, top: hitSlop }
      : hitSlop;

  return orientation === 'horizontal' ? { bottom, top } : { left, right };
}

function getPlace(index: number, count: number): Place {
  if (count === 1) return undefined;
  if (index === 0) return 'first';

  return index === count - 1 ? 'last' : 'middle';
}

/**
 * Toggles that share one value, an array of the pressed ones' `value`. One is on at most, or
 * several with `multiple`; `required` keeps one on. `size` and `variant` reach every `Toggle`.
 */
function ToggleGroup<Value extends string>({
  children,
  className,
  defaultValue = [],
  disabled = false,
  invalid = false,
  multiple = false,
  onValueChange,
  orientation = 'horizontal',
  required = false,
  size = 'md',
  value,
  variant = 'outline',
  ...props
}: ToggleGroupProps<Value>) {
  const [pressed, setPressed] = useControllableState(value, defaultValue, onValueChange);

  const context = useMemo(
    () => ({
      disabled,
      invalid,
      onToggle: (toggled: string) => {
        const isOn = pressed.some((item) => item === toggled);

        if (isOn && required && pressed.length === 1) return false;

        if (isOn) {
          setPressed(pressed.filter((item) => item !== toggled));
        } else {
          setPressed([...(multiple ? pressed : []), toggled as Value]);
        }

        return true;
      },
      orientation,
      size,
      value: pressed,
      variant,
    }),
    [disabled, invalid, multiple, orientation, pressed, required, setPressed, size, variant],
  );

  // `toArray` drops empty children, which take no place.
  const toggles = Children.toArray(flattenChildren(children));

  return (
    <ToggleGroupContext value={context}>
      <View
        className={cn(styles.group({ orientation, variant }), className)}
        role="group"
        {...props}
      >
        {variant === 'outline'
          ? Children.map(toggles, (child, index) => (
              <TogglePlaceContext value={getPlace(index, toggles.length)}>
                {child}
              </TogglePlaceContext>
            ))
          : children}
      </View>
    </ToggleGroupContext>
  );
}

function ToggleIcon(props: ToggleIconProps) {
  return <Button.Icon {...props} />;
}

function ToggleRoot({
  children,
  className,
  defaultPressed = false,
  onPress,
  onPressedChange,
  pressed,
  value,
  ...props
}: ToggleProps) {
  const group = use(ToggleGroupContext);
  const place = use(TogglePlaceContext);
  const [isOnAlone, setOnAlone] = useControllableState(pressed, defaultPressed, onPressedChange);

  const isOn = group && value !== undefined ? group.value.includes(value) : isOnAlone;
  const orientation = group?.orientation;
  const size = props.size ?? group?.size ?? 'md';
  const variant = props.variant ?? group?.variant ?? 'outline';

  return (
    <Button
      // `aria-pressed` doesn't exist on native: a toggle button is checked.
      accessibilityRole="togglebutton"
      aria-checked={isOn}
      className={cn(
        styles.base({ invalid: group?.invalid, orientation, place, pressed: isOn, variant }),
        className,
      )}
      hitSlop={getHitSlop(size, orientation)}
      onPress={(event) => {
        onPress?.(event);

        if (group && value !== undefined && !group.onToggle(value)) return;

        setOnAlone(!isOn);
      }}
      {...props}
      // After the spread, so the group's `disabled` reaches the toggle.
      disabled={group?.disabled || props.disabled}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  );
}

/**
 * A button that stays pressed: mute, favorite, bold. An icon alone needs an `icon` size and an
 * `accessibilityLabel`, which stays the same in both states.
 */
const Toggle = Object.assign(ToggleRoot, { Group: ToggleGroup, Icon: ToggleIcon });

export { Toggle };
