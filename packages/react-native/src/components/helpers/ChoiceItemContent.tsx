import { Children } from 'react';
import { Animated, Text, View } from 'react-native';

import { choice } from './choice';
import { useAnimatedTo } from './motion';

/**
 * A card's content: the checked layer, then its children, with text in the card's label and each
 * element on the first line.
 */
export function ChoiceItemContent({
  checked,
  children,
  invalid,
}: {
  checked: boolean;
  children?: React.ReactNode;
  invalid: boolean;
}) {
  const styles = choice({ invalid });
  const opacity = useAnimatedTo({ duration: 150, toValue: checked ? 1 : 0 });

  return (
    <>
      <Animated.View
        className={styles.itemChecked()}
        pointerEvents="none"
        style={{ opacity }}
        testID="choice-checked"
      />
      {Children.map(children, (child) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <Text className={styles.itemLabel()}>{child}</Text>
        ) : child ? (
          <View className={styles.itemChild()}>{child}</View>
        ) : null,
      )}
    </>
  );
}
