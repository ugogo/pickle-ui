import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  it('places the content on the requested side', () => {
    render(
      <Tooltip open>
        <Tooltip.Trigger>Save</Tooltip.Trigger>
        <Tooltip.Content side="bottom">Save changes</Tooltip.Content>
      </Tooltip>,
    );

    expect(screen.getByText('Save changes')).toHaveAttribute('data-side', 'bottom');
  });

  it('renders in the portal container', () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <Tooltip.Provider>
        <Tooltip defaultOpen>
          <Tooltip.Trigger>Save</Tooltip.Trigger>
          <Tooltip.Content portalProps={{ container }}>Save changes</Tooltip.Content>
        </Tooltip>
      </Tooltip.Provider>,
    );

    expect(container).toContainElement(screen.getByText('Save changes'));
    container.remove();
  });
});
