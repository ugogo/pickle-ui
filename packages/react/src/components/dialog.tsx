'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import * as React from 'react';

import { composeRefs } from '../lib/compose-refs';
import { cn } from '../lib/utils';
import { Button } from './button';
import { CloseIcon } from './helpers/close-icon';
import { usePopupFocus } from './helpers/use-popup-focus';
import { useScrollFocus } from './helpers/use-scroll-focus';
import { dialog, type DialogSize } from './styles/dialog';

const styles = dialog();

/** Whether the content shows its close button, which the header keeps clear of. */
const DialogCloseButtonContext = React.createContext(false);

type DialogCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>;
type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Popup> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Props for Base UI's `Dialog.Portal`, such as `container` or `keepMounted`. */
  portalProps?: DialogPrimitive.Portal.Props;
  /** Renders a close icon button in the top-right corner. Defaults to `true`. */
  showCloseButton?: boolean;
  /** Maximum width of the dialog. Defaults to `md`. */
  size?: DialogSize;
};
type DialogDescriptionProps = React.ComponentProps<typeof DialogPrimitive.Description>;
type DialogFooterProps = React.ComponentProps<'div'>;
type DialogHeaderProps = React.ComponentProps<'div'>;
type DialogPanelProps = React.ComponentProps<'div'>;
type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;
type DialogTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>;
type DialogTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>;

function DialogClose({ ...props }: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogContent({
  children,
  className,
  closeLabel = 'Close',
  portalProps,
  ref,
  showCloseButton = true,
  size = 'md',
  ...props
}: DialogContentProps) {
  const popupFocus = usePopupFocus();

  const composedRef = React.useMemo(() => composeRefs(ref, popupFocus.ref), [popupFocus.ref, ref]);

  return (
    <DialogPrimitive.Portal {...portalProps}>
      <DialogPrimitive.Backdrop className={styles.backdrop()} data-slot="dialog-backdrop" />
      <DialogPrimitive.Viewport className={styles.viewport()}>
        <DialogPrimitive.Popup
          className={cn(styles.popup({ size }), className)}
          data-size={size}
          data-slot="dialog-content"
          initialFocus={popupFocus.initialFocus}
          ref={composedRef}
          {...props}
        >
          <DialogCloseButtonContext value={showCloseButton}>{children}</DialogCloseButtonContext>
          {showCloseButton ? (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              className={styles.closeButton()}
              data-slot="dialog-close"
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <CloseIcon />
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
}

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      className={cn(styles.description(), className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn(styles.footer(), className)} data-slot="dialog-footer" {...props} />;
}

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  const hasCloseButton = React.use(DialogCloseButtonContext);

  return (
    <div
      className={cn(styles.header({ hasCloseButton }), className)}
      data-slot="dialog-header"
      {...props}
    />
  );
}

/**
 * Optional: the body between the header and the footer. With it, a tall dialog keeps its header
 * and footer in view and scrolls the panel.
 */
function DialogPanel({ className, ref, ...props }: DialogPanelProps) {
  const scrollFocus = useScrollFocus<HTMLDivElement>();
  const composedRef = React.useMemo(
    () => composeRefs(ref, scrollFocus.ref),
    [ref, scrollFocus.ref],
  );

  return (
    <div
      className={cn(styles.panel(), styles.panelContent(), className)}
      data-slot="dialog-panel"
      ref={composedRef}
      tabIndex={scrollFocus.tabIndex}
      {...props}
    />
  );
}

function DialogRoot({ ...props }: DialogProps) {
  return <DialogPrimitive.Root {...props} />;
}

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      className={cn(styles.title(), className)}
      data-slot="dialog-title"
      {...props}
    />
  );
}

function DialogTrigger({ ...props }: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

/** A window over the page for a short task. Use `AlertDialog` to confirm an action. */
const Dialog = Object.assign(DialogRoot, {
  Close: DialogClose,
  Content: DialogContent,
  Description: DialogDescription,
  Footer: DialogFooter,
  Header: DialogHeader,
  Panel: DialogPanel,
  Title: DialogTitle,
  Trigger: DialogTrigger,
});

export { Dialog };
export type {
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogPanelProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
};
