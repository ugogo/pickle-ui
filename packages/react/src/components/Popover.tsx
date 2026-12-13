import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { popup } from './styles/popup';
import { Text } from './Text';

const popover = tv({
  slots: {
    content: [popup.surface, 'flex w-72 flex-col gap-4 p-4 text-sm outline-none'],
    description: 'text-muted-foreground',
    header: 'flex flex-col gap-1 text-sm',
    positioner: 'z-50',
    title: 'font-heading text-base',
  },
});

const styles = popover();

type PopoverAnchorProps = React.ComponentProps<'div'>;
type PopoverContentProps = Pick<
  React.ComponentProps<typeof PopoverPrimitive.Positioner>,
  'align' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof PopoverPrimitive.Popup>;
type PopoverDescriptionProps = React.ComponentProps<'p'>;
type PopoverHeaderProps = React.ComponentProps<'div'>;
type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;
type PopoverTitleProps = React.ComponentProps<'h2'>;
type PopoverTriggerProps = React.ComponentProps<typeof PopoverPrimitive.Trigger>;

function PopoverAnchor({ ...props }: PopoverAnchorProps) {
  return <div data-slot="popover-anchor" {...props} />;
}

function PopoverContent({
  align = 'center',
  className,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <PopoverPrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="popover-content"
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <p className={styles.description({ className })} data-slot="popover-description" {...props} />
  );
}

function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return <div className={styles.header({ className })} data-slot="popover-header" {...props} />;
}

function PopoverRoot({ ...props }: PopoverProps) {
  return <PopoverPrimitive.Root {...props} />;
}

function PopoverTitle({ children, className, ...props }: PopoverTitleProps) {
  return (
    <Text
      as="h2"
      className={styles.title({ className })}
      data-slot="popover-title"
      variant="h4"
      {...props}
    >
      {children}
    </Text>
  );
}

function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

const Popover = Object.assign(PopoverRoot, {
  Anchor: PopoverAnchor,
  Content: PopoverContent,
  Description: PopoverDescription,
  Header: PopoverHeader,
  Title: PopoverTitle,
  Trigger: PopoverTrigger,
});

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};
export type {
  PopoverAnchorProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverHeaderProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
};
