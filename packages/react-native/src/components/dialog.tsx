import {
  Close,
  Content,
  Description,
  Overlay,
  Portal,
  type PortalProps,
  Root,
  Title,
  Trigger,
} from '@rn-primitives/dialog';
import { createContext, use } from 'react';
import { Platform, ScrollView, View } from 'react-native';

import { cn } from '../lib/cn';
import { Button, type ButtonProps } from './button';
import { AvoidKeyboard } from './helpers/avoid-keyboard';
import { CloseIcon } from './helpers/close-icon';
import { dialog, type DialogSize } from './helpers/dialog';
import { DialogBackdrop, DialogPopup, useDialogMotion } from './helpers/dialog-motion';
import { PortalHostNameContext } from './helpers/portal';
import { useLatestHandler } from './helpers/use-latest-handler';
import { Text, type TextProps } from './text';

const styles = dialog();

/** Whether the content shows its close button, which the header keeps clear of. */
const DialogCloseButtonContext = createContext(false);

/** Whether a press on the backdrop leaves the dialog open. */
const PointerDismissalContext = createContext(false);

export type DialogCloseProps = ButtonProps;

export type DialogContentProps = Omit<
  React.ComponentProps<typeof Content>,
  'asChild' | 'forceMount'
> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Where the dialog renders: `hostName`, the `PortalHost` to render in; `container`, on the web. */
  portalProps?: Omit<PortalProps, 'children'>;
  /** Renders a close icon button in the top-right corner. Defaults to `true`. */
  showCloseButton?: boolean;
  /** Maximum width of the dialog. Defaults to `md`. */
  size?: DialogSize;
};

export type DialogDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type DialogFooterProps = React.ComponentProps<typeof View>;
export type DialogHeaderProps = React.ComponentProps<typeof View>;
export type DialogPanelProps = React.ComponentProps<typeof ScrollView>;
export type DialogProps = Omit<React.ComponentProps<typeof Root>, 'asChild'> & {
  /**
   * Keeps the dialog open when the backdrop is pressed, so it only closes through a close button
   * or the back button. Defaults to `false`: a backdrop press closes it.
   */
  disablePointerDismissal?: boolean;
};
export type DialogTitleProps = Omit<TextProps, 'tone' | 'variant'>;
export type DialogTriggerProps = ButtonProps;

function DialogClose(props: DialogCloseProps) {
  return (
    <Close asChild>
      <Button {...props} />
    </Close>
  );
}

function DialogContent({
  children,
  className,
  closeLabel = 'Close',
  onInteractOutside,
  portalProps,
  showCloseButton = true,
  size = 'md',
  ...props
}: DialogContentProps) {
  const isPointerDismissalDisabled = use(PointerDismissalContext);
  const hostName = use(PortalHostNameContext);
  const { forceMount, open, progress } = useDialogMotion();

  return (
    <Portal forceMount={forceMount} hostName={hostName} {...portalProps}>
      <Overlay
        className={styles.viewport()}
        closeOnPress={!isPointerDismissalDisabled}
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
              if (isPointerDismissalDisabled)
                (event as { preventDefault: () => void }).preventDefault();
              onInteractOutside?.(event);
            }}
            {...props}
          >
            <DialogPopup className={cn(styles.popup({ size }), className)} progress={progress}>
              <DialogCloseButtonContext value={showCloseButton}>
                {children}
              </DialogCloseButtonContext>
              {showCloseButton ? (
                <Close asChild>
                  <Button
                    accessibilityLabel={closeLabel}
                    className={styles.closeButton()}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <CloseIcon />
                  </Button>
                </Close>
              ) : null}
            </DialogPopup>
          </Content>
        </AvoidKeyboard>
      </Overlay>
    </Portal>
  );
}

// Only Radix's `Title` and `Description` take `asChild`: the native ones wrap their child in a text
// of their own, and a nested text ignores `numberOfLines`, margins and padding.
function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  const description = <Text className={cn(styles.description(), className)} {...props} />;

  return Platform.OS === 'web' ? <Description asChild>{description}</Description> : description;
}

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <View className={cn(styles.footer(), className)} {...props} />;
}

/** Scrolls when it alone is taller than the screen, so the footer's buttons stay in reach. */
function DialogHeader({ className, ...props }: DialogHeaderProps) {
  const hasCloseButton = use(DialogCloseButtonContext);

  return (
    <DialogPanel style={{ flexShrink: 1 }}>
      <View className={cn(styles.header({ hasCloseButton }), className)} {...props} />
    </DialogPanel>
  );
}

/**
 * The scrolling body between the header and the footer. The dialog itself doesn't scroll, so put
 * whatever can grow taller than the screen in it, such as a form or a list.
 */
function DialogPanel({
  children,
  className,
  contentContainerClassName,
  style,
  ...props
}: DialogPanelProps) {
  return (
    <ScrollView
      // iOS drags a body that fits, too.
      alwaysBounceVertical={false}
      className={cn(styles.panel(), className)}
      keyboardShouldPersistTaps="handled"
      // Gives way long before the header does. A style, because the `flex-shrink` that
      // React Native Web sets on a `ScrollView` wins over a class.
      style={[{ flexShrink: 1000 }, style]}
      {...props}
    >
      {/* Takes the touch before the popup does: on iOS, a scroll view doesn't scroll while an
          ancestor holds it, and the popup takes every touch so a press inside doesn't close it. */}
      <View
        className={cn(styles.panelContent(), contentContainerClassName)}
        onStartShouldSetResponder={() => true}
      >
        {children}
      </View>
    </ScrollView>
  );
}

function DialogRoot({ disablePointerDismissal = false, onOpenChange, ...props }: DialogProps) {
  const handleOpenChange = useLatestHandler(onOpenChange);

  return (
    <PointerDismissalContext value={disablePointerDismissal}>
      <Root onOpenChange={handleOpenChange} {...props} />
    </PointerDismissalContext>
  );
}

function DialogTitle({ className, ...props }: DialogTitleProps) {
  const title = <Text className={cn(styles.title(), className)} role="heading" {...props} />;

  return Platform.OS === 'web' ? <Title asChild>{title}</Title> : title;
}

function DialogTrigger(props: DialogTriggerProps) {
  return (
    <Trigger asChild>
      <Button {...props} />
    </Trigger>
  );
}

/** A window over the screen for a short task. Use `AlertDialog` to confirm an action. */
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

// The parts `AlertDialog` shares.
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogTitle,
  DialogTrigger,
};
