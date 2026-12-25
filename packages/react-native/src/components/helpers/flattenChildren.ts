import { Children, Fragment, isValidElement, type ReactNode } from 'react';

/** The children as a list, with fragments opened up: layouts that place each child need them all. */
export function flattenChildren(children: ReactNode): ReactNode[] {
  // `Children.map` prefixes the keys of a returned list, so two fragments never share one.
  return (
    Children.map(children, (child) =>
      isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment
        ? flattenChildren(child.props.children)
        : child,
    ) ?? []
  );
}
