import {
  ArgTypes,
  Controls,
  Description,
  DocsContext,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { useContext } from 'react';

/**
 * The docs page of every component: its comment, its examples, its props.
 * A component without parts writes `Default` with `args`, so its props come as
 * controls right under that example. The props of a compound come last, a tab
 * per part, as controls can't describe its parts.
 */
export function DocsPage() {
  const [primary] = useContext(DocsContext).componentStories();
  const hasControls = Object.keys(primary.initialArgs).length > 0;
  // Recipes compose several components, so they have no props of their own.
  const hasProps = Boolean(primary.component);

  return (
    <>
      <Title />
      <Description />
      {hasControls ? (
        <>
          <Primary />
          <Controls />
        </>
      ) : null}
      <Stories includePrimary={!hasControls} title="Examples" />
      {hasControls || !hasProps ? null : <ArgTypes />}
    </>
  );
}
