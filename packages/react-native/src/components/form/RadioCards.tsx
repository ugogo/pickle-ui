import { createContext, use, useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { tv } from '../../lib/tv';
import { optionCard, optionCardHitSlop } from '../helpers/optionCard';
import { OptionCardContent } from '../helpers/OptionCardContent';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';

// Same slots, classes and order as `RadioCards` in @pickle-ui/react, with the cards' look from
// `optionCard`. Native has no `::after`, so `indicatorDot` draws the web's `after:` dot. React
// Native has no CSS grid: lay the cards out with `flex-row flex-wrap` and a `basis-*` on each card.
const radioCards = tv({
  extend: optionCard,
  slots: {
    base: 'gap-2',
    indicator: [
      'border-input bg-background size-4 shrink-0 rounded-full border',
      'items-center justify-center',
    ],
    indicatorDot: 'bg-primary size-2 rounded-full',
  },
  variants: {
    checked: {
      false: { indicator: 'dark:bg-input/32' },
      true: { indicator: 'border-primary' },
    },
  },
});

const styles = radioCards();

type RadioCardsContextValue = {
  disabled: boolean;
  invalid: boolean;
  onSelect: (value: string) => void;
  value: string | undefined;
};

const RadioCardsContext = createContext<null | RadioCardsContextValue>(null);
const RadioCardsItemContext = createContext(false);

export type RadioCardsIndicatorProps = React.ComponentProps<typeof View>;

export type RadioCardsItemProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  /** Free content. Text is wrapped in the card's label; other children sit on its first line. */
  children?: React.ReactNode;
  /** Marks the card as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  value: string;
};

// Typed by its values, as the web's group is.
export type RadioCardsProps<Value extends string = string> = React.ComponentProps<typeof View> & {
  defaultValue?: Value;
  disabled?: boolean;
  /** Marks every card as invalid, as a field error does on the web. */
  invalid?: boolean;
  onValueChange?: (value: Value) => void;
  value?: Value;
};

function RadioCardsIndicator({ className, ...props }: RadioCardsIndicatorProps) {
  const checked = use(RadioCardsItemContext);

  return (
    <View className={styles.indicator({ checked, className })} {...props}>
      <Pop visible={checked}>
        <View className={styles.indicatorDot()} />
      </Pop>
    </View>
  );
}

// Unlike the web, no press scale: native buttons don't scale either.
function RadioCardsItem({
  accessibilityState,
  children,
  className,
  invalid = false,
  value,
  ...props
}: RadioCardsItemProps) {
  const group = use(RadioCardsContext);
  if (!group) throw new Error('RadioCards.Item must be inside a RadioCards.');

  const checked = group.value === value;
  const disabled = group.disabled || Boolean(props.disabled);

  return (
    <RadioCardsItemContext value={checked}>
      <Pressable
        accessibilityState={{ ...accessibilityState, checked, disabled }}
        aria-checked={checked}
        aria-disabled={disabled}
        className={styles.item({ checked, className, invalid: invalid || group.invalid })}
        hitSlop={optionCardHitSlop}
        onPress={() => group.onSelect(value)}
        role="radio"
        {...props}
        // After the spread, so the group's `disabled` reaches the item.
        disabled={disabled}
      >
        <OptionCardContent checked={checked} invalid={invalid || group.invalid}>
          {children}
        </OptionCardContent>
      </Pressable>
    </RadioCardsItemContext>
  );
}

function RadioCardsRoot<Value extends string>({
  className,
  defaultValue,
  disabled = false,
  invalid = false,
  onValueChange,
  value,
  ...props
}: RadioCardsProps<Value>) {
  // `value` stays out of the spread: a `View` has none.
  const [selected, setSelected] = useControllableState<string | undefined>(
    value,
    defaultValue,
    onValueChange as ((value: string | undefined) => void) | undefined,
  );

  const context = useMemo(
    () => ({
      disabled,
      invalid,
      onSelect: (next: string) => {
        if (next !== selected) setSelected(next);
      },
      value: selected,
    }),
    [disabled, invalid, selected, setSelected],
  );

  return (
    <RadioCardsContext value={context}>
      <View className={styles.base({ className })} role="radiogroup" {...props} />
    </RadioCardsContext>
  );
}

/**
 * Picks one option among a few, each drawn as a card the user taps. `RadioCards.Indicator` adds a
 * radio circle where it is placed.
 */
const RadioCards = Object.assign(RadioCardsRoot, {
  Indicator: RadioCardsIndicator,
  Item: RadioCardsItem,
});

export { RadioCards };
