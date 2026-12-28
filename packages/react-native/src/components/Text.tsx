import { textStyles } from '@pickle-ui/core/styles/text';
import { createContext, use } from 'react';
import { Text as NativeText, Platform } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';

const textVariants = tv({
  compoundVariants: [
    {
      className: 'self-start overflow-hidden rounded px-2 py-1',
      nested: false,
      variant: 'code',
    },
  ],
  extend: textStyles,
  variants: {
    // A nested Text inherits its parent's color, font and size, so it only
    // sets what its props ask for. Padding and radius don't apply inline.
    nested: {
      false: 'text-foreground font-sans',
    },
  },
});

const HEADINGS = new Set(['h1', 'h2', 'h3', 'h4']);

const TextNestingContext = createContext(false);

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
  const isNested = use(TextNestingContext);
  // Only a top-level Text defaults to `body`; a nested one keeps its parent's.
  const resolvedVariant = variant === undefined && !isNested ? 'body' : variant;

  const Component = resolvedVariant === 'code' ? CodeText : NativeText;

  const text = (
    <Component
      accessibilityRole={
        !isNested && resolvedVariant && HEADINGS.has(resolvedVariant) ? 'header' : undefined
      }
      className={cn(
        textVariants({ nested: isNested, tone, variant: resolvedVariant, weight }),
        className,
      )}
      numberOfLines={truncate && !isNested ? 1 : undefined}
      style={style}
      {...props}
    />
  );

  return isNested ? text : <TextNestingContext value>{text}</TextNestingContext>;
}

function CodeText({ style, ...props }: React.ComponentProps<typeof NativeText>) {
  const { fontFamily } = useResolveClassNames('font-mono');

  return <NativeText style={[{ fontFamily: monoFamily(fontFamily) }, style]} {...props} />;
}

/** `--font-mono` when it names one family: native reads a stack as a single, unknown name. */
function monoFamily(declared: string | undefined) {
  // The browser reads stacks, and Uniwind returns the inherited family there when none is declared.
  if (Platform.OS === 'web') return 'var(--font-mono, monospace)';
  if (declared && !declared.includes(',')) return declared;

  return Platform.OS === 'ios' ? 'Menlo' : 'monospace';
}
