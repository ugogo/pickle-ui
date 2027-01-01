'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import * as React from 'react';

import { composeRefs } from '../lib/compose-refs';
import { cn } from '../lib/utils';
import { usePopupFocus } from './helpers/use-popup-focus';
import { dialog, type DialogSize } from './styles/dialog';

const styles = dialog();

type AlertDialogCloseProps = React.ComponentProps<typeof AlertDialogPrimitive.Close>;
type AlertDialogContentProps = React.ComponentProps<typeof AlertDialogPrimitive.Popup> & {
  /** Props for Base UI's `AlertDialog.Portal`, such as `container` or `keepMounted`. */
  portalProps?: AlertDialogPrimitive.Portal.Props;
  /** Maximum width of the dialog. Defaults to `md`. */
  size?: DialogSize;
};
type AlertDialogDescriptionProps = React.ComponentProps<typeof AlertDialogPrimitive.Description>;
type AlertDialogFooterProps = React.ComponentProps<'div'>;
type AlertDialogHeaderProps = React.ComponentProps<'div'>;
type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive.Root> & {
  /**
   * Keeps the dialog open when the backdrop is clicked, so it only closes
   * through `AlertDialog.Close` or Escape. Defaults to `false`: a backdrop
   * click closes the dialog.
   */
  disablePointerDismissal?: boolean;
};
type AlertDialogTitleProps = React.ComponentProps<typeof AlertDialogPrimitive.Title>;
type AlertDialogTriggerProps = React.ComponentProps<typeof AlertDialogPrimitive.Trigger>;

function AlertDialogClose({ ...props }: AlertDialogCloseProps) {
  return <AlertDialogPrimitive.Close data-slot="alert-dialog-close" {...props} />;
}

function AlertDialogContent({
  className,
  portalProps,
  ref,
  size = 'md',
  ...props
}: AlertDialogContentProps) {
  const popupFocus = usePopupFocus();

  const composedRef = React.useMemo(() => composeRefs(ref, popupFocus.ref), [popupFocus.ref, ref]);

  return (
    <AlertDialogPrimitive.Portal {...portalProps}>
      <AlertDialogPrimitive.Backdrop
        className={styles.backdrop()}
        data-slot="alert-dialog-backdrop"
      />
      <AlertDialogPrimitive.Viewport className={styles.viewport()}>
        <AlertDialogPrimitive.Popup
          className={cn(styles.popup({ size }), className)}
          data-size={size}
          data-slot="alert-dialog-content"
          initialFocus={popupFocus.initialFocus}
          ref={composedRef}
          // The Dialog root renders `dialog`.
          role="alertdialog"
          {...props}
        />
      </AlertDialogPrimitive.Viewport>
    </AlertDialogPrimitive.Portal>
  );
}

function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      className={cn(styles.description(), className)}
      data-slot="alert-dialog-description"
      {...props}
    />
  );
}

function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div className={cn(styles.footer(), className)} data-slot="alert-dialog-footer" {...props} />
  );
}

function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div className={cn(styles.header(), className)} data-slot="alert-dialog-header" {...props} />
  );
}

// Unlike coss, a backdrop click closes it, as Escape does, unless `disablePointerDismissal`.
function AlertDialogRoot({ disablePointerDismissal = false, ...props }: AlertDialogProps) {
  // Base UI's alert dialog always ignores outside presses. A modal Dialog root shares every part
  // and closes on them; one root for both keeps the content when the prop changes while open.
  return (
    <DialogPrimitive.Root {...props} disablePointerDismissal={disablePointerDismissal} modal />
  );
}

function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      className={cn(styles.title(), className)}
      data-slot="alert-dialog-title"
      {...props}
    />
  );
}

function AlertDialogTrigger({ ...props }: AlertDialogTriggerProps) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

/** Asks to confirm an action before it runs. */
const AlertDialog = Object.assign(AlertDialogRoot, {
  Close: AlertDialogClose,
  Content: AlertDialogContent,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Header: AlertDialogHeader,
  Title: AlertDialogTitle,
  Trigger: AlertDialogTrigger,
});

export { AlertDialog };
export type {
  AlertDialogCloseProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogHeaderProps,
  AlertDialogProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
};
