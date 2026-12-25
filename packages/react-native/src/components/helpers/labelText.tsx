import { Children, type ReactNode } from 'react';
import { Text } from 'react-native';

/** Wraps text in the label, so it takes the item's look; icons and shortcuts render as they are. */
export function labelText(children: ReactNode, className: string) {
  return Children.map(children, (child) =>
    typeof child === 'string' || typeof child === 'number' ? (
      <Text className={className}>{child}</Text>
    ) : (
      child
    ),
  );
}
