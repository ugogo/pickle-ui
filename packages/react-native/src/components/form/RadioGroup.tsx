import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';
import { FormLabel } from './FormLabel';

const radioGroup = tv({
  slots: {
    base: 'gap-2',
    control: 'border-input bg-background items-center justify-center rounded-full border',
    indicator: 'bg-primary rounded-full',
    item: 'disabled:opacity-disabled',
    // The label is measured at the row's full width unless it shrinks.
    label: 'shrink',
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

// Stretches the circle to a 44pt touch target.
const controlHitSlop = { md: 14, sm: 15 } as const;
// Half the gap between rows: any further, a tap on a row's last points would pick the next one.
const fieldHitSlop = { bottom: 4, top: 4 } as const;

type RadioGroupContextValue = {
  disabled: boolean;
  onSelect: (value: string) => void;
  value: null | string | undefined;
};

const RadioGroupContext = createContext<null | RadioGroupContextValue>(null);
/** Marks every option of a `RadioCards` or of a form field as invalid. */
const RadioGroupInvalidContext = createContext(false);

export type RadioGroupItemProps = Omit<
  React.ComponentProps<typeof Pressable>,
  'children' | 'disabled'
> & {
  /** Class overrides for the row around the circle and label, the dot and the label. */
  classNames?: Partial<Record<'field' | 'indicator' | 'label', string>>;
  disabled?: boolean;
  /** Marks the choice as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  /** Text next to the circle; pressing it selects the item and names it. */
  label?: React.ReactNode;
  size?: 'md' | 'sm';
  value: string;
};

export type RadioGroupProps<Value extends string = string> = React.ComponentProps<typeof View> & {
  defaultValue?: Value;
  disabled?: boolean;
  onValueChange?: (value: Value) => void;
  /** The `value` of the picked item. `null` picks none. */
  value?: null | Value;
};

function RadioGroupItem({
  className,
  classNames,
  invalid = false,
  label,
  onPress,
  size = 'md',
  value,
  ...props
}: RadioGroupItemProps) {
  const group = use(RadioGroupContext);
  const isGroupInvalid = use(RadioGroupInvalidContext);
  if (!group) throw new Error('RadioGroup.Item must be inside a RadioGroup.');

  const isChecked = group.value === value;
  const isDisabled = group.disabled || Boolean(props.disabled);
  const isLabelled = Boolean(label);

  return (
    <Pressable
      aria-checked={isChecked}
      className={cn(styles.item({ labelled: isLabelled }), isLabelled && classNames?.field)}
      hitSlop={isLabelled ? fieldHitSlop : controlHitSlop[size]}
      onPress={(event) => {
        onPress?.(event);
        group.onSelect(value);
      }}
      role="radio"
      {...props}
      // After the spread, so the group's `disabled` reaches the item.
      disabled={isDisabled}
    >
      <View
        className={cn(
          styles.control({ checked: isChecked, invalid: invalid || isGroupInvalid, size }),
          className,
        )}
      >
        <Pop visible={isChecked}>
          <View className={cn(styles.indicator({ size }), classNames?.indicator)} />
        </Pop>
      </View>
      {isLabelled ? (
        <FormLabel className={cn(styles.label(), classNames?.label)}>{label}</FormLabel>
      ) : null}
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
  const [selected, setSelected] = useControllableState<null | Value, undefined | Value>(
    value,
    defaultValue,
    (next) => {
      if (next !== null) onValueChange?.(next);
    },
  );

  const context = useMemo(
    () => ({
      disabled,
      onSelect: (next: string) => {
        if (next !== selected) setSelected(next as Value);
      },
      value: selected,
    }),
    [disabled, selected, setSelected],
  );

  return (
    <RadioGroupContext value={context}>
      <View className={cn(styles.base(), className)} role="radiogroup" {...props} />
    </RadioGroupContext>
  );
}

/** Picks one option among a few that stay visible. */
const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItem,
});

export { RadioGroup, RadioGroupContext, RadioGroupInvalidContext };
