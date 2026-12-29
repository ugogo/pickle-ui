import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const textStyles = tv({
  variants: {
    tone: {
      destructive: 'text-destructive-subtle-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
    },
    // `typography.css` defines the sizes and their line heights; this picks one per variant.
    variant: {
      body: 'text-body',
      code: 'text-code bg-muted font-mono',
      h1: 'font-heading text-h1 font-semibold tracking-tight',
      h2: 'font-heading text-h2 font-semibold tracking-tight',
      h3: 'text-h3 font-semibold tracking-tight',
      h4: 'text-h4 font-semibold tracking-tight',
      lead: 'text-lead',
      small: 'text-small',
    },
    weight: {
      bold: 'font-semibold',
      normal: 'font-normal',
    },
  },
});
