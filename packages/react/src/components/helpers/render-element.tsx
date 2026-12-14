'use client';

import { useRender } from '@base-ui/react/use-render';

type RenderElementProps<Tag extends keyof React.JSX.IntrinsicElements> =
  useRender.ComponentProps<Tag> & { defaultTagName: Tag };

/**
 * `useRender` as a component: the parts that render through it stay server-safe, so a Server
 * Component can reach a compound's other parts and call the module's `tv`.
 */
function RenderElement<Tag extends keyof React.JSX.IntrinsicElements>({
  defaultTagName,
  ref,
  render,
  ...props
}: RenderElementProps<Tag>) {
  return useRender<Record<string, unknown>, Element>({ defaultTagName, props, ref, render });
}

export { RenderElement };
