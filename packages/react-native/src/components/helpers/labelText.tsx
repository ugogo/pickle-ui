import { Children, type ReactNode } from 'react';
import { Text } from 'react-native';

/**
 * The children, with adjacent text as one string: React gives `{count} items` as several, which
 * would each get a label of their own.
 */
export function joinText(children: ReactNode) {
  const items: ReactNode[] = [];

  for (const child of Children.toArray(children)) {
    const last = items[items.length - 1];

    if (typeof child !== 'string' && typeof child !== 'number') items.push(child);
    else if (typeof last === 'string') items[items.length - 1] = `${last}${child}`;
    else items.push(String(child));
  }

  return items;
}

/**
 * Wraps text in the label, so it takes the item's look; icons and shortcuts render as they are.
 * `isActive` turns on the label's `data-active:` classes.
 */
export function labelText(children: ReactNode, className: string, isActive = false) {
  return Children.map(joinText(children), (child) =>
    typeof child === 'string' ? (
      <Text className={className} data-active={isActive || undefined}>
        {child}
      </Text>
    ) : (
      child
    ),
  );
}
