import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { IconX } from '@tabler/icons-react';
import * as React from 'react';

import { cn } from '../lib/utils';
import {
  dialogDescriptionClassName,
  dialogFooterClassName,
  dialogTitleClassName,
} from './_internal/dialog-styles';
import { Button } from './Button';

// iOS sheet curve, as Drawer's. Moves use `transform`, which Base UI's inline
// drag offset replaces, where `translate-*` would add to it.
const bottomSheetMotion =
  'duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none';

const bottomSheetBackdropClassName = cn(
  'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))] backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0',
  bottomSheetMotion,
);

// The top padding leaves 3rem of the page above a sheet as tall as the viewport.
// `touch-none` keeps the page from panning or pulling to refresh under a drag.
const bottomSheetViewportClassName =
  'fixed inset-0 z-50 flex touch-none flex-col justify-end pt-12';

const bottomSheetPopupClassName = cn(
  'bg-popover text-popover-foreground relative flex max-h-full w-full min-w-0 flex-col rounded-t-2xl pt-3 shadow-lg/5 outline-none not-dark:bg-clip-padding',
  // Base UI's keyboard provider sets `--drawer-keyboard-inset`, so the keyboard lifts
  // the sheet. A footer takes this padding instead, so its fill reaches the screen's edge.
  'pb-[max(env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px))] has-data-[slot=bottom-sheet-footer]:pb-0',
  'transition-transform data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] data-swiping:select-none',
  bottomSheetMotion,
  // `snapPoints` on the root rest the sheet lower by `--drawer-snap-point-offset`. Below
  // full height its panel doesn't scroll, so a drag on it moves the sheet, as on iOS.
  'data-snap-points:not-data-expanded:**:data-[slot=bottom-sheet-panel]:overflow-hidden',
  '[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))] data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]',
  // Fills the gap past the screen edge when a drag pulls the sheet upwards; starts 1px
  // inside, so a fractional drag leaves no seam for the backdrop to show through.
  'before:bg-popover before:pointer-events-none before:absolute before:inset-x-0 before:top-[calc(100%-1px)] before:h-12',
);

type BottomSheetCloseProps = React.ComponentProps<typeof DrawerPrimitive.Close>;
type BottomSheetContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /**
   * Renders a close icon button in the top-right corner. Defaults to `false`.
   */
  showCloseButton?: boolean;
};
type BottomSheetDescriptionProps = React.ComponentProps<typeof DrawerPrimitive.Description>;
type BottomSheetFooterProps = React.ComponentProps<'div'>;
type BottomSheetHeaderProps = React.ComponentProps<'div'>;
type BottomSheetPanelProps = React.ComponentProps<typeof DrawerPrimitive.Content>;
// The sheet always swipes down to close.
type BottomSheetProps = Omit<React.ComponentProps<typeof DrawerPrimitive.Root>, 'swipeDirection'>;
type BottomSheetTitleProps = React.ComponentProps<typeof DrawerPrimitive.Title>;
type BottomSheetTriggerProps = React.ComponentProps<typeof DrawerPrimitive.Trigger>;

// Tells the content whether the sheet rests at snap points, which Base UI doesn't mark.
const SnapPointsContext = React.createContext(false);

function BottomSheetClose({ ...props }: BottomSheetCloseProps) {
  return <DrawerPrimitive.Close data-slot="bottom-sheet-close" {...props} />;
}

function BottomSheetContent({
  children,
  className,
  closeLabel = 'Close',
  showCloseButton = false,
  ...props
}: BottomSheetContentProps) {
  const hasSnapPoints = React.useContext(SnapPointsContext);

  return (
    // Inside the root and around the viewport, where it writes the keyboard inset.
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Backdrop
          className={cn(
            bottomSheetBackdropClassName,
            // Base UI's progress runs from full height to the next snap point, which would
            // hide the backdrop there: with snap points it stays whole while open.
            hasSnapPoints && 'opacity-100',
          )}
          data-slot="bottom-sheet-backdrop"
        />
        <DrawerPrimitive.Viewport className={bottomSheetViewportClassName}>
          <DrawerPrimitive.Popup
            className={cn(
              bottomSheetPopupClassName,
              // Keeps the title clear of the close button.
              showCloseButton && '**:data-[slot=bottom-sheet-header]:pr-12',
              className,
            )}
            data-slot="bottom-sheet-content"
            data-snap-points={hasSnapPoints ? '' : undefined}
            {...props}
          >
            {children}
            <div
              aria-hidden
              className="bg-input absolute top-1.5 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full"
              data-slot="bottom-sheet-bar"
            />
            {showCloseButton ? (
              <DrawerPrimitive.Close
                aria-label={closeLabel}
                className="absolute top-3 right-3"
                data-slot="bottom-sheet-close"
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <IconX />
              </DrawerPrimitive.Close>
            ) : null}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

function BottomSheetDescription({ className, ...props }: BottomSheetDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      className={cn(dialogDescriptionClassName, className)}
      data-slot="bottom-sheet-description"
      {...props}
    />
  );
}

/** A touch swipe on the footer never closes the sheet, so its buttons take taps. */
function BottomSheetFooter({ className, ...props }: BottomSheetFooterProps) {
  return (
    <div
      className={cn(
        dialogFooterClassName,
        'bg-muted/72 mt-auto border-t px-6 pt-4 pb-[calc(1rem+max(env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px)))]',
        // Its fill continues past the screen edge when a drag pulls it up: its tint over the
        // sheet's colour, opaque, so its 1px overlap leaves no seam.
        'relative after:bg-popover after:bg-linear-to-b after:from-muted/72 after:to-muted/72 after:pointer-events-none after:absolute after:inset-x-0 after:top-[calc(100%-1px)] after:h-12',
        className,
      )}
      data-base-ui-swipe-ignore=""
      data-slot="bottom-sheet-footer"
      {...props}
    />
  );
}

function BottomSheetHeader({ className, ...props }: BottomSheetHeaderProps) {
  return (
    <div
      className={cn('flex flex-col gap-1.5 p-6', className)}
      data-slot="bottom-sheet-header"
      {...props}
    />
  );
}

/**
 * The scrolling body between the header and the footer. A touch swipe in it
 * scrolls it and never closes the sheet.
 */
function BottomSheetPanel({ className, ...props }: BottomSheetPanelProps) {
  return (
    <DrawerPrimitive.Content
      className={cn(
        // Pulled 4px into the header's padding and padded back, so the 3px focus
        // ring of a field at its top isn't clipped by the scroll container.
        '-mt-1 min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 pt-1 pb-6 first:mt-0 first:pt-6',
        className,
      )}
      data-base-ui-swipe-ignore=""
      data-slot="bottom-sheet-panel"
      {...props}
    />
  );
}

function BottomSheetRoot(props: BottomSheetProps) {
  return (
    <SnapPointsContext.Provider value={Boolean(props.snapPoints?.length)}>
      <DrawerPrimitive.Root swipeDirection="down" {...props} />
    </SnapPointsContext.Provider>
  );
}

function BottomSheetTitle({ className, ...props }: BottomSheetTitleProps) {
  return (
    <DrawerPrimitive.Title
      className={cn(dialogTitleClassName, className)}
      data-slot="bottom-sheet-title"
      {...props}
    />
  );
}

function BottomSheetTrigger({ ...props }: BottomSheetTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="bottom-sheet-trigger" {...props} />;
}

const BottomSheet = Object.assign(BottomSheetRoot, {
  Close: BottomSheetClose,
  Content: BottomSheetContent,
  Description: BottomSheetDescription,
  Footer: BottomSheetFooter,
  Header: BottomSheetHeader,
  Panel: BottomSheetPanel,
  Title: BottomSheetTitle,
  Trigger: BottomSheetTrigger,
});

export { BottomSheet };
export type {
  BottomSheetCloseProps,
  BottomSheetContentProps,
  BottomSheetDescriptionProps,
  BottomSheetFooterProps,
  BottomSheetHeaderProps,
  BottomSheetPanelProps,
  BottomSheetProps,
  BottomSheetTitleProps,
  BottomSheetTriggerProps,
};
