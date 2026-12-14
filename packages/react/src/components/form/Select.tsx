'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { IconCheck, IconChevronDown, IconChevronUp, IconSelector } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';
import { popup } from '../styles/popup';

const select = tv({
  slots: {
    // The list scrolls, not the popup, as in coss: Base UI shows the scroll arrows from the list.
    content: [popup.surface, 'relative min-w-36 overflow-hidden'],
    group: 'scroll-my-1',
    item: [
      popup.item,
      'pe-8',
      'focus:bg-accent focus:text-accent-foreground',
      '*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2',
    ],
    list: 'max-h-(--available-height) scroll-py-6 overflow-y-auto p-1',
    positioner: 'z-50',
    scrollDownButton: [
      'inset-x-0 bottom-0 z-10',
      'bg-popover flex cursor-default items-center justify-center py-1',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    scrollUpButton: [
      'inset-x-0 top-0 z-10',
      'bg-popover flex cursor-default items-center justify-center py-1',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    trigger: [
      field.frame,
      'relative flex h-8 w-full min-w-0 items-center justify-between gap-1.5 px-2.5',
      'whitespace-nowrap',
      'pointer-coarse:after:absolute pointer-coarse:after:size-full',
      'pointer-coarse:after:min-h-11',
      'data-placeholder:text-muted-foreground',
      'data-popup-open:border-ring/50',
      'data-disabled:cursor-not-allowed',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    triggerIcon: 'text-muted-foreground',
    triggerIconSvg: 'pointer-events-none size-4',
    value: 'min-w-0 flex-1 truncate text-start',
  },
  variants: {
    position: {
      'item-aligned': {},
      popper: {
        content: [
          'min-w-(--anchor-width)',
          'data-[side=bottom]:translate-y-1',
          'data-[side=left]:-translate-x-1',
          'data-[side=right]:translate-x-1',
          'data-[side=top]:-translate-y-1',
        ],
      },
    },
  },
});

const styles = select();

type SelectContentProps = Pick<
  React.ComponentProps<typeof SelectPrimitive.Positioner>,
  'align' | 'alignOffset' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof SelectPrimitive.Popup> & {
    /** Props for Base UI's `Select.Portal`, such as `container`. */
    portalProps?: SelectPrimitive.Portal.Props;
    position?: 'item-aligned' | 'popper';
  };
type SelectGroupLabelProps = React.ComponentProps<typeof SelectPrimitive.GroupLabel>;
type SelectGroupProps = React.ComponentProps<typeof SelectPrimitive.Group>;
type SelectItemData = {
  label: React.ReactNode;
  value: unknown;
};
type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item>;
type SelectLabelProps = React.ComponentProps<typeof SelectPrimitive.Label>;
type SelectProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
> = SelectPrimitive.Root.Props<Value, Multiple>;
type SelectSeparatorProps = React.ComponentProps<typeof SelectPrimitive.Separator>;
type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger>;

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
  alignOffset = 0,
  children,
  className,
  portalProps,
  position = 'popper',
  side = 'bottom',
  sideOffset = 4,
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal {...portalProps}>
      <SelectPrimitive.Positioner
        align={align}
        alignItemWithTrigger={position === 'item-aligned'}
        alignOffset={alignOffset}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <SelectPrimitive.Popup
          className={cn(styles.content({ position }), className)}
          data-align-trigger={position === 'item-aligned'}
          data-slot="select-content"
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className={styles.list()} data-slot="select-list">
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
      className={cn(styles.group(), className)}
      data-slot="select-group"
      {...props}
    />
  );
}

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectPrimitive.GroupLabel
      className={cn(popup.groupLabel, className)}
      data-slot="select-group-label"
      {...props}
    />
  );
}

function SelectItem({ children, className, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(styles.item(), className)}
      data-slot="select-item"
      label={typeof children === 'string' ? children : undefined}
      {...props}
    >
      <span className={popup.indicator} data-slot="select-item-indicator">
        <SelectPrimitive.ItemIndicator>
          <IconCheck />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.Label
      className={cn(field.label, className)}
      data-slot="select-label"
      {...props}
    />
  );
}

/**
 * The trigger shows an item's label from `items`, which defaults to the `Select.Item`s found
 * among the children. Pass `items` when the items sit in a component of your own, or when the
 * list is long.
 */
function SelectRoot<Value, Multiple extends boolean | undefined = false>({
  children,
  items,
  ...props
}: SelectProps<Value, Multiple>) {
  return (
    <SelectPrimitive.Root<Value, Multiple>
      items={items ?? (deriveSelectItems(children) as SelectProps<Value, Multiple>['items'])}
      {...props}
    >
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
      className={cn(styles.scrollDownButton(), className)}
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
      className={cn(styles.scrollUpButton(), className)}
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
      className={cn(popup.separator, className)}
      data-slot="select-separator"
      {...props}
    />
  );
}

function SelectTrigger({ children, className, ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(styles.trigger(), className)}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className={styles.triggerIcon()} data-slot="select-trigger-icon">
        <IconSelector className={styles.triggerIconSvg()} />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      className={cn(styles.value(), className)}
      data-slot="select-value"
      {...props}
    />
  );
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
