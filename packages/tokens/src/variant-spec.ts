/**
 * The variant spec: the variant, size and tone names of the components both
 * platforms ship, with their defaults. Each platform types its class strings
 * against it (`VariantStyles`), so a name added here fails to compile until
 * the web and React Native both style it.
 */

/** The type scale: the `--text-*` sizes of `typography.css`, behind `Text`'s variants. */
export const typeScale = ['body', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'] as const;

/** The names each variant prop takes. */
export type VariantSpec = {
  badge: {
    size: 'lg' | 'md' | 'sm';
    variant:
      | 'default'
      | 'destructive'
      | 'error'
      | 'expired'
      | 'failed'
      | 'info'
      | 'inProgress'
      | 'inReview'
      | 'outline'
      | 'pending'
      | 'secondary'
      | 'submitted'
      | 'success'
      | 'warning';
  };
  button: {
    size: 'icon' | 'icon-lg' | 'icon-sm' | 'icon-xl' | 'icon-xs' | 'lg' | 'md' | 'sm' | 'xl' | 'xs';
    variant:
      | 'default'
      | 'destructive'
      | 'ghost'
      | 'ghost-destructive'
      | 'link'
      | 'outline'
      | 'outline-destructive'
      | 'secondary'
      | 'secondary-destructive';
  };
  text: {
    tone: 'destructive' | 'muted' | 'primary';
    variant: (typeof typeScale)[number];
    weight: 'bold' | 'normal';
  };
};

export const variantDefaults = {
  badge: { size: 'md', variant: 'default' },
  button: { size: 'md', variant: 'default' },
  text: { variant: 'body' },
} as const satisfies { [Component in keyof VariantSpec]: Partial<VariantSpec[Component]> };

/**
 * A style for every name `Prop` takes on `Component`, no more and no fewer.
 * A platform writes `{ … } satisfies VariantStyles<'button', 'size'>`.
 */
export type VariantStyles<
  Component extends keyof VariantSpec,
  Prop extends keyof VariantSpec[Component],
> = Record<string & VariantSpec[Component][Prop], unknown>;
