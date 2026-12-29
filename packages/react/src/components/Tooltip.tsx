import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { popup } from './styles/popup';

const tooltip = tv({
  slots: {
    arrow: [
      'bg-foreground size-2 rotate-45 rounded-[1px]',
      'data-[side=bottom]:-top-1',
      'data-[side=inline-end]:-inset-s-1',
      'data-[side=inline-start]:-inset-e-1',
      'data-[side=left]:-right-1',
      'data-[side=right]:-left-1',
      'data-[side=top]:-bottom-1',
    ],
    content: [
      popup.motion(),
      'bg-foreground text-background relative w-fit max-w-xs',
      'rounded-md px-2 py-1 text-xs text-balance wrap-anywhere',
    ],
    positioner: 'z-50 max-w-(--available-width)',
  },
});

const styles = tooltip();

type TooltipContentProps = Pick<
  React.ComponentProps<typeof TooltipPrimitive.Positioner>,
  'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof TooltipPrimitive.Popup> & {
    /** Props for Base UI's `Tooltip.Portal`, such as `container` or `keepMounted`. */
    portalProps?: TooltipPrimitive.Portal.Props;
  };
type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root>;
type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;
type TooltipTriggerProps = React.ComponentProps<typeof TooltipPrimitive.Trigger>;

function TooltipContent({
  align = 'center',
  alignOffset = 0,
  anchor,
  children,
  className,
  portalProps,
  side = 'top',
  sideOffset = 6,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal {...portalProps}>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <TooltipPrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="tooltip-content"
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className={styles.arrow()} data-slot="tooltip-arrow" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

function TooltipProvider({ ...props }: TooltipProviderProps) {
  return <TooltipPrimitive.Provider {...props} />;
}

function TooltipRoot({ ...props }: TooltipProps) {
  return <TooltipPrimitive.Root {...props} />;
}

function TooltipTrigger({ ...props }: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/** A short hint on hover and focus. Touch screens don't show it, so nothing can depend on it. */
const Tooltip = Object.assign(TooltipRoot, {
  Content: TooltipContent,
  Provider: TooltipProvider,
  Trigger: TooltipTrigger,
});

export { Tooltip };
export type { TooltipContentProps, TooltipProps, TooltipProviderProps, TooltipTriggerProps };
