'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { bottomSheetStyles } from '@pickle-ui/core/styles/bottom-sheet';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import {
  Drawer,
  DrawerBackdrop,
  DrawerCloseButton,
  DrawerCloseButtonContext,
  type DrawerCloseProps,
  type DrawerDescriptionProps,
  type DrawerFooterProps,
  type DrawerHeaderProps,
  type DrawerPanelProps,
  type DrawerTitleProps,
  type DrawerTriggerProps,
} from './drawer';
import { drawer } from './styles/drawer';

const bottomSheet = tv({
  slots: {
    backdrop: '',
    bar: [bottomSheetStyles().bar(), 'absolute top-1.5 left-1/2 -translate-x-1/2'],
    // A screen's height longer than it looks: its fill covers what is below it at every snap point.
    footer: 'pb-[calc(1rem+var(--sheet-inset)+100dvh)]',
    // Raises the footer to the screen's edge, over the panel. Unlike coss, by a transform: Base UI
    // measures the sheet's height, which a padding would change. The margin takes the footer's
    // extra length and the sheet's own padding back.
    footerLift: [
      'bg-popover relative mt-auto -mb-[calc(var(--sheet-inset)+100dvh)] shrink-0',
      '-translate-y-(--sheet-lift) transition-transform',
      drawer.motion,
    ],
    // A snap point below 1 leaves part of the sheet under the screen. An empty box past the
    // panel's end scrolls its content above it, out of flow: Base UI measures the sheet's height.
    panel: [
      'relative touch-pan-y scroll-pb-[calc(1.5rem+var(--sheet-lift))]',
      'after:pointer-events-none after:absolute after:block after:w-px',
      'after:h-[calc(1.5rem+var(--sheet-lift))]',
    ],
    popup: [
      'bg-popover text-popover-foreground relative flex max-h-full w-full',
      // Wider, a line of text or a field gets too long to read.
      'mx-auto max-w-2xl',
      'flex-col rounded-t-2xl pt-3 shadow-lg/5 outline-none',
      // Base UI's keyboard provider sets `--drawer-keyboard-inset`, so the keyboard lifts the
      // sheet.
      '[--sheet-keyboard:var(--drawer-keyboard-inset,0px)]',
      '[--sheet-inset:max(env(safe-area-inset-bottom,0px),var(--sheet-keyboard))]',
      // How far a lower snap point rests the sheet below the screen; the keyboard takes its share.
      '[--sheet-snap:var(--drawer-snap-point-offset,0px)]',
      '[--sheet-lift:max(0px,calc(var(--sheet-snap)-var(--sheet-keyboard)))]',
      'pb-(--sheet-inset)',
      drawer.swipe,
      drawer.nested,
      // A sheet opened over this one leaves its top edge in view.
      'data-nested-drawer-open:[translate:0_calc(-1rem*var(--drawer-depth))] origin-top',
      '[transform:translateY(calc(var(--sheet-snap)+var(--drawer-swipe-movement-y,0px)))]',
      'data-ending-style:[transform:translateY(100%)]',
      'data-starting-style:[transform:translateY(100%)]',
      // Fills the gap past the screen edge when a drag pulls the sheet up. It starts 1px inside the
      // edge, so a fractional drag leaves no seam.
      'before:bg-popover before:pointer-events-none before:absolute before:inset-x-0',
      'before:top-[calc(100%-1px)] before:h-12',
    ],
    // The top padding leaves 3rem of the page above a sheet as tall as the viewport, and the sides
    // keep an inset `Drawer`'s gap. `touch-none` keeps the page from panning or pulling to refresh
    // under a drag.
    viewport: [
      'fixed inset-0 z-50 flex touch-none flex-col justify-end px-(--inset) pt-12',
      drawer.inset,
    ],
  },
  variants: {
    // Where the sheet rests, as `SnapPointsContext` holds it. Base UI's progress hides the backdrop
    // at a lower snap point; keep it whole. The panel scrolls once the sheet is at its top snap
    // point, so a drag below it moves the sheet. Unlike coss: the content is reached by raising it.
    snapState: {
      lower: { backdrop: 'opacity-100', panel: 'overflow-hidden' },
      none: {},
      top: { backdrop: 'opacity-100' },
    },
  },
});

const styles = bottomSheet();

type BottomSheetCloseProps = DrawerCloseProps;
type BottomSheetContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Props for Base UI's `Drawer.Portal`, such as `container` or `keepMounted`. */
  portalProps?: DrawerPrimitive.Portal.Props;
  /** Renders a close icon button in the top corner, at the end of the header. Defaults to `false`. */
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
  portalProps,
  showCloseButton = false,
  ...props
}: BottomSheetContentProps) {
  const snapState = React.use(SnapPointsContext);

  return (
    // Inside the root and around the viewport, where it writes the keyboard inset.
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal {...portalProps}>
        <DrawerBackdrop
          className={styles.backdrop({ snapState })}
          data-slot="bottom-sheet-backdrop"
        />
        <DrawerPrimitive.Viewport className={styles.viewport()}>
          <DrawerPrimitive.Popup
            className={cn(styles.popup(), className)}
            data-slot="bottom-sheet-content"
            {...props}
          >
            <DrawerCloseButtonContext value={showCloseButton}>{children}</DrawerCloseButtonContext>
            <div aria-hidden className={styles.bar()} data-slot="bottom-sheet-bar" />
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
 * A touch swipe on the footer never closes the sheet, so its buttons take taps. It stays at the
 * bottom of the screen at every snap point.
 */
function BottomSheetFooter({ className, ...props }: BottomSheetFooterProps) {
  return (
    <div className={styles.footerLift()}>
      <Drawer.Footer
        className={cn(styles.footer(), className)}
        data-base-ui-swipe-ignore=""
        data-slot="bottom-sheet-footer"
        {...props}
      />
    </div>
  );
}

function BottomSheetHeader(props: BottomSheetHeaderProps) {
  return <Drawer.Header data-slot="bottom-sheet-header" {...props} />;
}

/**
 * The scrolling body between the header and the footer. The sheet itself doesn't scroll, so put
 * whatever can grow taller than the screen in it, such as a form or a list. A touch swipe in it
 * scrolls it and never closes the sheet, but with snap points, Base UI moves the sheet when it
 * can't scroll.
 */
function BottomSheetPanel({ className, ...props }: BottomSheetPanelProps) {
  const snapState = React.use(SnapPointsContext);

  return (
    <Drawer.Panel
      className={cn(styles.panel({ snapState }), className)}
      data-base-ui-swipe-ignore={snapState === 'none' ? '' : undefined}
      data-slot="bottom-sheet-panel"
      {...props}
    />
  );
}

function BottomSheetRoot({ onSnapPointChange, ...props }: BottomSheetProps) {
  const snapPoints = props.snapPoints ?? [];
  // As in Base UI, `null` is a value: the sheet rests fully raised.
  const firstSnapPoint =
    props.defaultSnapPoint === undefined ? snapPoints[0] : props.defaultSnapPoint;
  // Mirrors Base UI's own snap point when uncontrolled, as it reads only within its parts.
  const [restingSnapPoint, setRestingSnapPoint] =
    React.useState<BottomSheetProps['snapPoint']>(firstSnapPoint);
  const activeSnapPoint =
    props.snapPoint !== undefined
      ? props.snapPoint
      : snapPoints.some((point) => Object.is(point, restingSnapPoint))
        ? restingSnapPoint
        : firstSnapPoint;
  const snapState =
    snapPoints.length < 2
      ? 'none'
      : activeSnapPoint === null || Object.is(activeSnapPoint, snapPoints[snapPoints.length - 1])
        ? 'top'
        : 'lower';

  return (
    <SnapPointsContext value={snapState}>
      <DrawerPrimitive.Root
        onSnapPointChange={(nextSnapPoint, eventDetails) => {
          onSnapPointChange?.(nextSnapPoint, eventDetails);
          if (!eventDetails.isCanceled) setRestingSnapPoint(nextSnapPoint);
        }}
        swipeDirection="down"
        {...props}
      />
    </SnapPointsContext>
  );
}

function BottomSheetTitle(props: BottomSheetTitleProps) {
  return <Drawer.Title data-slot="bottom-sheet-title" {...props} />;
}

function BottomSheetTrigger(props: BottomSheetTriggerProps) {
  return <Drawer.Trigger data-slot="bottom-sheet-trigger" {...props} />;
}

/** A sheet that slides up from the bottom of the screen, for a short task. */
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
