import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { tv } from '../../lib/tv';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';
import { FormLabel } from './FormLabel';

// Same sizes as `RadioGroup` in @pickle-ui/react.
const radioGroup = tv({
  slots: {
    base: 'gap-2',
    control: 'border-input bg-background items-center justify-center rounded-full border',
    indicator: 'bg-primary rounded-full',
    item: 'disabled:opacity-64',
  },
  variants: {
    checked: {
      // Same dark fill as an unchecked `Checkbox`.
      false: { control: 'dark:bg-input/32' },
      true: { control: 'border-primary' },
    },
    invalid: {
      true: { control: 'border-destructive' },
    },
    labelled: {
      false: { item: 'self-start' },
      true: { item: 'flex-row items-center gap-2' },
    },
    size: {
      md: { control: 'size-4', indicator: 'size-2' },
      sm: { control: 'size-3.5', indicator: 'size-1.5' },
    },
  },
});

const styles = radioGroup();

// Stretches the circle to a 44pt touch target, vertically only when a label widens it.
const controlHitSlop = { md: 14, sm: 15 } as const;
const fieldHitSlop = {
  md: { bottom: 14, top: 14 },
  sm: { bottom: 15, top: 15 },
} as const;

type RadioGroupContextValue = {
  disabled: boolean;
  onSelect: (value: string) => void;
  value: string | undefined;
};

const RadioGroupContext = createContext<null | RadioGroupContextValue>(null);

export type RadioGroupItemProps = Omit<
  React.ComponentProps<typeof Pressable>,
  'children' | 'disabled'
> & {
  /** Class overrides for the row around the circle and label, the dot and the label. */
  classNames?: { field?: string; indicator?: string; label?: string };
  disabled?: boolean;
  /** Marks the choice as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  /** Text next to the circle; pressing it selects the item and names it. */
  label?: React.ReactNode;
  size?: 'md' | 'sm';
  value: string;
};

// Typed by its values, as the web's group is.
export type RadioGroupProps<Value extends string = string> = React.ComponentProps<typeof View> & {
  defaultValue?: Value;
  disabled?: boolean;
  onValueChange?: (value: Value) => void;
  value?: Value;
};

function RadioGroupItem({
  accessibilityState,
  className,
  classNames,
  invalid = false,
  label,
  size = 'md',
  value,
  ...props
}: RadioGroupItemProps) {
  const group = use(RadioGroupContext);
  if (!group) throw new Error('RadioGroup.Item must be inside a RadioGroup.');

  const checked = group.value === value;
  const disabled = group.disabled || Boolean(props.disabled);

  return (
    <Pressable
      accessibilityState={{ ...accessibilityState, checked, disabled }}
      aria-checked={checked}
      aria-disabled={disabled}
      className={styles.item({
        className: label ? classNames?.field : undefined,
        labelled: Boolean(label),
      })}
      hitSlop={label ? fieldHitSlop[size] : controlHitSlop[size]}
      onPress={() => group.onSelect(value)}
      role="radio"
      {...props}
      // After the spread, so the group's `disabled` reaches the item.
      disabled={disabled}
    >
      <View className={styles.control({ checked, className, invalid, size })}>
        <Pop visible={checked}>
          <View className={styles.indicator({ className: classNames?.indicator, size })} />
        </Pop>
      </View>
      {label ? <FormLabel className={classNames?.label}>{label}</FormLabel> : null}
    </Pressable>
  );
}

function RadioGroupRoot<Value extends string>({
  className,
  defaultValue,
  disabled = false,
  onValueChange,
  value,
  ...props
}: RadioGroupProps<Value>) {
  // `value` stays out of the spread: a `View` has none.
  const [selected, setSelected] = useControllableState<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((value: string | undefined) => void) | undefined,
  );

  const context = useMemo(
    () => ({
      disabled,
      onSelect: (next: string) => {
        if (next !== selected) setSelected(next);
      },
      value: selected,
    }),
    [disabled, selected, setSelected],
  );

  return (
    <RadioGroupContext value={context}>
      <View className={styles.base({ className })} role="radiogroup" {...props} />
    </RadioGroupContext>
  );
}

/** Picks one option among a few that stay visible. */
const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItem,
});

export { RadioGroup, RadioGroupItem };
