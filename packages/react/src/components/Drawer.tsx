import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer';
import { IconX } from '@tabler/icons-react';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Button } from './Button';
import { dialog } from './styles/dialog';
import { drawer } from './styles/drawer';

const dialogStyles = dialog();

// Fills the gap past the screen edge when a drag pulls a docked drawer inwards.
const edgeFill = cn(
  'after:bg-popover after:pointer-events-none after:absolute after:inset-y-0',
  'after:left-full after:w-12',
  'data-[swipe-direction=left]:after:right-full',
  'data-[swipe-direction=left]:after:left-auto',
);

const drawerVariants = tv({
  defaultVariants: { size: 'md', variant: 'inset' },
  slots: {
    backdrop: [
      'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))]',
      'backdrop-blur-sm transition-opacity',
      // iOS 26 Safari leaves a gap under a fixed backdrop; coss positions it on the `relative` body.
      'supports-[-webkit-touch-callout:none]:absolute',
      'data-ending-style:opacity-0',
      'data-starting-style:opacity-0',
      'data-swiping:duration-0',
      drawer.motion,
    ],
    closeButton: 'absolute top-3 right-3',
    footer: [dialogStyles.footer(), 'bg-muted/72 mt-auto border-t px-6 py-4'],
    header: 'flex flex-col gap-1.5 p-6',
    panel: [
      // Pulled 4px into the header's padding and padded back, so the 2px focus
      // outline of a field at its top isn't clipped by the scroll container.
      '-mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-6',
      'first:mt-0 first:pt-6',
    ],
    popup: [
      'bg-popover text-popover-foreground relative flex w-[calc(100%-3rem)]',
      'min-w-0 flex-col shadow-lg/5 outline-none',
      'not-dark:bg-clip-padding',
      drawer.swipe,
      '[transform:translateX(var(--drawer-swipe-movement-x,0px))]',
      // Where it slides to when closed: past the right edge, or the left one.
      '[--drawer-out:calc(100%+var(--inset,0px))]',
      'data-[swipe-direction=left]:[--drawer-out:calc(-100%-var(--inset,0px))]',
      'data-ending-style:[transform:translateX(var(--drawer-out))]',
      'data-starting-style:[transform:translateX(var(--drawer-out))]',
    ],
    viewport: [
      'fixed inset-0 z-50 flex justify-end',
      'has-data-[swipe-direction=left]:justify-start',
    ],
  },
  variants: {
    showCloseButton: {
      // Keeps the title clear of the close button.
      true: { popup: '**:data-[slot=drawer-header]:pr-12' },
    },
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
          'rounded-l-2xl border-l [--corner:calc(var(--radius-2xl)-1px)]',
          'data-[swipe-direction=left]:rounded-l-none',
          'data-[swipe-direction=left]:rounded-r-2xl',
          'data-[swipe-direction=left]:border-l-0 data-[swipe-direction=left]:border-r',
          '**:data-[slot=drawer-footer]:rounded-bl-(--corner)',
          'data-[swipe-direction=left]:**:data-[slot=drawer-footer]:rounded-bl-none',
          'data-[swipe-direction=left]:**:data-[slot=drawer-footer]:rounded-br-(--corner)',
        ],
      },
      // Floats inside the viewport, `--inset` away from its edges.
      inset: {
        popup: [
          drawer.inset,
          'my-(--inset) mr-(--inset) rounded-2xl border',
          'data-[swipe-direction=left]:mr-0 data-[swipe-direction=left]:ml-(--inset)',
          '**:data-[slot=drawer-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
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
  /**
   * Renders a close icon button in the top-right corner. Defaults to `false`.
   */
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
      className={styles.backdrop({ className })}
      data-slot="drawer-backdrop"
      {...props}
    />
  );
}

function DrawerClose({ ...props }: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

/** The close icon button in the popup's top-right corner; `BottomSheet` shares it. */
function DrawerCloseButton(props: DrawerCloseProps) {
  return (
    <DrawerPrimitive.Close
      className={styles.closeButton()}
      data-slot="drawer-close"
      render={<Button size="icon-sm" variant="ghost" />}
      {...props}
    >
      <IconX />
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
          className={cn(styles.popup({ showCloseButton, size, variant }), className)}
          data-size={size}
          data-slot="drawer-content"
          data-variant={variant}
          {...props}
        >
          {children}
          {showCloseButton ? <DrawerCloseButton aria-label={closeLabel} /> : null}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      className={cn(dialogStyles.description(), className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return <div className={styles.footer({ className })} data-slot="drawer-footer" {...props} />;
}

function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return <div className={styles.header({ className })} data-slot="drawer-header" {...props} />;
}

/**
 * The scrolling body between the header and the footer. Mouse drags in it
 * select text instead of moving the drawer.
 */
function DrawerPanel({ className, ...props }: DrawerPanelProps) {
  return (
    <DrawerPrimitive.Content
      className={cn(styles.panel(), className)}
      data-slot="drawer-panel"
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
      className={cn(dialogStyles.title(), className)}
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

// The parts `BottomSheet` builds on; `entries/drawer.ts` exports only `Drawer`.
export { Drawer, DrawerBackdrop, DrawerCloseButton };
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
