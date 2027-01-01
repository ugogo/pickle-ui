import { radioGroupStyles } from '@pickle-ui/core/styles/radio-group';
import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { field } from '../helpers/field';
import { Pop } from '../helpers/pop';
import { useControllableState } from '../helpers/use-controllable-state';
import { FormLabel } from './form-label';

const radioGroup = tv({
  // Not a variant: the shared ones come after it, so a picked item would keep its primary border.
  compoundVariants: [{ className: { item: 'border-destructive shadow-none' }, invalid: true }],
  extend: radioGroupStyles,
  variants: {
    invalid: { true: {} },
  },
});

const styles = radioGroup();
const fieldSlots = field();

// Stretches the circle to a 44pt touch target.
const controlHitSlop = { md: 14, sm: 15 } as const;
// Half the gap between rows: any further, a tap on a row's last points would pick the next one.
const fieldHitSlop = { bottom: 4, top: 4 } as const;

type RadioGroupContextValue = {
  disabled: boolean;
  invalid: boolean;
  onSelect: (value: string) => void;
  value: null | string | undefined;
};

const RadioGroupContext = createContext<null | RadioGroupContextValue>(null);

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
  /** Marks every option as invalid, as a field error does on the web. */
  invalid?: boolean;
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
  if (!group) throw new Error('RadioGroup.Item must be inside a RadioGroup.');

  const isChecked = group.value === value;
  const isDisabled = group.disabled || Boolean(props.disabled);
  const isLabelled = Boolean(label);

  return (
    <Pressable
      aria-checked={isChecked}
      className={cn(
        fieldSlots.controlRow({ labelled: isLabelled }),
        isLabelled && classNames?.field,
      )}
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
          styles.item({
            checked: isChecked,
            disabled: isDisabled,
            invalid: invalid || group.invalid,
            labelled: isLabelled,
            size,
          }),
          className,
        )}
      >
        <Pop visible={isChecked}>
          <View className={cn(styles.indicator({ size }), classNames?.indicator)} />
        </Pop>
      </View>
      {isLabelled ? (
        <FormLabel className={cn(fieldSlots.controlRowLabel(), classNames?.label)}>
          {label}
        </FormLabel>
      ) : null}
    </Pressable>
  );
}

function RadioGroupRoot<Value extends string>({
  className,
  defaultValue,
  disabled = false,
  invalid = false,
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
      invalid,
      onSelect: (next: string) => {
        if (next !== selected) setSelected(next as Value);
      },
      value: selected,
    }),
    [disabled, invalid, selected, setSelected],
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

export { RadioGroup, RadioGroupContext };
