import { Children, type ReactNode } from 'react';
import { Text } from 'react-native';

import { flattenChildren } from './flatten-children';

/**
 * The children, with fragments opened up and adjacent text as one string: React gives
 * `{count} items` as several, which would each get a label of their own.
 */
export function joinText(children: ReactNode) {
  const items: ReactNode[] = [];

  for (const child of flattenChildren(children)) {
    const last = items[items.length - 1];

    if (typeof child !== 'string' && typeof child !== 'number') items.push(child);
    else if (typeof last === 'string') items[items.length - 1] = `${last}${child}`;
    else items.push(String(child));
  }

  return items;
}

/** Wraps text in the label, so it takes the item's look; icons and shortcuts render as they are. */
export function labelText(children: ReactNode, className: string, numberOfLines?: number) {
  return Children.map(joinText(children), (child) =>
    typeof child === 'string' ? (
      <Text className={className} numberOfLines={numberOfLines}>
        {child}
      </Text>
    ) : (
      child
    ),
  );
}
