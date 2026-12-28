import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { optionCard, optionCardHitSlop } from '../helpers/optionCard';
import { OptionCardContent } from '../helpers/OptionCardContent';
import { useControllableState } from '../helpers/useControllableState';
import { CheckboxBox } from './Checkbox';

const checkboxCards = tv({
  extend: optionCard,
  slots: {
    base: 'gap-2',
  },
});

const styles = checkboxCards();

type CheckboxCardsContextValue = {
  disabled: boolean;
  invalid: boolean;
  onToggle: (value: string) => void;
  value: string[];
};

const CheckboxCardsContext = createContext<CheckboxCardsContextValue | null>(null);
const CheckboxCardsItemContext = createContext(false);

export type CheckboxCardsIndicatorProps = Omit<React.ComponentProps<typeof View>, 'children'>;

export type CheckboxCardsItemProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  /** Free content. Text is wrapped in the card's label; other children sit on its first line. */
  children?: React.ReactNode;
  /** Marks the card as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  value: string;
};

export type CheckboxCardsProps = React.ComponentProps<typeof View> & {
  defaultValue?: string[];
  disabled?: boolean;
  /** Marks every card as invalid, as a field error does on the web. */
  invalid?: boolean;
  onValueChange?: (value: string[]) => void;
  /** The `value` of every checked card. */
  value?: string[];
};

function CheckboxCardsIndicator(props: CheckboxCardsIndicatorProps) {
  const isChecked = use(CheckboxCardsItemContext);

  // The card fades when disabled and shows the error, so the box stays plain.
  return (
    <CheckboxBox
      checked={isChecked}
      disabled={false}
      indeterminate={false}
      invalid={false}
      size="md"
      {...props}
    />
  );
}

// Unlike the web, no press scale: native buttons don't scale either.
function CheckboxCardsItem({
  children,
  className,
  invalid = false,
  onPress,
  value,
  ...props
}: CheckboxCardsItemProps) {
  const group = use(CheckboxCardsContext);
  if (!group) throw new Error('CheckboxCards.Item must be inside a CheckboxCards.');

  const isChecked = group.value.includes(value);
  const isDisabled = group.disabled || Boolean(props.disabled);

  return (
    <CheckboxCardsItemContext value={isChecked}>
      <Pressable
        aria-checked={isChecked}
        className={cn(
          styles.item({
            checked: isChecked,
            disabled: isDisabled,
            invalid: invalid || group.invalid,
          }),
          className,
        )}
        hitSlop={optionCardHitSlop}
        onPress={(event) => {
          onPress?.(event);
          group.onToggle(value);
        }}
        role="checkbox"
        {...props}
        // After the spread, so the group's `disabled` reaches the item.
        disabled={isDisabled}
      >
        <OptionCardContent checked={isChecked} invalid={invalid || group.invalid}>
          {children}
        </OptionCardContent>
      </Pressable>
    </CheckboxCardsItemContext>
  );
}

function CheckboxCardsRoot({
  className,
  defaultValue = [],
  disabled = false,
  invalid = false,
  onValueChange,
  value,
  ...props
}: CheckboxCardsProps) {
  const [checked, setChecked] = useControllableState(value, defaultValue, onValueChange);

  const context = useMemo(
    () => ({
      disabled,
      invalid,
      onToggle: (next: string) =>
        setChecked(
          checked.includes(next) ? checked.filter((item) => item !== next) : [...checked, next],
        ),
      value: checked,
    }),
    [checked, disabled, invalid, setChecked],
  );

  return (
    <CheckboxCardsContext value={context}>
      <View className={cn(styles.base(), className)} role="group" {...props} />
    </CheckboxCardsContext>
  );
}

/**
 * Picks any number of options among a few, each drawn as a card the user taps.
 * `CheckboxCards.Indicator` adds a checkbox where it is placed.
 */
const CheckboxCards = Object.assign(CheckboxCardsRoot, {
  Indicator: CheckboxCardsIndicator,
  Item: CheckboxCardsItem,
});

export { CheckboxCards };
