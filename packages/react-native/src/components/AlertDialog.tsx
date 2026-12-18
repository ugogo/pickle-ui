import { Content, Overlay, Portal, type PortalProps, Root } from '@rn-primitives/dialog';
import { createContext, use } from 'react';

import {
  DialogClose,
  type DialogCloseProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  type DialogHeaderProps,
  DialogTitle,
  type DialogTitleProps,
  DialogTrigger,
  type DialogTriggerProps,
} from './Dialog';
import { AvoidKeyboard } from './helpers/AvoidKeyboard';
import { dialog, type DialogSize } from './helpers/dialog';
import { DialogBackdrop, DialogPopup, useDialogMotion } from './helpers/DialogMotion';
import { PortalHostNameContext } from './helpers/portal';

const styles = dialog();

/** Whether a press on the backdrop leaves the dialog open. */
const PointerDismissalContext = createContext(false);

export type AlertDialogCloseProps = DialogCloseProps;

export type AlertDialogContentProps = Omit<
  React.ComponentProps<typeof Content>,
  'asChild' | 'forceMount'
> & {
  /** Where the dialog renders: `hostName`, the `PortalHost` to render in; `container`, on the web. */
  portalProps?: Omit<PortalProps, 'children'>;
  /** Maximum width of the dialog. Defaults to `md`. */
  size?: DialogSize;
};

export type AlertDialogDescriptionProps = DialogDescriptionProps;
export type AlertDialogFooterProps = DialogFooterProps;
export type AlertDialogHeaderProps = DialogHeaderProps;
export type AlertDialogProps = Omit<React.ComponentProps<typeof Root>, 'asChild'> & {
  /**
   * Keeps the dialog open when the backdrop is pressed, so it only closes through
   * `AlertDialog.Close` or the back button. Defaults to `false`: a backdrop press closes it.
   */
  disablePointerDismissal?: boolean;
};
export type AlertDialogTitleProps = DialogTitleProps;
export type AlertDialogTriggerProps = DialogTriggerProps;

function AlertDialogContent({
  children,
  className,
  onInteractOutside,
  portalProps,
  size = 'md',
  ...props
}: AlertDialogContentProps) {
  const disablePointerDismissal = use(PointerDismissalContext);
  const hostName = use(PortalHostNameContext);
  const { forceMount, open, progress } = useDialogMotion();

  return (
    <Portal forceMount={forceMount} hostName={hostName} {...portalProps}>
      <Overlay
        className={styles.overlay()}
        closeOnPress={!disablePointerDismissal}
        forceMount={forceMount}
        // Lets presses through while it animates out.
        style={open ? undefined : { pointerEvents: 'none' }}
      >
        <DialogBackdrop progress={progress} />
        <AvoidKeyboard>
          <Content
            asChild
            forceMount={forceMount}
            // The web's outside press, which `closeOnPress` doesn't reach. A DOM event, which the
            // native build's types leave out.
            onInteractOutside={(event) => {
              if (disablePointerDismissal)
                (event as unknown as { preventDefault: () => void }).preventDefault();
              onInteractOutside?.(event);
            }}
            role="alertdialog"
            {...props}
          >
            <DialogPopup className={styles.popup({ className, size })} progress={progress}>
              {children}
            </DialogPopup>
          </Content>
        </AvoidKeyboard>
      </Overlay>
    </Portal>
  );
}

// As on the web, a backdrop press closes it; `disablePointerDismissal` forces a choice.
function AlertDialogRoot({ disablePointerDismissal = false, ...props }: AlertDialogProps) {
  return (
    <PointerDismissalContext value={disablePointerDismissal}>
      <Root {...props} />
    </PointerDismissalContext>
  );
}

/** Asks to confirm an action before it runs. */
const AlertDialog = Object.assign(AlertDialogRoot, {
  Close: DialogClose,
  Content: AlertDialogContent,
  Description: DialogDescription,
  Footer: DialogFooter,
  Header: DialogHeader,
  Title: DialogTitle,
  Trigger: DialogTrigger,
});

export { AlertDialog };
