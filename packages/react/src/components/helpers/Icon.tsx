'use client';

import * as React from 'react';

import { cn } from '../../lib/utils';

const IconLookContext = React.createContext('size-4');

export type IconProps = Omit<React.ComponentProps<'svg'>, 'children'> & {
  /** An icon component, such as Tabler's or Lucide's: it gets the other props. */
  icon: React.ComponentType<React.ComponentProps<'svg'>>;
};

/** Takes its look from the `IconLook` around it. */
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

/** Gives the icons inside it their look. */
export function IconLook({ children, icon }: { children: React.ReactNode; icon: string }) {
  return <IconLookContext value={icon}>{children}</IconLookContext>;
}
