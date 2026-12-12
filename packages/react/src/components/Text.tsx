import { variantDefaults, type VariantStyles } from '@pickle-ui/tokens/variant-spec';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../lib/utils';

const defaults = variantDefaults.text;

const textVariants = cva('', {
  defaultVariants: defaults,
  variants: {
    tone: {
      destructive: 'text-destructive',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
    } satisfies VariantStyles<'text', 'tone'>,
    truncate: {
      false: '',
      true: 'truncate',
    },
    variant: {
      body: 'text-body text-pretty',
      code: 'font-mono text-code bg-muted rounded px-2 py-1',
      h1: 'font-heading text-h1 font-semibold tracking-tight text-balance',
      h2: 'font-heading text-h2 font-semibold tracking-tight text-balance',
      h3: 'text-h3 font-semibold tracking-tight text-balance',
      h4: 'text-h4 font-semibold tracking-tight text-balance',
      lead: 'text-lead text-pretty',
      small: 'text-small text-pretty',
    } satisfies VariantStyles<'text', 'variant'>,
    weight: {
      bold: 'font-semibold',
      normal: 'font-normal',
    } satisfies VariantStyles<'text', 'weight'>,
  },
});

const variantElement: Record<
  NonNullable<VariantProps<typeof textVariants>['variant']>,
  React.ElementType
> = {
  body: 'p',
  code: 'code',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  lead: 'p',
  small: 'span',
};

export type TextProps = React.ComponentProps<'p'> &
  VariantProps<typeof textVariants> & {
    as?: React.ElementType;
  };

function Text({
  as,
  className,
  ref,
  tone,
  truncate,
  variant = defaults.variant,
  weight,
  ...props
}: TextProps) {
  const resolvedVariant = variant ?? 'body';
  const Component = as ?? variantElement[resolvedVariant];
  return (
    <Component
      className={cn(textVariants({ tone, truncate, variant, weight }), className)}
      data-slot="text"
      data-tone={tone}
      data-truncate={truncate ? '' : undefined}
      data-variant={variant}
      data-weight={weight}
      ref={ref}
      {...props}
    />
  );
}

export { Text, textVariants };
