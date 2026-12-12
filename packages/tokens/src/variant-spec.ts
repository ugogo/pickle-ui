/**
 * The variant spec: the variant, size and tone names of the components both
 * platforms ship, with their defaults. Each platform types its class strings
 * against it (`VariantStyles`), so a name added here fails to compile until
 * the web and React Native both style it.
 */

/** The type scale: the `--text-*` sizes of `typography.css`, behind `Text`'s variants. */
export const typeScale = ['body', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'] as const;

export const variantSpec = {
  badge: {
    defaults: { size: 'md', variant: 'default' },
    size: ['lg', 'md', 'sm'],
    variant: [
      'default',
      'destructive',
      'error',
      'expired',
      'failed',
      'info',
      'inProgress',
      'inReview',
      'outline',
      'pending',
      'secondary',
      'submitted',
      'success',
      'warning',
    ],
  },
  button: {
    defaults: { size: 'md', variant: 'default' },
    size: ['icon', 'icon-lg', 'icon-sm', 'icon-xl', 'icon-xs', 'lg', 'md', 'sm', 'xl', 'xs'],
    variant: [
      'default',
      'destructive',
      'ghost',
      'ghost-destructive',
      'link',
      'outline',
      'outline-destructive',
      'secondary',
      'secondary-destructive',
    ],
  },
  text: {
    defaults: { variant: 'body' },
    tone: ['destructive', 'muted', 'primary'],
    variant: typeScale,
    weight: ['bold', 'normal'],
  },
} as const;

export type TypeScaleName = (typeof typeScale)[number];

/** The names `Prop` takes on `Component`, as a union: `VariantName<'button', 'size'>`. */
export type VariantName<
  Component extends keyof VariantSpec,
  Prop extends VariantProp<Component>,
> = VariantSpec[Component][Prop] extends readonly (infer Name extends string)[] ? Name : never;

/** A component's props that take a name from the spec. */
export type VariantProp<Component extends keyof VariantSpec> = Exclude<
  keyof VariantSpec[Component],
  'defaults'
>;

/**
 * A style for every name `Prop` takes on `Component`, no more and no fewer.
 * A platform writes `{ … } satisfies VariantStyles<'button', 'size'>`.
 */
export type VariantStyles<
  Component extends keyof VariantSpec,
  Prop extends VariantProp<Component>,
  Style = unknown,
> = Record<VariantName<Component, Prop>, Style>;

type VariantSpec = typeof variantSpec;
