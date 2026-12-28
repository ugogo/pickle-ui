import { tv } from '../tv';

/**
 * Both packages extend it: ADR 0002. The web joins `base` and `label` on one element; React Native
 * puts `label` on the text, since a view passes no text style down.
 */
export const buttonStyles = tv({
  // After the variants, whose label color it replaces. The content keeps its place under the spinner.
  compoundVariants: [{ className: { label: 'text-transparent' }, loading: true }],
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    base: [
      'shrink-0 flex-row items-center justify-center gap-2 rounded-lg border',
      'disabled:opacity-64',
    ],
    icon: 'size-4 opacity-80',
    label: 'text-sm font-medium',
  },
  variants: {
    loading: { true: {} },
    size: {
      icon: { base: 'size-8' },
      'icon-lg': { base: 'size-9' },
      'icon-sm': { base: 'size-7' },
      'icon-xl': { base: 'size-10', icon: 'size-4.5' },
      'icon-xs': { base: 'size-6 rounded-md', icon: 'size-3.5' },
      lg: { base: 'h-9 px-3.5' },
      md: { base: 'h-8 px-3' },
      sm: { base: 'h-7 gap-1.5 px-2.5' },
      xl: {
        base: 'h-10 px-4',
        icon: 'size-4.5',
        label: 'text-base',
      },
      xs: {
        base: 'h-6 gap-1 rounded-md px-2',
        icon: 'size-3.5',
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
          'active:bg-destructive/90',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-foreground',
      },
      ghost: { base: 'active:bg-accent border-transparent', label: 'text-foreground' },
      'ghost-destructive': {
        base: 'active:bg-accent border-transparent',
        label: 'text-destructive-subtle-foreground',
      },
      link: { base: 'active:opacity-64 border-transparent', label: 'text-foreground' },
      outline: {
        base: [
          'border-input bg-popover shadow-xs',
          'active:bg-accent/50',
          'dark:bg-input/32 dark:active:bg-input/64',
          'disabled:shadow-none',
        ],
        label: 'text-foreground',
      },
      'outline-destructive': {
        base: [
          'border-input bg-popover shadow-xs',
          'active:border-destructive/32 active:bg-destructive/4',
          'dark:bg-input/32',
          'disabled:shadow-none',
        ],
        label: 'text-destructive-subtle-foreground',
      },
      secondary: {
        base: 'bg-secondary active:bg-secondary/80 border-transparent',
        label: 'text-secondary-foreground',
      },
      'secondary-destructive': {
        base: 'bg-destructive-subtle active:bg-destructive-subtle/80 border-transparent',
        label: 'text-destructive-subtle-foreground',
      },
    },
  },
});
