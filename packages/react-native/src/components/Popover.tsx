import {
  Close,
  Content,
  Overlay,
  Portal,
  type PortalProps,
  Root,
  Trigger,
} from '@rn-primitives/popover';
import { type Ref, use } from 'react';
import { View, type ViewProps } from 'react-native';

import { composeRefs } from '../lib/compose-refs';
import { tv } from '../lib/tv';
import { Button, type ButtonProps } from './Button';
import { DialogPopup } from './helpers/DialogMotion';
import { usePresence } from './helpers/motion';
import { type OpenableRef, type OpenProps, OpenStateContext, useOpenState } from './helpers/open';
import { PortalHostNameContext } from './helpers/portal';
import { Text, type TextProps } from './Text';

const popover = tv({
  slots: {
    content: [
      'border-border bg-popover w-72 gap-4 rounded-lg border p-4',
      'shadow-lg shadow-black/5',
      // Tall content scrolls inside the room Radix leaves, as on the web.
      // shortcut: on native it overflows the screen; scroll tall content yourself (see the skill's
      // overlay notes on `ScrollView`).
      'web:max-h-(--radix-popover-content-available-height) web:overflow-y-auto',
    ],
    description: 'font-sans',
    header: 'gap-1',
    // Native only: catches the presses outside the popover. On the web, Radix does.
    overlay: 'native:absolute native:inset-0',
    title: 'font-heading text-base font-medium',
  },
});

const styles = popover();

// The popup grows from its trigger's side.
const ORIGINS = { bottom: 'top', left: 'right', right: 'left', top: 'bottom' } as const;

export type PopoverCloseProps = ButtonProps;

export type PopoverContentProps = Omit<
  React.ComponentProps<typeof Content>,
  'asChild' | 'forceMount'
> & {
  /** Where the popover renders: `hostName`, the `PortalHost` to render in; `container`, on the web. */
  portalProps?: Omit<PortalProps, 'children'>;
};

export type PopoverDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type PopoverHeaderProps = ViewProps;
export type PopoverProps = Omit<React.ComponentProps<typeof Root>, 'asChild' | 'onOpenChange'> &
  OpenProps;
export type PopoverTitleProps = Omit<TextProps, 'variant'>;
export type PopoverTriggerProps = ButtonProps;

function PopoverClose(props: PopoverCloseProps) {
  return (
    <Close asChild>
      <Button {...props} />
    </Close>
  );
}

function PopoverContent({
  align = 'center',
  children,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  // On close, `@rn-primitives` unmounts the portal at once, so only the enter shows.
  const hostName = use(PortalHostNameContext);
  const open = use(OpenStateContext)?.open ?? false;
  const { progress } = usePresence(open, {
    enter: 'normal',
    exit: 'short',
  });

  return (
    <Portal hostName={hostName} {...portalProps}>
      <Overlay className={styles.overlay()}>
        <Content
          align={align}
          // Keeps the popover 8pt from the screen's edges.
          insets={{ bottom: 8, left: 8, right: 8, top: 8 }}
          side={side}
          sideOffset={sideOffset}
          {...props}
        >
          <DialogPopup
            className={styles.content({ className })}
            progress={progress}
            style={{ transformOrigin: ORIGINS[side] }}
          >
            {children}
          </DialogPopup>
        </Content>
      </Overlay>
    </Portal>
  );
}

function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <Text className={styles.description({ className })} tone="muted" variant="body" {...props} />
  );
}

function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return <View className={styles.header({ className })} {...props} />;
}

function PopoverRoot({ defaultOpen, onOpenChange, open, ...props }: PopoverProps) {
  const state = useOpenState({ defaultOpen, onOpenChange, open });

  return (
    <OpenStateContext value={state}>
      <Root onOpenChange={state.onOpenChange} {...props} />
    </OpenStateContext>
  );
}

function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return <Text className={styles.title({ className })} variant="h4" {...props} />;
}

function PopoverTrigger({ ref, ...props }: PopoverTriggerProps) {
  const triggerRef = use(OpenStateContext)?.triggerRef;

  return (
    <Trigger asChild ref={composeRefs<OpenableRef>(triggerRef, ref as Ref<OpenableRef>)}>
      <Button {...props} />
    </Trigger>
  );
}

/** Content that opens next to its trigger and leaves the screen usable. */
const Popover = Object.assign(PopoverRoot, {
  Close: PopoverClose,
  Content: PopoverContent,
  Description: PopoverDescription,
  Header: PopoverHeader,
  Title: PopoverTitle,
  Trigger: PopoverTrigger,
});

export { Popover };
