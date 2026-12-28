import { createContext, use } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { optionCard, optionCardHitSlop } from '../helpers/optionCard';
import { OptionCardContent } from '../helpers/OptionCardContent';
import { Pop } from '../helpers/Pop';
import {
  RadioGroup,
  RadioGroupContext,
  RadioGroupInvalidContext,
  type RadioGroupProps,
} from './RadioGroup';

// Native has no `::after`, so `indicatorDot` draws the web's `after:` dot.
const radioCards = tv({
  extend: optionCard,
  slots: {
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

const RadioCardsItemContext = createContext(false);

export type RadioCardsIndicatorProps = React.ComponentProps<typeof View>;

export type RadioCardsItemProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  /** Free content. Text is wrapped in the card's label; other children sit on its first line. */
  children?: React.ReactNode;
  /** Marks the card as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  value: string;
};

export type RadioCardsProps<Value extends string = string> = RadioGroupProps<Value> & {
  /** Marks every card as invalid, as a field error does on the web. */
  invalid?: boolean;
};

function RadioCardsIndicator({ className, ...props }: RadioCardsIndicatorProps) {
  const isChecked = use(RadioCardsItemContext);

  return (
    <View className={cn(styles.indicator({ checked: isChecked }), className)} {...props}>
      <Pop visible={isChecked}>
        <View className={styles.indicatorDot()} />
      </Pop>
    </View>
  );
}

// Unlike the web, no press scale: native buttons don't scale either.
function RadioCardsItem({
  children,
  className,
  invalid = false,
  onPress,
  value,
  ...props
}: RadioCardsItemProps) {
  const group = use(RadioGroupContext);
  const isGroupInvalid = use(RadioGroupInvalidContext);
  if (!group) throw new Error('RadioCards.Item must be inside a RadioCards.');

  const isChecked = group.value === value;
  const isDisabled = group.disabled || Boolean(props.disabled);

  return (
    <RadioCardsItemContext value={isChecked}>
      <Pressable
        aria-checked={isChecked}
        className={cn(
          styles.item({ checked: isChecked, invalid: invalid || isGroupInvalid }),
          className,
        )}
        hitSlop={optionCardHitSlop}
        onPress={(event) => {
          onPress?.(event);
          group.onSelect(value);
        }}
        role="radio"
        {...props}
        // After the spread, so the group's `disabled` reaches the item.
        disabled={isDisabled}
      >
        <OptionCardContent checked={isChecked} invalid={invalid || isGroupInvalid}>
          {children}
        </OptionCardContent>
      </Pressable>
    </RadioCardsItemContext>
  );
}

function RadioCardsRoot<Value extends string>({
  invalid = false,
  ...props
}: RadioCardsProps<Value>) {
  return (
    <RadioGroupInvalidContext value={invalid}>
      <RadioGroup {...props} />
    </RadioGroupInvalidContext>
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
