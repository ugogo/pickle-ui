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
import { Appear, useAnimateIn } from './helpers/Appear';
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
    title: 'font-heading text-base',
  },
});

const styles = popover();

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
  const animate = useAnimateIn(use(OpenStateContext)?.open ?? false);

  return (
    <Portal hostName={use(PortalHostNameContext)} {...portalProps}>
      <Overlay className={styles.overlay()}>
        <Content
          align={align}
          // The trigger's 44pt hit area and the screen's edges.
          insets={{ bottom: 8, left: 8, right: 8, top: 8 }}
          side={side}
          sideOffset={sideOffset}
          {...props}
        >
          <Appear animate={animate} className={styles.content({ className })} side={side}>
            {children}
          </Appear>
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
    <OpenStateContext value={{ open: state.open, triggerRef: state.triggerRef }}>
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
    <Trigger
      asChild
      ref={composeRefs<OpenableRef>(triggerRef ?? undefined, ref as Ref<OpenableRef>)}
    >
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
