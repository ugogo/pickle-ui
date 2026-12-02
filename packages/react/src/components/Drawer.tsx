'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { IconX } from '@tabler/icons-react';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../lib/utils';
import {
  dialogDescriptionClassName,
  dialogFooterClassName,
  dialogTitleClassName,
} from './_internal/dialog-styles';
import { Button } from './Button';

// iOS sheet curve, as in coss ui's Drawer. Moves use `transform`, which Base
// UI's inline drag offset replaces, where `translate-*` would add to it.
const drawerMotion =
  'duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none';

const drawerBackdropClassName = cn(
  'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))] backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0',
  drawerMotion,
);

const drawerViewportClassName = 'fixed inset-0 z-50 flex';

// Leaves 3rem of the page above a bottom drawer as tall as the viewport.
const drawerBottomViewportClassName = 'fixed inset-0 z-50 flex flex-col justify-end pt-12';

// Fills the gap past the screen edge when a drag pulls a docked drawer inwards.
const drawerEdgeFillClassName =
  'after:bg-popover after:pointer-events-none after:absolute after:inset-y-0 after:left-full after:w-12';

const drawerPopupVariants = cva(
  cn(
    'bg-popover text-popover-foreground relative ml-auto flex w-[calc(100%-3rem)] min-w-0 flex-col shadow-lg/5 outline-none not-dark:bg-clip-padding',
    'transition-transform data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] data-swiping:select-none',
    drawerMotion,
    '[transform:translateX(var(--drawer-swipe-movement-x,0px))] data-ending-style:[transform:translateX(calc(100%+var(--inset,0px)))] data-starting-style:[transform:translateX(calc(100%+var(--inset,0px)))]',
  ),
  {
    defaultVariants: {
      size: 'md',
      variant: 'inset',
    },
    variants: {
      size: {
        lg: 'max-w-xl',
        md: 'max-w-md',
        sm: 'max-w-sm',
      },
      variant: {
        // Physical sides throughout: the drawer slides in from the right
        // whatever the text direction.
        attached: cn(
          drawerEdgeFillClassName,
          'rounded-l-2xl border-l **:data-[slot=drawer-footer]:rounded-bl-[calc(var(--radius-2xl)-1px)]',
        ),
        // Floats inside the viewport, `--inset` away from its edges.
        inset:
          'my-(--inset) mr-(--inset) rounded-2xl border [--inset:--spacing(2)] sm:[--inset:--spacing(4)] **:data-[slot=drawer-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
        straight: cn(drawerEdgeFillClassName, 'border-l'),
      },
    },
  },
);

// Docked to the bottom edge, as tall as its content; Base UI's keyboard
// provider sets `--drawer-keyboard-inset` so the phone's keyboard lifts it.
const drawerBottomPopupClassName = cn(
  'bg-popover text-popover-foreground relative flex max-h-full w-full min-w-0 flex-col rounded-t-2xl pt-3 shadow-lg/5 outline-none not-dark:bg-clip-padding',
  'pb-[max(env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px))]',
  'transition-transform data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] data-swiping:select-none',
  drawerMotion,
  '[transform:translateY(var(--drawer-swipe-movement-y,0px))] data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]',
);

type DrawerPosition = 'bottom' | 'right';

const DrawerPositionContext = React.createContext<DrawerPosition>('right');

type DrawerCloseProps = React.ComponentProps<typeof DrawerPrimitive.Close>;

type DrawerContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /**
   * Renders a close icon button in the top-right corner. Defaults to `false`.
   */
  showCloseButton?: boolean;
  /** Maximum width of a right drawer. Defaults to `md`. */
  size?: DrawerSize;
  /**
   * `inset` floats the drawer away from the viewport's edges, `attached`
   * docks it to the right edge with rounded inner corners, and `straight`
   * docks it without rounding. Defaults to `inset`. A bottom drawer ignores it.
   */
  variant?: DrawerVariant;
};
type DrawerDescriptionProps = React.ComponentProps<typeof DrawerPrimitive.Description>;
type DrawerFooterProps = React.ComponentProps<'div'>;
type DrawerHeaderProps = React.ComponentProps<'div'>;
type DrawerPanelProps = React.ComponentProps<typeof DrawerPrimitive.Content>;
// `position` sets the swipe direction; snap points are left out.
type DrawerProps = Omit<
  React.ComponentProps<typeof DrawerPrimitive.Root>,
  | 'defaultSnapPoint'
  | 'onSnapPointChange'
  | 'snapPoint'
  | 'snapPoints'
  | 'snapToSequentialPoints'
  | 'swipeDirection'
> & {
  /**
   * `right` slides the drawer in from the right edge, `bottom` raises it from
   * the bottom edge as a sheet with a grab bar. Defaults to `right`.
   */
  position?: DrawerPosition;
};
type DrawerSize = NonNullable<VariantProps<typeof drawerPopupVariants>['size']>;
type DrawerTitleProps = React.ComponentProps<typeof DrawerPrimitive.Title>;
type DrawerTriggerProps = React.ComponentProps<typeof DrawerPrimitive.Trigger>;
type DrawerVariant = NonNullable<VariantProps<typeof drawerPopupVariants>['variant']>;

function DrawerClose({ ...props }: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerContent({
  children,
  className,
  closeLabel = 'Close',
  showCloseButton = false,
  size = 'md',
  variant = 'inset',
  ...props
}: DrawerContentProps) {
  const position = React.useContext(DrawerPositionContext);
  const bottom = position === 'bottom';

  const portal = (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Backdrop className={drawerBackdropClassName} data-slot="drawer-backdrop" />
      <DrawerPrimitive.Viewport
        className={bottom ? drawerBottomViewportClassName : drawerViewportClassName}
      >
        <DrawerPrimitive.Popup
          className={cn(
            bottom ? drawerBottomPopupClassName : drawerPopupVariants({ size, variant }),
            // Keeps the title clear of the close button.
            showCloseButton && '**:data-[slot=drawer-header]:pr-12',
            className,
          )}
          data-position={position}
          data-size={bottom ? undefined : size}
          data-slot="drawer-content"
          data-variant={bottom ? undefined : variant}
          {...props}
        >
          {children}
          {bottom ? (
            <div
              aria-hidden
              className="bg-input absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full"
              data-slot="drawer-bar"
            />
          ) : null}
          {showCloseButton ? (
            <DrawerPrimitive.Close
              aria-label={closeLabel}
              className="absolute top-3 right-3"
              data-slot="drawer-close"
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <IconX />
            </DrawerPrimitive.Close>
          ) : null}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );

  return bottom ? (
    <DrawerPrimitive.VirtualKeyboardProvider>{portal}</DrawerPrimitive.VirtualKeyboardProvider>
  ) : (
    portal
  );
}

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      className={cn(dialogDescriptionClassName, className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      className={cn(dialogFooterClassName, 'bg-muted/72 mt-auto border-t px-6 py-4', className)}
      data-slot="drawer-footer"
      {...props}
    />
  );
}

function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      className={cn('flex flex-col gap-1.5 p-6', className)}
      data-slot="drawer-header"
      {...props}
    />
  );
}

/**
 * The scrolling body between the header and the footer. Mouse drags in it
 * select text instead of moving the drawer.
 */
function DrawerPanel({ className, ...props }: DrawerPanelProps) {
  // A touch swipe in a bottom drawer's panel scrolls it and never closes the drawer.
  const swipeIgnore = React.useContext(DrawerPositionContext) === 'bottom' ? '' : undefined;

  return (
    <DrawerPrimitive.Content
      className={cn(
        // Pulled 4px into the header's padding and padded back, so the 3px focus
        // ring of a field at its top isn't clipped by the scroll container.
        '-mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-6 first:mt-0 first:pt-6',
        className,
      )}
      data-base-ui-swipe-ignore={swipeIgnore}
      data-slot="drawer-panel"
      {...props}
    />
  );
}

function DrawerRoot({ position = 'right', ...props }: DrawerProps) {
  return (
    <DrawerPositionContext.Provider value={position}>
      <DrawerPrimitive.Root swipeDirection={position === 'bottom' ? 'down' : 'right'} {...props} />
    </DrawerPositionContext.Provider>
  );
}

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      className={cn(dialogTitleClassName, className)}
      data-slot="drawer-title"
      {...props}
    />
  );
}

function DrawerTrigger({ ...props }: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

const Drawer = Object.assign(DrawerRoot, {
  Close: DrawerClose,
  Content: DrawerContent,
  Description: DrawerDescription,
  Footer: DrawerFooter,
  Header: DrawerHeader,
  Panel: DrawerPanel,
  Title: DrawerTitle,
  Trigger: DrawerTrigger,
});

export { Drawer };
export type {
  DrawerCloseProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerHeaderProps,
  DrawerPanelProps,
  DrawerProps,
  DrawerTitleProps,
  DrawerTriggerProps,
};
