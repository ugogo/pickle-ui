import { createContext, use } from 'react';
import { Text as NativeText, Platform, StyleSheet } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';
import { useResolveClassNames } from 'uniwind';

import { tv } from '../lib/tv';

const textVariants = tv({
  compoundVariants: [
    {
      className: 'self-start overflow-hidden rounded px-2 py-1',
      nested: false,
      variant: 'code',
    },
  ],
  variants: {
    // A nested Text inherits its parent's color, font and size, so it only
    // sets what its props ask for. Padding and radius don't apply inline.
    nested: {
      false: 'text-foreground font-sans',
    },
    tone: {
      destructive: 'text-destructive',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
    },
    variant: {
      body: 'text-body',
      code: 'font-mono text-code bg-muted',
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

const HEADINGS = new Set(['h1', 'h2', 'h3', 'h4']);

const TextNestingContext = createContext(false);

const styles = StyleSheet.create({
  // Until the app declares `--font-mono`.
  code: { fontFamily: Platform.select({ default: 'monospace', ios: 'Menlo' }) },
});

export type TextProps = Omit<VariantProps<typeof textVariants>, 'nested'> &
  React.ComponentProps<typeof NativeText> & {
    /** Cuts the text to one line with an ellipsis. Ignored on a nested Text. */
    truncate?: boolean;
  };

/**
 * Every text of an app: headings, body, small print and inline code. A Text in a `View` inside
 * another Text inherits nothing on iOS and Android: give it a `variant` and
 * `className="text-foreground font-sans"`.
 */
export function Text({ className, style, tone, truncate, variant, weight, ...props }: TextProps) {
  const nested = use(TextNestingContext);
  // Only a top-level Text defaults to `body`; a nested one keeps its parent's.
  const resolvedVariant = variant === undefined && !nested ? 'body' : variant;

  const Component = resolvedVariant === 'code' ? CodeText : NativeText;

  const text = (
    <Component
      accessibilityRole={
        !nested && resolvedVariant && HEADINGS.has(resolvedVariant) ? 'header' : undefined
      }
      className={textVariants({ className, nested, tone, variant: resolvedVariant, weight })}
      numberOfLines={truncate && !nested ? 1 : undefined}
      style={style}
      {...props}
    />
  );

  return nested ? text : <TextNestingContext value>{text}</TextNestingContext>;
}

/** A `style` wins over a class, so the platform's font only applies when no class sets one. */
function CodeText({ className = '', style, ...props }: React.ComponentProps<typeof NativeText>) {
  const { fontFamily } = useResolveClassNames(className);

  return (
    <NativeText className={className} style={[!fontFamily && styles.code, style]} {...props} />
  );
}
