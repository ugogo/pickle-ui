import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Tabs } from './Tabs';

function rect(left: number, right: number) {
  return { bottom: 44, height: 44, left, right, top: 0, width: right - left, x: left, y: 0 };
}

function renderTabs(listProps?: { activateOnFocus?: boolean }) {
  return render(
    <Tabs defaultValue="overview">
      <Tabs.List aria-label="Project" {...listProps}>
        <Tabs.Indicator />
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Overview panel</Tabs.Panel>
      <Tabs.Panel value="activity">Activity panel</Tabs.Panel>
      <Tabs.Panel value="settings">Settings panel</Tabs.Panel>
    </Tabs>,
  );
}

describe('Tabs', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a tab list whose active tab shows its panel', () => {
    renderTabs();

    expect(screen.getByRole('tablist', { name: 'Project' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview panel');

    fireEvent.click(screen.getByRole('tab', { name: 'Activity' }));

    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Activity panel');
  });

  it('renders a data-slot on every part', () => {
    const { container } = renderTabs();

    for (const slot of ['tabs', 'tabs-list', 'tabs-indicator', 'tabs-tab', 'tabs-panel']) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
  });

  it('activates a tab on focus only with activateOnFocus', async () => {
    renderTabs({ activateOnFocus: true });

    const overview = screen.getByRole('tab', { name: 'Overview' });

    overview.focus();
    fireEvent.keyDown(overview, { key: 'ArrowRight' });

    await waitFor(() =>
      expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute(
        'aria-selected',
        'true',
      ),
    );
  });

  it('only moves focus between tabs without activateOnFocus', () => {
    renderTabs();

    const overview = screen.getByRole('tab', { name: 'Overview' });

    overview.focus();
    fireEvent.keyDown(overview, { key: 'ArrowRight' });

    expect(overview).toHaveAttribute('aria-selected', 'true');
  });

  it('scrolls the list sideways to keep the active tab in view', async () => {
    renderTabs();

    const list = screen.getByRole('tablist');
    let scrollLeft = 0;

    Object.defineProperty(list, 'scrollLeft', {
      configurable: true,
      get: () => scrollLeft,
      set: (value: number) => {
        scrollLeft = value;
      },
    });
    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(rect(0, 100) as DOMRect);
    vi.spyOn(
      screen.getByRole('tab', { name: 'Settings' }),
      'getBoundingClientRect',
    ).mockReturnValue(rect(150, 200) as DOMRect);

    fireEvent.click(screen.getByRole('tab', { name: 'Settings' }));

    await waitFor(() => expect(scrollLeft).toBe(100));
  });

  it('marks the ends past which tabs hide as the list scrolls', () => {
    renderTabs();

    const list = screen.getByRole('tablist');
    let scrollLeft = 0;

    Object.defineProperties(list, {
      clientWidth: { configurable: true, value: 100 },
      scrollLeft: { configurable: true, get: () => scrollLeft },
      scrollWidth: { configurable: true, value: 300 },
    });

    fireEvent.scroll(list);

    expect(list).not.toHaveAttribute('data-overflow-x-start');
    expect(list).toHaveAttribute('data-overflow-x-end');

    scrollLeft = 100;
    fireEvent.scroll(list);

    expect(list).toHaveAttribute('data-overflow-x-start');
    expect(list).toHaveAttribute('data-overflow-x-end');

    scrollLeft = 200;
    fireEvent.scroll(list);

    expect(list).toHaveAttribute('data-overflow-x-start');
    expect(list).not.toHaveAttribute('data-overflow-x-end');
  });

  it('leaves the scroll alone when an inactive tab changes, not the active one', async () => {
    renderTabs();

    const list = screen.getByRole('tablist');
    const overview = screen.getByRole('tab', { name: 'Overview' });
    let scrollLeft = 0;

    Object.defineProperty(list, 'scrollLeft', {
      configurable: true,
      get: () => scrollLeft,
      set: (value: number) => {
        scrollLeft = value;
      },
    });
    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(rect(0, 100) as DOMRect);
    vi.spyOn(overview, 'getBoundingClientRect').mockReturnValue(rect(150, 200) as DOMRect);

    screen.getByRole('tab', { name: 'Activity' }).firstChild!.textContent = 'Recent activity';
    await new Promise((resolve) => setTimeout(resolve));

    expect(scrollLeft).toBe(0);

    overview.firstChild!.textContent = 'Project overview';

    await waitFor(() => expect(scrollLeft).toBe(100));
  });
});
