import {
  Dialog,
  DialogClose,
  type DialogCloseProps,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  type DialogHeaderProps,
  DialogPanel,
  type DialogProps,
  DialogTitle,
  type DialogTitleProps,
  DialogTrigger,
  type DialogTriggerProps,
} from './Dialog';

export type AlertDialogCloseProps = DialogCloseProps;
export type AlertDialogContentProps = Omit<DialogContentProps, 'closeLabel' | 'showCloseButton'>;
export type AlertDialogDescriptionProps = DialogDescriptionProps;
export type AlertDialogFooterProps = DialogFooterProps;
export type AlertDialogHeaderProps = DialogHeaderProps;
export type AlertDialogProps = DialogProps;
export type AlertDialogTitleProps = DialogTitleProps;
export type AlertDialogTriggerProps = DialogTriggerProps;

function AlertDialogContent(props: AlertDialogContentProps) {
  return <DialogContent role="alertdialog" {...props} showCloseButton={false} />;
}

/** Scrolls when the dialog is taller than the screen, so the footer's buttons stay in reach. */
function AlertDialogHeader(props: AlertDialogHeaderProps) {
  return (
    <DialogPanel>
      <DialogHeader {...props} />
    </DialogPanel>
  );
}

function AlertDialogRoot(props: AlertDialogProps) {
  return <Dialog {...props} />;
}

/** Asks to confirm an action before it runs. */
const AlertDialog = Object.assign(AlertDialogRoot, {
  Close: DialogClose,
  Content: AlertDialogContent,
  Description: DialogDescription,
  Footer: DialogFooter,
  Header: AlertDialogHeader,
  Title: DialogTitle,
  Trigger: DialogTrigger,
});

export { AlertDialog };
