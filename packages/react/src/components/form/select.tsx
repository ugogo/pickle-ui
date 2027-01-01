'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { inputStyles } from '@pickle-ui/core/styles/input';
import { IconCheck, IconChevronDown, IconChevronUp, IconSelector } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';
import { popup } from '../styles/popup';
import { touch } from '../styles/touch';

const select = tv({
  slots: {
    // The list scrolls, not the popup, as in coss: Base UI shows the scroll arrows from the list.
    content: [popup.content(), 'relative max-w-(--available-width) min-w-36 overflow-hidden'],
    item: [popup.itemIcons(), 'pe-8'],
    itemText: [
      'min-w-0 wrap-break-word',
      'has-[>svg]:flex has-[>svg]:items-center has-[>svg]:gap-2',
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
      'relative flex min-w-0 items-center justify-between gap-1.5',
      'whitespace-nowrap',
      touch.target,
      'data-placeholder:text-muted-foreground',
      'not-field-invalid:data-popup-open:border-ring/50',
      'data-disabled:cursor-not-allowed',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
      "[&_svg:not([class*='size-'])]:size-4",
    ],
    triggerIcon: 'text-muted-foreground',
    value: [
      'min-w-0 flex-1 truncate text-start',
      // The label of an item with an icon: inline, since a flex box draws no ellipsis.
      '*:[svg]:me-1.5 *:[svg]:inline',
    ],
  },
  variants: {
    position: {
      'item-aligned': {},
      popper: {
        content: 'min-w-(--anchor-width)',
      },
    },
  },
});

const styles = select();
/** The height, padding and width of an `Input` of the same size. */
const inputSize = inputStyles();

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
type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  /** Its height and padding, those of an `Input` of the same size. */
  size?: 'lg' | 'md' | 'sm';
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
          data-position={position}
          data-slot="select-content"
          {...props}
        >
          <SelectPrimitive.ScrollUpArrow
            className={styles.scrollUpButton()}
            data-slot="select-scroll-up-button"
          >
            <IconChevronUp />
          </SelectPrimitive.ScrollUpArrow>
          <SelectPrimitive.List className={styles.list()} data-slot="select-list">
            {children}
          </SelectPrimitive.List>
          <SelectPrimitive.ScrollDownArrow
            className={styles.scrollDownButton()}
            data-slot="select-scroll-down-button"
          >
            <IconChevronDown />
          </SelectPrimitive.ScrollDownArrow>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectGroup(props: SelectGroupProps) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectPrimitive.GroupLabel
      className={cn(popup.groupLabel(), className)}
      data-slot="select-group-label"
      {...props}
    />
  );
}

function SelectItem({ children, className, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(
        ({ disabled }: SelectPrimitive.Item.State) => cn(popup.item({ disabled }), styles.item()),
        className,
      )}
      data-slot="select-item"
      {...props}
    >
      <span className={popup.indicator()} data-slot="select-item-indicator">
        <SelectPrimitive.ItemIndicator>
          <IconCheck />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText className={styles.itemText()}>{children}</SelectPrimitive.ItemText>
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

function SelectRoot<Value, Multiple extends boolean | undefined = false>({
  children,
  items,
  ...props
}: SelectProps<Value, Multiple>) {
  return (
    <SelectPrimitive.Root items={items ?? deriveSelectItems(children)} {...props}>
      {children}
    </SelectPrimitive.Root>
  );
}

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      className={cn(popup.separator(), className)}
      data-slot="select-separator"
      {...props}
    />
  );
}

function SelectTrigger({ children, className, size = 'md', ...props }: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn(styles.trigger(), inputSize.base({ size }), className)}
      data-size={size}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className={styles.triggerIcon()} data-slot="select-trigger-icon">
        <IconSelector />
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

/** Picks one value from a list that opens from a button. */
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

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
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
