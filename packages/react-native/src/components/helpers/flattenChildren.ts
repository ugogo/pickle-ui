import { Children, Fragment, isValidElement, type ReactNode } from 'react';

/** The children as a list, with fragments opened up: layouts that place each child need them all. */
export function flattenChildren(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment
      ? flattenChildren(child.props.children)
      : [child],
  );
}
