import { Children, isValidElement, type ReactNode } from 'react';
import { Text, View } from 'react-native';

/** An icon is an element without children (`<IconPlus />`), unlike one that wraps a label. */
export function isIcon(child: ReactNode) {
  return isValidElement<{ children?: ReactNode }>(child) && child.props.children == null;
}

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
 * Wraps text in the label, so it takes the item's look, and icons in a view with `iconClassName`,
 * if there is one. Other children, such as shortcuts, render as they are.
 */
export function labelText(children: ReactNode, className: string, iconClassName?: string) {
  return Children.map(joinText(children), (child) => {
    if (typeof child === 'string') return <Text className={className}>{child}</Text>;
    if (iconClassName && isIcon(child)) return <View className={iconClassName}>{child}</View>;

    return child;
  });
}
