import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import * as React from 'react';

import { cn } from '../lib/utils';
import { popupSurfaceClassName } from './_internal/popup-styles';
import { Text } from './Text';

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
        className="z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <PopoverPrimitive.Popup
          className={cn(
            popupSurfaceClassName,
            'flex w-72 flex-col gap-4 p-4 text-sm outline-none',
            className,
          )}
          data-slot="popover-content"
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <p
      className={cn('text-muted-foreground', className)}
      data-slot="popover-description"
      {...props}
    />
  );
}

function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      className={cn('flex flex-col gap-1 text-sm', className)}
      data-slot="popover-header"
      {...props}
    />
  );
}

function PopoverRoot({ ...props }: PopoverProps) {
  return <PopoverPrimitive.Root {...props} />;
}

function PopoverTitle({ children, className, ...props }: PopoverTitleProps) {
  return (
    <Text
      as="h2"
      className={cn('font-heading text-base', className)}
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
