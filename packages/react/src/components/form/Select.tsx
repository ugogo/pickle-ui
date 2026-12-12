'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { IconCheck, IconChevronDown, IconChevronUp, IconSelector } from '@tabler/icons-react';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';
import { popupGroupLabelClassName, popupSeparatorClassName } from '../_internal/popup-styles';

type SelectContentProps = Pick<
  React.ComponentProps<typeof SelectPrimitive.Positioner>,
  'align' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof SelectPrimitive.Popup> & {
    position?: 'item-aligned' | 'popper';
  };
type SelectGroupLabelProps = React.ComponentProps<typeof SelectPrimitive.GroupLabel>;
type SelectGroupProps = React.ComponentProps<typeof SelectPrimitive.Group>;
type SelectItemData = {
  label: React.ReactNode;
  value: unknown;
};
type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item> & {
  classNames?: SlotClassNames<'indicator'>;
};
type SelectLabelProps = React.ComponentProps<typeof SelectPrimitive.Label>;
type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>;
type SelectSeparatorProps = React.ComponentProps<typeof SelectPrimitive.Separator>;
type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  classNames?: SlotClassNames<'icon'>;
};

type SelectValueProps = React.ComponentProps<typeof SelectPrimitive.Value>;

// Base UI needs root item metadata to display labels before the popup mounts.
function deriveSelectItems(children: React.ReactNode): SelectItemData[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child)) {
      return [];
    }

    if (child.type === SelectItem) {
      const { children: label, value } = child.props as SelectItemProps;

      return label == null ? [] : [{ label, value }];
    }

    return deriveSelectItems(child.props.children);
  });
}

function SelectContent({
  align = 'center',
  children,
  className,
  position = 'popper',
  side = 'bottom',
  sideOffset = 4,
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        align={align}
        alignItemWithTrigger={position === 'item-aligned'}
        side={side}
        sideOffset={sideOffset}
      >
        <SelectPrimitive.Popup
          className={cn(
            'border-border bg-popover text-popover-foreground relative z-50',
            'max-h-(--available-height) min-w-36 origin-(--transform-origin)',
            'overflow-x-hidden overflow-y-auto rounded-lg border shadow-lg duration-100',
            'data-[side=bottom]:slide-in-from-top-2',
            'data-[side=left]:slide-in-from-right-2',
            'data-[side=right]:slide-in-from-left-2',
            'data-[side=top]:slide-in-from-bottom-2',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
            'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
            position === 'popper' && [
              'min-w-(--anchor-width)',
              'data-[side=bottom]:translate-y-1',
              'data-[side=left]:-translate-x-1',
              'data-[side=right]:translate-x-1',
              'data-[side=top]:-translate-y-1',
            ],
            className,
          )}
          data-align-trigger={position === 'item-aligned'}
          data-slot="select-content"
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="p-1" data-slot="select-list">
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <SelectPrimitive.Group
      className={cn('scroll-my-1', className)}
      data-slot="select-group"
      {...props}
    />
  );
}

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectPrimitive.GroupLabel
      className={cn(popupGroupLabelClassName, className)}
      data-slot="select-group-label"
      {...props}
    />
  );
}

function SelectItem({ children, className, classNames, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8',
        'pl-2 text-sm font-medium outline-none select-none',
        'focus:bg-accent focus:text-accent-foreground',
        'data-highlighted:bg-accent data-highlighted:text-accent-foreground',
        'data-disabled:pointer-events-none data-disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
        "[&_svg:not([class*='size-'])]:size-4",
        '*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2',
        className,
      )}
      data-slot="select-item"
      label={typeof children === 'string' ? children : undefined}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none absolute right-2 flex size-4 items-center justify-center',
          classNames?.indicator,
        )}
        data-slot="select-item-indicator"
      >
        <SelectPrimitive.ItemIndicator>
          <IconCheck className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.Label
      className={cn(
        'text-sm font-medium data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      data-slot="select-label"
      {...props}
    />
  );
}

function SelectRoot({ children, items, ...props }: SelectProps) {
  const derivedItems = React.useMemo(() => deriveSelectItems(children), [children]);

  return (
    <SelectPrimitive.Root items={items ?? derivedItems} {...props}>
      {children}
    </SelectPrimitive.Root>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      className={cn(
        'bg-popover z-10 flex cursor-default items-center justify-center py-1',
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="select-scroll-down-button"
      {...props}
    >
      <IconChevronDown />
    </SelectPrimitive.ScrollDownArrow>
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      className={cn(
        'bg-popover z-10 flex cursor-default items-center justify-center py-1',
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="select-scroll-up-button"
      {...props}
    >
      <IconChevronUp />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      className={cn(popupSeparatorClassName, className)}
      data-slot="select-separator"
      {...props}
    />
  );
}

function SelectTrigger({ children, className, classNames, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'border-input bg-background focus-ring flex h-8 w-fit items-center',
        'justify-between gap-1.5 rounded-lg border px-2.5 text-sm whitespace-nowrap',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
        'data-placeholder:text-muted-foreground',
        'hover:enabled:border-ring/50',
        'data-popup-open:border-ring/50',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        '*:data-[slot=select-value]:overflow-hidden *:data-[slot=select-value]:flex',
        '*:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0',
        "[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        className={cn('text-muted-foreground', classNames?.icon)}
        data-slot="select-trigger-icon"
      >
        <IconSelector className="pointer-events-none size-4" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectValue({ ...props }: SelectValueProps) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

const Select = Object.assign(SelectRoot, {
  Content: SelectContent,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Item: SelectItem,
  Label: SelectLabel,
  Separator: SelectSeparator,
  Trigger: SelectTrigger,
  Value: SelectValue,
});

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
export type {
  SelectContentProps,
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
};
