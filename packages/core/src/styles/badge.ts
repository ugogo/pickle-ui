import { tv } from '../tv';

/** The look of `Badge` on both platforms. Each package adds what only it can draw with `extend`. */
export const badge = tv({
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    base: ['flex-row items-center justify-center gap-1 rounded-sm border', 'border-transparent'],
    icon: 'size-3 opacity-80',
    label: 'font-medium',
  },
  variants: {
    size: {
      lg: { base: 'h-7 min-w-7 px-2', label: 'text-sm' },
      md: { base: 'h-6 min-w-6 px-1.5', label: 'text-xs' },
      sm: { base: 'h-5 min-w-5 px-1.5', label: 'text-caption' },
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
