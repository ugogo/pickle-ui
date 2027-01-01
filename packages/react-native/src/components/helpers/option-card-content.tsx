import { Children } from 'react';
import { Animated, Text, View } from 'react-native';

import { joinText } from './label-text';
import { useAnimatedTo } from './motion';
import { optionCard } from './option-card';

/**
 * A card's content: the checked layer, then its children, with text in the card's label and each
 * element on the first line.
 */
export function OptionCardContent({
  checked,
  children,
  invalid,
}: {
  checked: boolean;
  children?: React.ReactNode;
  invalid: boolean;
}) {
  const styles = optionCard({ checked: true, invalid });
  const opacity = useAnimatedTo({ duration: 'normal', toValue: checked ? 1 : 0 });

  return (
    <>
      <Animated.View
        className={styles.itemChecked()}
        pointerEvents="none"
        style={{ opacity }}
        testID="option-card-checked"
      />
      {Children.map(joinText(children), (child) =>
        typeof child === 'string' ? (
          <Text className={styles.itemLabel()}>{child}</Text>
        ) : (
          <View className={styles.itemChild()}>{child}</View>
        ),
      )}
    </>
  );
}
