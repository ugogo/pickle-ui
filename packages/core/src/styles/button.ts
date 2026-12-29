import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins `base` and `label` on one element; React Native
 * puts `label` on the text, since a view passes no text style down.
 */
export const buttonStyles = tv({
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    base: [
      'shrink-0 flex-row items-center justify-center gap-2 rounded-lg border',
      'disabled:opacity-disabled',
    ],
    icon: 'size-4 opacity-80',
    // 4px less than the size's padding, on the side holding an icon.
    iconEnd: '',
    iconStart: '',
    label: 'text-sm font-medium',
  },
  variants: {
    size: {
      icon: { base: 'size-8' },
      'icon-lg': { base: 'size-9' },
      'icon-sm': { base: 'size-7' },
      'icon-xl': { base: 'size-10', icon: 'size-4.5' },
      'icon-xs': { base: 'size-6 rounded-md', icon: 'size-3.5' },
      lg: { base: 'h-9 px-3.5', iconEnd: 'pe-2.5', iconStart: 'ps-2.5' },
      md: { base: 'h-8 px-3', iconEnd: 'pe-2', iconStart: 'ps-2' },
      sm: { base: 'h-7 gap-1.5 px-2.5', iconEnd: 'pe-1.5', iconStart: 'ps-1.5' },
      xl: {
        base: 'h-10 px-4',
        icon: 'size-4.5',
        iconEnd: 'pe-3',
        iconStart: 'ps-3',
        label: 'text-base',
      },
      xs: {
        base: 'h-6 gap-1 rounded-md px-2',
        icon: 'size-3.5',
        iconEnd: 'pe-1',
        iconStart: 'ps-1',
        label: 'text-xs',
      },
    },
    variant: {
      default: {
        base: [
          'border-primary bg-primary shadow-primary/24 shadow-xs',
          'active:bg-primary/90',
          'disabled:shadow-none',
        ],
        label: 'text-primary-foreground',
      },
      destructive: {
        base: [
          'border-destructive bg-destructive shadow-destructive/24 shadow-xs',
          // Darker, not thinner: a lighter red takes white text under 4.5:1.
          'active:bg-[color-mix(in_srgb,var(--color-destructive)_90%,black)]',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-foreground',
      },
      ghost: { base: 'active:bg-accent border-transparent', label: 'text-foreground' },
      'ghost-destructive': {
        base: 'active:bg-accent border-transparent',
        label: 'text-destructive-subtle-foreground',
      },
      link: { base: 'border-transparent', label: 'text-foreground' },
      outline: {
        base: [
          'border-input bg-popover shadow-xs',
          // Mixed with the fill: a tint alone would show the surface under the button. The weight
          // sits on the first color, the only place Uniwind reads it.
          'active:bg-[color-mix(in_srgb,var(--color-popover)_98%,var(--color-foreground))]',
          'dark:bg-input/32 dark:active:bg-input/64',
          'disabled:shadow-none',
        ],
        label: 'text-foreground',
      },
      'outline-destructive': {
        base: [
          'border-input bg-popover shadow-xs',
          'active:border-destructive/32',
          'active:bg-[color-mix(in_srgb,var(--color-popover)_96%,var(--color-destructive))]',
          'dark:bg-input/32 dark:active:bg-destructive/8',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-subtle-foreground',
      },
      secondary: {
        // Not `secondary/80`: `secondary` is a tint, so a lower alpha would fade it on press.
        base: 'bg-secondary active:bg-input border-transparent',
        label: 'text-secondary-foreground',
      },
      'secondary-destructive': {
        base: [
          'bg-destructive-subtle border-transparent',
          'active:bg-destructive/16 dark:active:bg-destructive/28',
        ],
        label: 'text-destructive-subtle-foreground',
      },
    },
  },
});

/**
 * Which ends of a button hold an icon next to a label, from `Children.toArray(children)`. An icon
 * is an element without children (`<Button.Icon icon={IconPlus} />`); text, or an element wrapping
 * it (`<Text>Add</Text>`), is a label.
 */
export function getIconSides(items: unknown[]) {
  const hasLabel = (rest: unknown[]) => rest.some((item) => !isIcon(item));

  return {
    end: isIcon(items[items.length - 1]) && hasLabel(items.slice(0, -1)),
    start: isIcon(items[0]) && hasLabel(items.slice(1)),
  };
}

function isIcon(item: unknown) {
  if (typeof item !== 'object' || item === null) return false;

  return (item as { props?: { children?: unknown } }).props?.children == null;
}
