import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { IconCheck, IconChevronRight, IconCircleFilled } from '@tabler/icons-react';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { popup } from './styles/popup';
import { Text, type TextProps } from './Text';

type MenuCheckboxItemProps = React.ComponentProps<typeof MenuPrimitive.CheckboxItem>;
type MenuContentProps = Pick<
  React.ComponentProps<typeof MenuPrimitive.Positioner>,
  'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof MenuPrimitive.Popup> & {
    /** Props for Base UI's `Menu.Portal`, such as `container` or `keepMounted`. */
    portalProps?: MenuPrimitive.Portal.Props;
  };
type MenuGroupLabelProps = React.ComponentProps<typeof MenuPrimitive.GroupLabel>;
type MenuGroupProps = React.ComponentProps<typeof MenuPrimitive.Group>;
type MenuItemProps = React.ComponentProps<typeof MenuPrimitive.Item> & VariantProps<typeof menu>;
type MenuProps = React.ComponentProps<typeof MenuPrimitive.Root>;
type MenuRadioGroupProps = React.ComponentProps<typeof MenuPrimitive.RadioGroup>;
type MenuRadioItemProps = React.ComponentProps<typeof MenuPrimitive.RadioItem>;
type MenuSeparatorProps = React.ComponentProps<typeof MenuPrimitive.Separator>;
type MenuShortcutProps = Omit<TextProps, 'as'>;
type MenuSubContentProps = MenuContentProps;
type MenuSubProps = React.ComponentProps<typeof MenuPrimitive.SubmenuRoot>;
type MenuSubTriggerProps = React.ComponentProps<typeof MenuPrimitive.SubmenuTrigger>;
type MenuTriggerProps = React.ComponentProps<typeof MenuPrimitive.Trigger>;

const menu = tv({
  defaultVariants: { variant: 'default' },
  slots: {
    checkableItem: [popup.item, 'pe-8'],
    content: [
      popup.surface,
      'max-h-(--available-height) min-w-36 overflow-x-hidden overflow-y-auto',
      'p-1 outline-none',
    ],
    item: popup.item,
    positioner: 'z-50 outline-none',
    radioDot: 'size-2',
    shortcut: 'ms-auto text-xs tracking-widest',
    subTrigger: [
      popup.item,
      'data-popup-open:bg-accent data-popup-open:text-accent-foreground',
      "[&_svg:not([class*='text-'])]:text-muted-foreground",
    ],
    subTriggerIcon: 'ms-auto rtl:rotate-180',
  },
  variants: {
    variant: {
      default: { item: "[&_svg:not([class*='text-'])]:text-muted-foreground" },
      destructive: {
        item: [
          'text-destructive',
          'data-highlighted:bg-destructive/10 data-highlighted:text-destructive',
          'dark:data-highlighted:bg-destructive/20',
          '[&_svg]:text-destructive',
        ],
      },
    },
  },
});

const styles = menu();

function MenuCheckboxItem({ children, className, ...props }: MenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      className={cn(styles.checkableItem(), className)}
      data-slot="menu-checkbox-item"
      {...props}
    >
      <span className={popup.indicator} data-slot="menu-checkbox-item-indicator">
        <MenuPrimitive.CheckboxItemIndicator>
          <IconCheck />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function MenuContent({
  align = 'start',
  alignOffset = 0,
  anchor,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: MenuContentProps) {
  return (
    <MenuPrimitive.Portal {...portalProps}>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="menu-content"
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuGroup({ ...props }: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      className={cn(popup.groupLabel, className)}
      data-slot="menu-group-label"
      {...props}
    />
  );
}

function MenuItem({ className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      className={cn(styles.item({ variant }), className)}
      data-slot="menu-item"
      data-variant={variant}
      {...props}
    />
  );
}

function MenuRadioGroup({ ...props }: MenuRadioGroupProps) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

function MenuRadioItem({ children, className, ...props }: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      className={cn(styles.checkableItem(), className)}
      data-slot="menu-radio-item"
      {...props}
    >
      <span className={popup.indicator} data-slot="menu-radio-item-indicator">
        <MenuPrimitive.RadioItemIndicator>
          <IconCircleFilled className={styles.radioDot()} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function MenuRoot({ ...props }: MenuProps) {
  return <MenuPrimitive.Root {...props} />;
}

function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      className={cn(popup.separator, className)}
      data-slot="menu-separator"
      {...props}
    />
  );
}

function MenuShortcut({ className, ...props }: MenuShortcutProps) {
  return (
    <Text
      as="span"
      className={styles.shortcut({ className })}
      data-slot="menu-shortcut"
      tone="muted"
      {...props}
    />
  );
}

function MenuSub({ ...props }: MenuSubProps) {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

function MenuSubContent({
  align = 'start',
  alignOffset = -5,
  anchor,
  className,
  portalProps,
  side = 'inline-end',
  sideOffset = 0,
  ...props
}: MenuSubContentProps) {
  return (
    <MenuPrimitive.Portal {...portalProps}>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="menu-sub-content"
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function MenuSubTrigger({ children, className, ...props }: MenuSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      className={cn(styles.subTrigger(), className)}
      data-slot="menu-sub-trigger"
      {...props}
    >
      {children}
      <IconChevronRight className={styles.subTriggerIcon()} />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function MenuTrigger({ ...props }: MenuTriggerProps) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
}

/** A list of actions that opens from a button. Use `Select` to pick a value. */
const Menu = Object.assign(MenuRoot, {
  CheckboxItem: MenuCheckboxItem,
  Content: MenuContent,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Item: MenuItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
  Sub: MenuSub,
  SubContent: MenuSubContent,
  SubTrigger: MenuSubTrigger,
  Trigger: MenuTrigger,
});

export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
};
export type {
  MenuCheckboxItemProps,
  MenuContentProps,
  MenuGroupLabelProps,
  MenuGroupProps,
  MenuItemProps,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuShortcutProps,
  MenuSubContentProps,
  MenuSubProps,
  MenuSubTriggerProps,
  MenuTriggerProps,
};
