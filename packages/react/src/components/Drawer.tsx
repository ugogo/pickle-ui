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
);

const drawerVariants = tv({
  defaultVariants: { size: 'md', variant: 'inset' },
  slots: {
    backdrop: [
      'fixed inset-0 z-50 bg-black/32 opacity-[calc(1-var(--drawer-swipe-progress,0))]',
      'backdrop-blur-sm transition-opacity',
      'data-ending-style:opacity-0',
      'data-starting-style:opacity-0',
      'data-swiping:duration-0',
      drawer.motion,
    ],
    closeButton: 'absolute top-3 right-3',
    footer: [dialogStyles.footer(), 'bg-muted/72 mt-auto border-t px-6 py-4'],
    header: 'flex flex-col gap-1.5 p-6',
    panel: [
      // Pulled 4px into the header's padding and padded back, so the 3px focus
      // ring of a field at its top isn't clipped by the scroll container.
      '-mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-6',
      'first:mt-0 first:pt-6',
    ],
    popup: [
      'bg-popover text-popover-foreground relative ml-auto flex w-[calc(100%-3rem)]',
      'min-w-0 flex-col shadow-lg/5 outline-none',
      'not-dark:bg-clip-padding',
      drawer.swipe,
      '[transform:translateX(var(--drawer-swipe-movement-x,0px))]',
      'data-ending-style:[transform:translateX(calc(100%+var(--inset,0px)))]',
      'data-starting-style:[transform:translateX(calc(100%+var(--inset,0px)))]',
    ],
    viewport: 'fixed inset-0 z-50 flex',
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
      // Physical sides throughout: the drawer slides in from the right
      // whatever the text direction.
      attached: {
        popup: [
          edgeFill,
          'rounded-l-2xl border-l',
          '**:data-[slot=drawer-footer]:rounded-bl-[calc(var(--radius-2xl)-1px)]',
        ],
      },
      // Floats inside the viewport, `--inset` away from its edges.
      inset: {
        popup: [
          drawer.inset,
          'my-(--inset) mr-(--inset) rounded-2xl border',
          '**:data-[slot=drawer-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
        ],
      },
      straight: { popup: [edgeFill, 'border-l'] },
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
  /**
   * Renders a close icon button in the top-right corner. Defaults to `false`.
   */
  showCloseButton?: boolean;
  /** Maximum width of the drawer. Defaults to `md`. */
  size?: DrawerSize;
  /**
   * `inset` floats the drawer away from the viewport's edges, `attached`
   * docks it to the right edge with rounded inner corners, and `straight`
   * docks it without rounding. Defaults to `inset`.
   */
  variant?: DrawerVariant;
};
type DrawerDescriptionProps = React.ComponentProps<typeof DrawerPrimitive.Description>;
type DrawerFooterProps = React.ComponentProps<'div'>;
type DrawerHeaderProps = React.ComponentProps<'div'>;
type DrawerPanelProps = React.ComponentProps<typeof DrawerPrimitive.Content>;
// The drawer always slides in from the right, so the swipe direction is fixed
// and the snap points, which only apply to vertical drawers, are left out.
type DrawerProps = Omit<
  React.ComponentProps<typeof DrawerPrimitive.Root>,
  | 'defaultSnapPoint'
  | 'onSnapPointChange'
  | 'snapPoint'
  | 'snapPoints'
  | 'snapToSequentialPoints'
  | 'swipeDirection'
>;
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
  showCloseButton = false,
  size = 'md',
  variant = 'inset',
  ...props
}: DrawerContentProps) {
  return (
    <DrawerPrimitive.Portal>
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

function DrawerRoot(props: DrawerProps) {
  return <DrawerPrimitive.Root swipeDirection="right" {...props} />;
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
