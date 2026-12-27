'use client';

import * as React from 'react';

import { cn } from '../../lib/utils';

const IconLookContext = React.createContext('size-4');

export type IconProps = Omit<React.ComponentProps<'svg'>, 'children'> & {
  /** An icon component, such as Tabler's or Lucide's: it gets the other props. */
  icon: React.ComponentType<React.ComponentProps<'svg'>>;
};

/**
 * The part behind `Button.Icon`, `Badge.Icon`, `Menu.Icon` and `InputGroup.Icon`. The component
 * around it gives it its look, and `className` changes it.
 */
export function Icon({ className, icon: IconComponent, ...props }: IconProps) {
  const look = React.use(IconLookContext);

  return (
    <IconComponent
      aria-hidden
      className={cn('pointer-events-none shrink-0', look, className)}
      {...props}
    />
  );
}

/** Gives the icons inside a component their size, opacity, margins and color. */
export function IconLook({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return <IconLookContext value={className}>{children}</IconLookContext>;
}
