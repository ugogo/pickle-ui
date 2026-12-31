import { toggleDefaults, toggleStyles } from '@pickle-ui/core/styles/toggle';
import { Children, createContext, use, useMemo } from 'react';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { Button, type ButtonIconProps, type ButtonProps, HIT_SLOP } from './Button';
import { flattenChildren } from './helpers/flattenChildren';
import { useControllableState } from './helpers/useControllableState';
import {
  ToggleIndexContext,
  type ToggleOrder,
  useToggleNeighbors,
  useToggleOrder,
} from './helpers/useToggleOrder';

const toggle = tv({
  compoundVariants: [
    // The web joins the toggles from their group. Here each one knows its neighbors.
    {
      className: { base: 'rounded-e-none' },
      joinsNext: true,
      orientation: 'horizontal',
    },
    {
      className: { base: 'rounded-s-none border-s-0' },
      joinsPrevious: true,
      orientation: 'horizontal',
    },
    {
      className: { base: 'rounded-b-none' },
      joinsNext: true,
      orientation: 'vertical',
    },
    {
      className: { base: 'rounded-t-none border-t-0' },
      joinsPrevious: true,
      orientation: 'vertical',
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
    joinsNext: { true: {} },
    joinsPrevious: { true: {} },
    pressed: { true: {} },
  },
});

const styles = toggle();

type Orientation = 'horizontal' | 'vertical';

type ToggleGroupContextValue = Pick<ToggleOrder, 'join' | 'order'> &
  Required<Pick<ToggleProps, 'size' | 'variant'>> & {
    disabled: boolean;
    invalid: boolean;
    onToggle: (value: string) => void;
    orientation: Orientation;
    required: boolean;
    value: string[];
  };

const ToggleGroupContext = createContext<null | ToggleGroupContextValue>(null);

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
    /** Names the toggle in its group's `value`. A group requires one. */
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

/**
 * Toggles that share one value, an array of the pressed ones' `value`. One is on at most, or
 * several with `multiple`; `required` keeps one on. `size` and `variant` reach every `Toggle`.
 */
function ToggleGroup<Value extends string>(props: ToggleGroupProps<Value>): React.ReactElement;
// Its toggles hand it plain strings: only the app knows they are its `Value`s.
function ToggleGroup({
  children,
  className,
  defaultValue = [],
  disabled = false,
  invalid = false,
  multiple = false,
  onValueChange,
  orientation = 'horizontal',
  required = false,
  size = toggleDefaults.size,
  value,
  variant = toggleDefaults.variant,
  ...props
}: ToggleGroupProps) {
  const [selected, setSelected] = useControllableState(value, defaultValue, onValueChange);
  const { join, order } = useToggleOrder();

  const context = useMemo(
    () => ({
      disabled,
      invalid,
      join,
      onToggle: (toggled: string) => {
        if (selected.includes(toggled)) {
          setSelected(selected.filter((item) => item !== toggled));
        } else {
          setSelected([...(multiple ? selected : []), toggled]);
        }
      },
      order,
      orientation,
      required,
      size,
      value: selected,
      variant,
    }),
    [
      disabled,
      invalid,
      join,
      multiple,
      order,
      orientation,
      required,
      selected,
      setSelected,
      size,
      variant,
    ],
  );

  return (
    <ToggleGroupContext value={context}>
      <View
        className={cn(styles.group({ orientation, variant }), className)}
        role="group"
        {...props}
      >
        {Children.map(flattenChildren(children), (child, index) => (
          <ToggleIndexContext value={index}>{child}</ToggleIndexContext>
        ))}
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
  value = '',
  ...props
}: ToggleProps) {
  const group = use(ToggleGroupContext);
  const { joinsNext, joinsPrevious } = useToggleNeighbors(group);
  const [isOnAlone, setOnAlone] = useControllableState(pressed, defaultPressed, onPressedChange);

  if (group && !value) {
    throw new Error('A Toggle in a Toggle.Group must have a value, and not an empty one.');
  }

  const inherited = group ?? toggleDefaults;
  const isDisabled = Boolean(group?.disabled || props.disabled);
  const isOn = group ? group.value.includes(value) : isOnAlone;
  const size = props.size ?? inherited.size;
  const variant = props.variant ?? inherited.variant;

  return (
    <Button
      // `aria-pressed` doesn't exist on native: a toggle button is checked.
      accessibilityRole="togglebutton"
      aria-checked={isOn}
      className={cn(
        styles.base({
          invalid: group?.invalid,
          joinsNext,
          joinsPrevious,
          orientation: group?.orientation,
          pressed: isOn,
          variant,
        }),
        className,
      )}
      hitSlop={getHitSlop(size, group?.orientation)}
      onPress={(event) => {
        onPress?.(event);

        if (group?.required && isOn && group.value.length === 1) return;

        group?.onToggle(value);
        setOnAlone(!isOn);
      }}
      {...props}
      // After the spread, so the group's reach the toggle.
      disabled={isDisabled}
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
