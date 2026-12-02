import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { IconX } from '@tabler/icons-react';
import * as React from 'react';

import { cn } from '../lib/utils';
import {
  dialogDescriptionClassName,
  dialogFooterClassName,
  dialogTitleClassName,
} from './_internal/dialog-styles';
import {
  drawerBackdropClassName,
  drawerHeaderClassName,
  drawerMotion,
  drawerPanelClassName,
} from './_internal/drawer-styles';
import { Button } from './Button';

// The top padding leaves 3rem of the page above a sheet as tall as the viewport.
// `touch-none` keeps the page from panning or pulling to refresh under a drag.
const bottomSheetViewportClassName =
  'fixed inset-0 z-50 flex touch-none flex-col justify-end pt-12';

const bottomSheetPopupClassName = cn(
  'bg-popover text-popover-foreground relative flex max-h-full w-full min-w-0 flex-col rounded-t-2xl pt-3 shadow-lg/5 outline-none not-dark:bg-clip-padding',
  // Base UI's keyboard provider sets `--drawer-keyboard-inset`, so the keyboard lifts the
  // sheet. A footer takes this padding instead, so its fill reaches the screen's edge.
  '[--sheet-inset:max(env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px))] pb-(--sheet-inset) has-data-[slot=bottom-sheet-footer]:pb-0',
  'transition-transform data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] data-swiping:select-none',
  drawerMotion,
  // `snapPoints` on the root rest the sheet lower by `--drawer-snap-point-offset`.
  '[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))] data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]',
  // Fills the gap past the screen edge when a drag pulls the sheet up, in the footer's tint
  // if it has one; opaque and 1px inside the edge, so a fractional drag leaves no seam.
  'before:bg-popover before:pointer-events-none before:absolute before:inset-x-0 before:top-[calc(100%-1px)] before:h-12',
  'has-data-[slot=bottom-sheet-footer]:before:bg-linear-to-b has-data-[slot=bottom-sheet-footer]:before:from-muted/72 has-data-[slot=bottom-sheet-footer]:before:to-muted/72',
);

type BottomSheetCloseProps = React.ComponentProps<typeof DrawerPrimitive.Close>;
type BottomSheetContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Renders a close icon button in the top-right corner. Defaults to `false`. */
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

// Where the sheet rests: Base UI marks it expanded only at snap point 1, whatever the top one.
// `none` for no snap points or one, `lower` below the top one, `top` at it.
const SnapPointsContext = React.createContext<'lower' | 'none' | 'top'>('none');

function BottomSheetClose(props: BottomSheetCloseProps) {
  return <DrawerPrimitive.Close data-slot="bottom-sheet-close" {...props} />;
}

function BottomSheetContent({
  children,
  className,
  closeLabel = 'Close',
  showCloseButton = false,
  ...props
}: BottomSheetContentProps) {
  const hasSnapPoints = React.useContext(SnapPointsContext) !== 'none';

  return (
    // Inside the root and around the viewport, where it writes the keyboard inset.
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Backdrop
          className={cn(
            drawerBackdropClassName,
            // Base UI's progress hides the backdrop at a lower snap point; keep it whole.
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

/**
 * A touch swipe on the footer never closes the sheet, so its buttons take taps. At a lower
 * snap point, it waits below the screen until the sheet rises.
 */
function BottomSheetFooter({ className, ...props }: BottomSheetFooterProps) {
  return (
    <div
      className={cn(
        dialogFooterClassName,
        'bg-muted/72 mt-auto border-t px-6 pt-4 pb-[calc(1rem+var(--sheet-inset))]',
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
      className={cn(drawerHeaderClassName, className)}
      data-slot="bottom-sheet-header"
      {...props}
    />
  );
}

/**
 * The scrolling body between the header and the footer. A touch swipe in it scrolls it and
 * never closes the sheet, but with snap points, Base UI moves the sheet when it can't scroll.
 */
function BottomSheetPanel({ className, ...props }: BottomSheetPanelProps) {
  const snapState = React.useContext(SnapPointsContext);

  return (
    <DrawerPrimitive.Content
      className={cn(
        drawerPanelClassName,
        'touch-pan-y',
        // Scrolls once the sheet is at its top snap point, so a drag below it moves the sheet.
        snapState === 'lower' && 'overflow-hidden',
        className,
      )}
      data-base-ui-swipe-ignore={snapState === 'none' ? '' : undefined}
      data-slot="bottom-sheet-panel"
      {...props}
    />
  );
}

/** List `snapPoints` from the lowest to the highest: the Panel scrolls at the last one. */
function BottomSheetRoot({ onSnapPointChange, ...props }: BottomSheetProps) {
  const { defaultSnapPoint, snapPoint, snapPoints = [] } = props;
  const firstSnapPoint = defaultSnapPoint ?? snapPoints[0] ?? null;
  // Mirrors Base UI's own snap point when uncontrolled, as it reads only within its parts.
  const [restingSnapPoint, setRestingSnapPoint] =
    React.useState<BottomSheetProps['snapPoint']>(firstSnapPoint);
  const activeSnapPoint =
    snapPoint !== undefined
      ? snapPoint
      : snapPoints.some((point) => Object.is(point, restingSnapPoint))
        ? restingSnapPoint
        : firstSnapPoint;
  const snapState =
    snapPoints.length < 2
      ? 'none'
      : Object.is(activeSnapPoint, snapPoints[snapPoints.length - 1])
        ? 'top'
        : 'lower';

  return (
    <SnapPointsContext.Provider value={snapState}>
      <DrawerPrimitive.Root
        onSnapPointChange={(nextSnapPoint, eventDetails) => {
          onSnapPointChange?.(nextSnapPoint, eventDetails);
          if (!eventDetails.isCanceled) setRestingSnapPoint(nextSnapPoint);
        }}
        swipeDirection="down"
        {...props}
      />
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

function BottomSheetTrigger(props: BottomSheetTriggerProps) {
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
