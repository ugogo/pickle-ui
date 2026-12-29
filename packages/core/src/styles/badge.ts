import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const badgeStyles = tv({
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    base: [
      'max-w-full shrink-0 flex-row items-center justify-center gap-1 rounded-sm',
      'border border-transparent',
    ],
    icon: 'opacity-80',
    label: 'font-medium tabular-nums',
  },
  variants: {
    size: {
      lg: { base: 'h-7 min-w-7 px-2', icon: 'size-3.5', label: 'text-sm' },
      md: { base: 'h-6 min-w-6 px-1.5', icon: 'size-3', label: 'text-xs' },
      sm: { base: 'h-5 min-w-5 px-1.5', icon: 'size-3', label: 'text-caption' },
    },
    variant: {
      default: { base: 'bg-primary', label: 'text-primary-foreground' },
      destructive: { base: 'bg-destructive', label: 'text-destructive-foreground' },
      error: { base: 'bg-destructive-subtle', label: 'text-destructive-subtle-foreground' },
      info: { base: 'bg-info-subtle', label: 'text-info-subtle-foreground' },
      outline: { base: 'border-input bg-background dark:bg-input/32', label: 'text-foreground' },
      secondary: { base: 'bg-secondary', label: 'text-secondary-foreground' },
      success: { base: 'bg-success-subtle', label: 'text-success-subtle-foreground' },
      warning: { base: 'bg-warning-subtle', label: 'text-warning-subtle-foreground' },
    },
  },
});
