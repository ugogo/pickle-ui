import type * as React from 'react';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const avatar = tv({
  slots: {
    base: [
      'bg-background relative isolate inline-flex size-8 shrink-0 items-center',
      'justify-center overflow-hidden rounded-full align-middle text-xs font-medium',
      'select-none',
    ],
    fallback: [
      'bg-muted text-muted-foreground absolute inset-0 flex size-full items-center',
      'justify-center rounded-[inherit]',
    ],
    // Later avatars paint over earlier ones in DOM order; `isolate` keeps them below the page.
    group: ['isolate flex', '*:ring-background *:ring-2 *:not-first:-ms-3'],
    image: [
      'absolute inset-0 z-10 size-full rounded-[inherit] object-cover',
      'data-error:invisible data-loading:invisible',
    ],
  },
});

const styles = avatar();

type AvatarFallbackProps = React.ComponentProps<typeof AvatarPrimitive.Fallback>;

type AvatarGroupProps = React.ComponentProps<'div'>;

type AvatarImageProps = React.ComponentProps<typeof AvatarPrimitive.Image>;

type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root>;

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(styles.fallback(), className)}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return <div className={styles.group({ className })} data-slot="avatar-group" {...props} />;
}

function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      className={cn(styles.image(), className)}
      data-slot="avatar-image"
      {...props}
    />
  );
}

function AvatarRoot({ className, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root className={cn(styles.base(), className)} data-slot="avatar" {...props} />
  );
}

/** A picture of a person or a team, with initials in its place until it loads. */
const Avatar = Object.assign(AvatarRoot, {
  Fallback: AvatarFallback,
  Group: AvatarGroup,
  Image: AvatarImage,
});

export { Avatar, AvatarFallback, AvatarGroup, AvatarImage, AvatarRoot };
export type { AvatarFallbackProps, AvatarGroupProps, AvatarImageProps, AvatarProps };
