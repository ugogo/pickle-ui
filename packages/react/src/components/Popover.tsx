import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { popup } from './styles/popup';
import { Text } from './Text';

const popover = tv({
  slots: {
    content: [
      popup.surface,
      'flex w-72 flex-col gap-4 p-4 text-sm outline-none',
      // Tall content scrolls inside the room the viewport leaves, as in coss.
      'max-h-(--available-height) overflow-y-auto',
    ],
    description: 'text-muted-foreground',
    header: 'flex flex-col gap-1 text-sm',
    positioner: 'z-50 max-w-(--available-width)',
    title: 'font-heading text-base font-medium',
  },
});

const styles = popover();

type PopoverCloseProps = React.ComponentProps<typeof PopoverPrimitive.Close>;
type PopoverContentProps = Pick<
  React.ComponentProps<typeof PopoverPrimitive.Positioner>,
  'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof PopoverPrimitive.Popup> & {
    /** Props for Base UI's `Popover.Portal`, such as `container` or `keepMounted`. */
    portalProps?: PopoverPrimitive.Portal.Props;
  };
type PopoverDescriptionProps = React.ComponentProps<typeof PopoverPrimitive.Description>;
type PopoverHeaderProps = React.ComponentProps<'div'>;
type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;
type PopoverTitleProps = React.ComponentProps<typeof PopoverPrimitive.Title>;
type PopoverTriggerProps = React.ComponentProps<typeof PopoverPrimitive.Trigger>;

function PopoverClose(props: PopoverCloseProps) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

function PopoverContent({
  align = 'center',
  alignOffset = 0,
  anchor,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal {...portalProps}>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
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
    <PopoverPrimitive.Description
      className={cn(styles.description(), className)}
      data-slot="popover-description"
      {...props}
    />
  );
}

function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return <div className={styles.header({ className })} data-slot="popover-header" {...props} />;
}

function PopoverRoot({ ...props }: PopoverProps) {
  return <PopoverPrimitive.Root {...props} />;
}

function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverPrimitive.Title
      className={cn(styles.title(), className)}
      data-slot="popover-title"
      render={<Text as="h2" variant="h4" />}
      {...props}
    />
  );
}

function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

/** Content that opens next to its trigger and leaves the page usable. */
const Popover = Object.assign(PopoverRoot, {
  Close: PopoverClose,
  Content: PopoverContent,
  Description: PopoverDescription,
  Header: PopoverHeader,
  Title: PopoverTitle,
  Trigger: PopoverTrigger,
});

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};
export type {
  PopoverCloseProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverHeaderProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
};
