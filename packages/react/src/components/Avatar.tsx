import type * as React from 'react';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const avatar = tv({
  slots: {
    base: [
      'bg-background relative isolate inline-flex shrink-0 items-center',
      'justify-center overflow-hidden rounded-full align-middle font-medium',
      'select-none',
    ],
    fallback: [
      'bg-muted text-muted-foreground absolute inset-0 flex size-full items-center',
      'justify-center rounded-[inherit]',
    ],
    // Later avatars paint over earlier ones in DOM order; `isolate` keeps them below the page.
    group: [
      'isolate flex *:not-first:-ms-3 *:data-[size=sm]:not-first:-ms-2',
      '*:ring-2 *:ring-(--avatar-group-ring,var(--background))',
    ],
    image: [
      'absolute inset-0 z-10 size-full rounded-[inherit] object-cover',
      'data-error:invisible data-loading:invisible',
    ],
  },
  variants: {
    size: {
      lg: { base: 'size-10 text-sm' },
      md: { base: 'size-8 text-xs' },
      sm: { base: 'text-caption size-6' },
    },
  },
});

const styles = avatar();

type AvatarFallbackProps = React.ComponentProps<typeof AvatarPrimitive.Fallback>;

type AvatarGroupProps = React.ComponentProps<'div'>;

type AvatarImageProps = React.ComponentProps<typeof AvatarPrimitive.Image>;

type AvatarProps = Pick<VariantProps<typeof avatar>, 'size'> &
  React.ComponentProps<typeof AvatarPrimitive.Root>;

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      className={cn(styles.fallback(), className)}
      data-slot="avatar-fallback"
      {...props}
    />
  );
}

/**
 * Overlaps its avatars, each cut out with a ring in the page's color. On another surface, set
 * `--avatar-group-ring` to its color: `className="[--avatar-group-ring:var(--card)]"`.
 */
function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return <div className={cn(styles.group(), className)} data-slot="avatar-group" {...props} />;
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

function AvatarRoot({ className, size = 'md', ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      className={cn(styles.base({ size }), className)}
      data-size={size}
      data-slot="avatar"
      {...props}
    />
  );
}

/** A picture of a person or a team, with initials in its place until it loads. */
const Avatar = Object.assign(AvatarRoot, {
  Fallback: AvatarFallback,
  Group: AvatarGroup,
  Image: AvatarImage,
});

export { Avatar };
export type { AvatarFallbackProps, AvatarGroupProps, AvatarImageProps, AvatarProps };
