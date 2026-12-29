import { tv } from '../tv';

/** The parts of `Form`. Both packages extend it: ADR 0002. */
export const formStyles = tv({
  slots: {
    description: 'text-muted-foreground text-sm',
    error: 'text-destructive-subtle-foreground text-sm',
    field: 'flex flex-col gap-2',
    label: 'text-sm font-medium',
  },
});
