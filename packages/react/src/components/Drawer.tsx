'use client';

import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { bottomSheetStyles } from '@pickle-ui/core/styles/bottom-sheet';
import { dialogStyles } from '@pickle-ui/core/styles/dialog';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Button } from './Button';
import { CloseIcon } from './helpers/CloseIcon';
import { useScrollFocus } from './helpers/useScrollFocus';
import { drawer } from './styles/drawer';

// Fills the gap past the screen edge when a drag pulls a docked drawer inwards.
const edgeFill = cn(
  'after:bg-popover after:pointer-events-none after:absolute after:inset-y-0',
  'after:left-full after:w-12',
  'data-[swipe-direction=left]:after:right-full',
  'data-[swipe-direction=left]:after:left-auto',
);

// A drawer opened over this one leaves its inner edge in view: it moves in, shrinks and darkens.
// Unlike `Dialog`, it can't fade: the page would show through. It comes back with a swipe.
const nestedDepth = cn(
  '[--drawer-depth:calc(var(--nested-drawers,0)-var(--drawer-swipe-progress,0))]',
  'origin-left data-[swipe-direction=left]:origin-right',
  '[--drawer-peek:-1rem] data-[swipe-direction=left]:[--drawer-peek:1rem]',
  'data-nested-drawer-open:[translate:calc(var(--drawer-peek)*var(--drawer-depth))]',
  'data-nested-drawer-open:scale-[calc(1-0.05*var(--drawer-depth))]',
  'data-nested-drawer-open:brightness-[calc(1-0.1*var(--drawer-depth))]',
  'data-nested-drawer-swiping:duration-0',
);

const drawerVariants = tv({
  extend: bottomSheetStyles,
  slots: {
    backdrop: [
      dialogStyles().backdrop(),
      'fixed z-50 opacity-[calc(1-var(--drawer-swipe-progress,0))]',
      'backdrop-blur-sm transition-opacity',
      // iOS 26 Safari leaves a gap under a fixed backdrop; coss positions it on the `relative` body.
      'supports-[-webkit-touch-callout:none]:absolute',
      'data-ending-style:opacity-0',
      'data-starting-style:opacity-0',
      'data-swiping:duration-0',
      drawer.motion,
    ],
    closeButton: 'top-3',
    description: 'text-pretty wrap-anywhere',
    // The popup's inner corners, which its variant sets.
    footer: ['mt-auto rounded-br-(--drawer-corner-right) rounded-bl-(--drawer-corner-left)'],
    header: 'pt-6',
    panel: 'min-h-0 flex-1 overflow-y-auto overscroll-contain first:mt-0',
    panelContent: 'first:pt-6',
    popup: [
      'bg-popover text-popover-foreground relative flex w-[calc(100%-3rem)]',
      'min-w-0 flex-col shadow-lg/5 outline-none',
      'not-dark:bg-clip-padding',
      // Without a `Panel`, the popup scrolls, less the edge's fill: it would scroll too.
      'not-has-data-[slot=drawer-panel]:overflow-x-hidden',
      'not-has-data-[slot=drawer-panel]:overflow-y-auto',
      'not-has-data-[slot=drawer-panel]:after:hidden',
      drawer.swipe,
      nestedDepth,
      '[transform:translateX(var(--drawer-swipe-movement-x,0px))]',
      // Where it slides to when closed: past the right edge, or the left one.
      '[--drawer-out:calc(100%+var(--inset,0px))]',
      'data-[swipe-direction=left]:[--drawer-out:calc(-100%-var(--inset,0px))]',
      'data-ending-style:[transform:translateX(var(--drawer-out))]',
      'data-starting-style:[transform:translateX(var(--drawer-out))]',
    ],
    title: 'text-balance wrap-anywhere',
    viewport: [
      'fixed inset-0 z-50 flex [justify-content:right]',
      'has-data-[swipe-direction=left]:[justify-content:left]',
    ],
  },
  variants: {
    size: {
      lg: { popup: 'max-w-xl' },
      md: { popup: 'max-w-md' },
      sm: { popup: 'max-w-sm' },
    },
    variant: {
      // Physical sides throughout: `side` picks the edge whatever the text direction.
      attached: {
        popup: [
          edgeFill,
          'rounded-l-2xl border-l [--drawer-corner-left:calc(var(--radius-2xl)-1px)]',
          'data-[swipe-direction=left]:rounded-l-none',
          'data-[swipe-direction=left]:rounded-r-2xl',
          'data-[swipe-direction=left]:border-l-0 data-[swipe-direction=left]:border-r',
          'data-[swipe-direction=left]:[--drawer-corner-left:0px]',
          'data-[swipe-direction=left]:[--drawer-corner-right:calc(var(--radius-2xl)-1px)]',
        ],
      },
      // Floats inside the viewport, `--inset` away from its edges.
      inset: {
        popup: [
          drawer.inset,
          'my-(--inset) mr-(--inset) rounded-2xl border',
          'data-[swipe-direction=left]:mr-0 data-[swipe-direction=left]:ml-(--inset)',
          '[--drawer-corner-left:calc(var(--radius-2xl)-1px)]',
          '[--drawer-corner-right:calc(var(--radius-2xl)-1px)]',
        ],
      },
      straight: {
        popup: [
          edgeFill,
          'border-l',
          'data-[swipe-direction=left]:border-l-0 data-[swipe-direction=left]:border-r',
        ],
      },
    },
  },
});

const styles = drawerVariants();

/** Whether the content shows its close button, which the header keeps clear of. */
const DrawerCloseButtonContext = React.createContext(false);

type DrawerBackdropProps = Omit<
  React.ComponentProps<typeof DrawerPrimitive.Backdrop>,
  'className'
> & { className?: string };
type DrawerCloseProps = React.ComponentProps<typeof DrawerPrimitive.Close>;

type DrawerContentProps = React.ComponentProps<typeof DrawerPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Props for Base UI's `Drawer.Portal`, such as `container` or `keepMounted`. */
  portalProps?: DrawerPrimitive.Portal.Props;
  /** Renders a close icon button in the top corner, at the end of the header. Defaults to `false`. */
  showCloseButton?: boolean;
  /** Maximum width of the drawer. Defaults to `md`. */
  size?: DrawerSize;
  /**
   * `inset` floats the drawer away from the viewport's edges, `attached`
   * docks it to its edge with rounded inner corners, and `straight`
   * docks it without rounding. Defaults to `inset`.
   */
  variant?: DrawerVariant;
};
type DrawerDescriptionProps = React.ComponentProps<typeof DrawerPrimitive.Description>;
type DrawerFooterProps = React.ComponentProps<'div'>;
type DrawerHeaderProps = React.ComponentProps<'div'>;
type DrawerPanelProps = React.ComponentProps<typeof DrawerPrimitive.Content>;
// `side` sets the swipe direction, and the snap points, which only apply to
// vertical drawers, are left out.
type DrawerProps = Omit<
  React.ComponentProps<typeof DrawerPrimitive.Root>,
  | 'defaultSnapPoint'
  | 'onSnapPointChange'
  | 'snapPoint'
  | 'snapPoints'
  | 'snapToSequentialPoints'
  | 'swipeDirection'
> & {
  /** The screen edge it slides in from, whatever the text direction. Defaults to `right`. */
  side?: 'left' | 'right';
};
type DrawerSize = NonNullable<VariantProps<typeof drawerVariants>['size']>;
type DrawerTitleProps = React.ComponentProps<typeof DrawerPrimitive.Title>;
type DrawerTriggerProps = React.ComponentProps<typeof DrawerPrimitive.Trigger>;
type DrawerVariant = NonNullable<VariantProps<typeof drawerVariants>['variant']>;

/** The dimmed page behind the drawer; `BottomSheet` shares it. */
function DrawerBackdrop({ className, ...props }: DrawerBackdropProps) {
  return (
    <DrawerPrimitive.Backdrop
      className={cn(styles.backdrop(), className)}
      data-slot="drawer-backdrop"
      {...props}
    />
  );
}

function DrawerClose({ ...props }: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

/** The close icon button in the popup's top corner; `BottomSheet` shares it. */
function DrawerCloseButton(props: DrawerCloseProps) {
  return (
    <DrawerPrimitive.Close
      className={styles.closeButton()}
      data-slot="drawer-close"
      render={<Button size="icon-sm" variant="ghost" />}
      {...props}
    >
      <CloseIcon />
    </DrawerPrimitive.Close>
  );
}

function DrawerContent({
  children,
  className,
  closeLabel = 'Close',
  portalProps,
  showCloseButton = false,
  size = 'md',
  variant = 'inset',
  ...props
}: DrawerContentProps) {
  return (
    <DrawerPrimitive.Portal {...portalProps}>
      <DrawerBackdrop />
      <DrawerPrimitive.Viewport className={styles.viewport()}>
        <DrawerPrimitive.Popup
          className={cn(styles.popup({ size, variant }), className)}
          data-size={size}
          data-slot="drawer-content"
          data-variant={variant}
          {...props}
        >
          <DrawerCloseButtonContext value={showCloseButton}>{children}</DrawerCloseButtonContext>
          {showCloseButton ? <DrawerCloseButton aria-label={closeLabel} /> : null}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      className={cn(styles.description(), className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return <div className={cn(styles.footer(), className)} data-slot="drawer-footer" {...props} />;
}

function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  const hasCloseButton = React.use(DrawerCloseButtonContext);

  return (
    <div
      className={cn(styles.header({ hasCloseButton }), className)}
      data-slot="drawer-header"
      {...props}
    />
  );
}

/**
 * The scrolling body between the header and the footer, which stay in view. Without it, the whole
 * drawer scrolls. Mouse drags in it select text instead of moving the drawer.
 */
function DrawerPanel({ className, ref, ...props }: DrawerPanelProps) {
  const scrollFocus = useScrollFocus<HTMLDivElement>();
  const composedRef = React.useMemo(
    () => composeRefs(ref, scrollFocus.ref),
    [ref, scrollFocus.ref],
  );

  return (
    <DrawerPrimitive.Content
      className={cn(styles.panel(), styles.panelContent(), className)}
      data-slot="drawer-panel"
      ref={composedRef}
      tabIndex={scrollFocus.tabIndex}
      {...props}
    />
  );
}

function DrawerRoot({ side = 'right', ...props }: DrawerProps) {
  return <DrawerPrimitive.Root swipeDirection={side} {...props} />;
}

function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      className={cn(styles.title(), className)}
      data-slot="drawer-title"
      {...props}
    />
  );
}

function DrawerTrigger({ ...props }: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

/** A panel that slides in from a side of the window, for a longer task than a `Dialog`'s. */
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

export { Drawer, DrawerBackdrop, DrawerCloseButton, DrawerCloseButtonContext };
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
