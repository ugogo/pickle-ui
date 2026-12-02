import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { IconX } from '@tabler/icons-react';

import { cn } from '../../lib/utils';
import { Button } from '../Button';

/** Shared by `Drawer` and `BottomSheet`; not part of the public API. */

type DrawerBackdropProps = Omit<
  React.ComponentProps<typeof DrawerPrimitive.Backdrop>,
  'className'
> & { className?: string };

// iOS sheet curve, as in coss ui's Drawer. Moves use `transform`, which Base
// UI's inline drag offset replaces, where `translate-*` would add to it.
const drawerMotion =
  'duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none';

function DrawerBackdrop({ className, ...props }: DrawerBackdropProps) {
  return (
    <DrawerPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))] backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0',
        drawerMotion,
        className,
      )}
      {...props}
    />
  );
}

/** The close icon button in the popup's top-right corner. */
function DrawerCloseButton(props: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return (
    <DrawerPrimitive.Close
      className="absolute top-3 right-3"
      render={<Button size="icon-sm" variant="ghost" />}
      {...props}
    >
      <IconX />
    </DrawerPrimitive.Close>
  );
}

export { DrawerBackdrop, DrawerCloseButton, drawerMotion };
