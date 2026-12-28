import { textStyles } from '@pickle-ui/core/styles/text';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';

const textVariants = tv({
  // Breaks a word only when it is longer than the line: a long name, an email.
  base: 'wrap-anywhere',
  // After the variants, so they replace their `text-pretty` or `text-balance`.
  compoundVariants: [
    // Not `truncate`: its `nowrap` asks for the text's full width, which widens a grid or a
    // shrink-to-fit parent.
    { class: 'line-clamp-1 text-wrap break-all', inline: false, truncate: true },
    // An inline box has no width to cut its text at, and a clamp would make it a block. `clip`
    // keeps its baseline, unlike `hidden`.
    {
      // `whitespace-nowrap` too: Safari reads `text-wrap` from 17.4 only.
      class: [
        'inline-block max-w-full min-w-0',
        'overflow-clip text-nowrap text-ellipsis whitespace-nowrap',
      ],
      inline: true,
      truncate: true,
    },
  ],
  defaultVariants: { inline: false, variant: 'body' },
  extend: textStyles,
  variants: {
    inline: {
      true: '',
    },
    truncate: {
      true: '',
    },
    variant: {
      body: 'text-pretty',
      code: 'rounded px-2 py-1 font-mono',
      h1: 'text-balance',
      h2: 'text-balance',
      h3: 'text-balance',
      h4: 'text-balance',
      lead: 'text-pretty',
      small: 'text-pretty',
    },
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

export type TextProps = Omit<VariantProps<typeof textVariants>, 'inline'> &
  React.ComponentProps<'p'> & {
    as?: React.ElementType;
  };

/** Every text of an app: headings, body, small print and inline code. */
function Text({ as, className, tone, truncate, variant = 'body', weight, ...props }: TextProps) {
  const Component = as ?? variantElement[variant];
  const isInline = Component === 'code' || Component === 'span';

  return (
    <Component
      className={cn(textVariants({ inline: isInline, tone, truncate, variant, weight }), className)}
      data-slot="text"
      data-tone={tone}
      data-truncate={truncate ? '' : undefined}
      data-variant={variant}
      data-weight={weight}
      {...props}
    />
  );
}

export { Text, textVariants };
