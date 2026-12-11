'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import * as React from 'react';

import { cn } from '../lib/utils';
import {
  Drawer,
  DrawerBackdrop,
  DrawerCloseButton,
  type DrawerCloseProps,
  type DrawerDescriptionProps,
  type DrawerFooterProps,
  type DrawerHeaderProps,
  type DrawerPanelProps,
  drawerSwipeTransitionClassName,
  type DrawerTitleProps,
  type DrawerTriggerProps,
} from './Drawer';

// The top padding leaves 3rem of the page above a sheet as tall as the viewport, and the side
// padding floats the sheet `--inset` away from the screen's edges, like an inset `Drawer`.
// `touch-none` keeps the page from panning or pulling to refresh under a drag.
const bottomSheetViewportClassName =
  'fixed inset-0 z-50 flex touch-none flex-col justify-end px-(--inset) pt-12 [--inset:--spacing(2)] sm:[--inset:--spacing(4)]';

const bottomSheetPopupClassName = cn(
  'bg-popover text-popover-foreground relative flex w-full min-w-0 flex-col rounded-2xl border pt-3 shadow-lg/5 outline-none not-dark:bg-clip-padding **:data-[slot=bottom-sheet-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
  // The bottom gap clears the home indicator, and Base UI's keyboard provider sets
  // `--drawer-keyboard-inset`, so the keyboard lifts the sheet.
  '[--sheet-inset:max(var(--inset),env(safe-area-inset-bottom,0px),var(--drawer-keyboard-inset,0px))] mb-(--sheet-inset) max-h-[calc(100%-var(--sheet-inset))]',
  drawerSwipeTransitionClassName,
  // `snapPoints` on the root rest the sheet lower by `--drawer-snap-point-offset`.
  '[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))] data-ending-style:[transform:translateY(calc(100%+var(--sheet-inset)))] data-starting-style:[transform:translateY(calc(100%+var(--sheet-inset)))]',
);

type BottomSheetCloseProps = DrawerCloseProps;
type BottomSheetContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Renders a close icon button in the top-right corner. Defaults to `false`. */
  showCloseButton?: boolean;
};
type BottomSheetDescriptionProps = DrawerDescriptionProps;
type BottomSheetFooterProps = DrawerFooterProps;
type BottomSheetHeaderProps = DrawerHeaderProps;
type BottomSheetPanelProps = DrawerPanelProps;
// The sheet always swipes down to close.
type BottomSheetProps = Omit<React.ComponentProps<typeof DrawerPrimitive.Root>, 'swipeDirection'>;
type BottomSheetTitleProps = DrawerTitleProps;
type BottomSheetTriggerProps = DrawerTriggerProps;

// Where the sheet rests: Base UI marks it expanded only at snap point 1, whatever the top one.
// `none` for no snap points or one, `lower` below the top one, `top` at it.
const SnapPointsContext = React.createContext<'lower' | 'none' | 'top'>('none');

function BottomSheetClose(props: BottomSheetCloseProps) {
  return <Drawer.Close data-slot="bottom-sheet-close" {...props} />;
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
        <DrawerBackdrop
          // Base UI's progress hides the backdrop at a lower snap point; keep it whole.
          className={cn(hasSnapPoints && 'opacity-100')}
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
              <DrawerCloseButton aria-label={closeLabel} data-slot="bottom-sheet-close" />
            ) : null}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

function BottomSheetDescription(props: BottomSheetDescriptionProps) {
  return <Drawer.Description data-slot="bottom-sheet-description" {...props} />;
}

/**
 * A touch swipe on the footer never closes the sheet, so its buttons take taps. At a lower
 * snap point, it waits below the screen until the sheet rises.
 */
function BottomSheetFooter(props: BottomSheetFooterProps) {
  return <Drawer.Footer data-base-ui-swipe-ignore="" data-slot="bottom-sheet-footer" {...props} />;
}

function BottomSheetHeader(props: BottomSheetHeaderProps) {
  return <Drawer.Header data-slot="bottom-sheet-header" {...props} />;
}

/**
 * The scrolling body between the header and the footer. A touch swipe in it scrolls it and
 * never closes the sheet, but with snap points, Base UI moves the sheet when it can't scroll.
 */
function BottomSheetPanel({ className, ...props }: BottomSheetPanelProps) {
  const snapState = React.useContext(SnapPointsContext);

  return (
    <Drawer.Panel
      className={cn(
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

function BottomSheetTitle(props: BottomSheetTitleProps) {
  return <Drawer.Title data-slot="bottom-sheet-title" {...props} />;
}

function BottomSheetTrigger(props: BottomSheetTriggerProps) {
  return <Drawer.Trigger data-slot="bottom-sheet-trigger" {...props} />;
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
