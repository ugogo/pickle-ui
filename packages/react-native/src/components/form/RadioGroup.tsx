import { fieldStyles } from '@pickle-ui/core/styles/field';
import { radioGroupStyles } from '@pickle-ui/core/styles/radio-group';
import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';
import { FormLabel } from './FormLabel';

const radioGroup = tv({
  // Not a variant: the shared ones come after it, so a picked item would keep its primary border.
  compoundVariants: [
    { className: { item: 'border-destructive dark:border-destructive/50' }, invalid: true },
  ],
  extend: radioGroupStyles,
  slots: {
    field: 'disabled:opacity-disabled',
    // The label is measured at the row's full width unless it shrinks.
    label: 'shrink',
  },
  variants: {
    invalid: { true: {} },
    labelled: {
      false: { field: 'self-start' },
      true: { field: fieldStyles().controlLabel() },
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
  const groupInvalid = use(RadioGroupInvalidContext);
  if (!group) throw new Error('RadioGroup.Item must be inside a RadioGroup.');

  const checked = group.value === value;
  const disabled = group.disabled || Boolean(props.disabled);
  const labelled = Boolean(label);

  return (
    <Pressable
      aria-checked={checked}
      className={cn(styles.field({ labelled }), labelled && classNames?.field)}
      hitSlop={labelled ? fieldHitSlop : controlHitSlop[size]}
      onPress={(event) => {
        onPress?.(event);
        group.onSelect(value);
      }}
      role="radio"
      {...props}
      // After the spread, so the group's `disabled` reaches the item.
      disabled={disabled}
    >
      <View
        className={cn(styles.item({ checked, invalid: invalid || groupInvalid, size }), className)}
      >
        <Pop visible={checked}>
          <View className={cn(styles.indicator({ size }), classNames?.indicator)} />
        </Pop>
      </View>
      {labelled ? (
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
