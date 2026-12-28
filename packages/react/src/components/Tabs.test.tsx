import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Tabs } from './Tabs';

function renderTabs(listProps?: { activateOnFocus?: boolean }) {
  return render(
    <Tabs defaultValue="overview">
      <Tabs.List aria-label="Project" {...listProps}>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">
          Settings
          <Tabs.Count>3</Tabs.Count>
        </Tabs.Tab>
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

    for (const slot of ['tabs', 'tabs-count', 'tabs-list', 'tabs-tab', 'tabs-panel']) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
    }
  });

  it('inverts the count of the selected tab, whatever element the tab renders', () => {
    const onRender = vi.fn();
    render(
      <Tabs defaultValue="a">
        <Tabs.List>
          <Tabs.Tab nativeButton={false} render={<a href="#a" />} value="a">
            A<Tabs.Count>1</Tabs.Count>
          </Tabs.Tab>
          <Tabs.Tab
            render={(props, state) => {
              onRender(state.active);
              return <button {...props} />;
            }}
            value="b"
          >
            B<Tabs.Count>2</Tabs.Count>
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );

    const link = screen.getByRole('tab', { name: 'A1' });
    expect(link).toHaveAttribute('href', '#a');
    expect(link).toHaveAttribute('data-active');
    expect(screen.getByText('1')).toHaveClass('bg-primary-foreground', 'text-primary');
    expect(screen.getByText('2')).not.toHaveClass('text-primary');
    expect(onRender).toHaveBeenLastCalledWith(false);

    fireEvent.click(screen.getByRole('tab', { name: 'B2' }));

    expect(screen.getByText('1')).not.toHaveClass('text-primary');
    expect(screen.getByText('2')).toHaveClass('bg-primary-foreground', 'text-primary');
    expect(onRender).toHaveBeenLastCalledWith(true);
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

  it('only moves focus between tabs without activateOnFocus', async () => {
    renderTabs();

    const overview = screen.getByRole('tab', { name: 'Overview' });

    overview.focus();
    fireEvent.keyDown(overview, { key: 'ArrowRight' });

    await waitFor(() => expect(screen.getByRole('tab', { name: 'Activity' })).toHaveFocus());
    expect(overview).toHaveAttribute('aria-selected', 'true');
  });

  it('scrolls the list sideways to keep the active tab in view', async () => {
    renderTabs();

    const list = screen.getByRole('tablist');

    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 44));
    vi.spyOn(
      screen.getByRole('tab', { name: /^Settings/ }),
      'getBoundingClientRect',
    ).mockReturnValue(new DOMRect(150, 0, 50, 44));

    fireEvent.click(screen.getByRole('tab', { name: /^Settings/ }));

    await waitFor(() => expect(list.scrollLeft).toBe(100));
  });

  it('shows the start of a tab wider than the list, in both directions', async () => {
    renderTabs();

    const list = screen.getByRole('tablist');
    const settings = screen.getByRole('tab', { name: /^Settings/ });

    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 44));
    vi.spyOn(settings, 'getBoundingClientRect').mockReturnValue(new DOMRect(-50, 0, 200, 44));

    fireEvent.click(settings);

    await waitFor(() => expect(list.scrollLeft).toBe(-50));

    list.style.direction = 'rtl';
    settings.firstChild!.textContent = 'All settings';

    await waitFor(() => expect(list.scrollLeft).toBe(0));
  });

  it('leaves the scroll alone when an inactive tab changes, not the active one', async () => {
    renderTabs();

    const list = screen.getByRole('tablist');
    const overview = screen.getByRole('tab', { name: 'Overview' });

    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 44));
    vi.spyOn(overview, 'getBoundingClientRect').mockReturnValue(new DOMRect(150, 0, 50, 44));

    screen.getByRole('tab', { name: 'Activity' }).firstChild!.textContent = 'Recent activity';
    await new Promise((resolve) => setTimeout(resolve));

    expect(list.scrollLeft).toBe(0);

    overview.firstChild!.textContent = 'Project overview';

    await waitFor(() => expect(list.scrollLeft).toBe(100));
  });

  it('keeps watching the same list when it re-renders', () => {
    const observe = vi.spyOn(MutationObserver.prototype, 'observe');
    const ref = vi.fn();
    const strip = (label: string) => (
      <Tabs defaultValue="overview">
        <Tabs.List aria-label={label} ref={ref}>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
        </Tabs.List>
      </Tabs>
    );
    const { rerender } = render(strip('Project'));
    const list = screen.getByRole('tablist');
    const count = observe.mock.calls.filter(([node]) => node === list).length;

    rerender(strip('Team'));

    expect(count).toBe(1);
    expect(observe.mock.calls.filter(([node]) => node === list)).toHaveLength(count);
    expect(ref).toHaveBeenLastCalledWith(list);
  });

  it('dims a disabled tab, which Base UI keeps focusable without the disabled attribute', () => {
    render(
      <Tabs defaultValue="overview">
        <Tabs.List aria-label="Project">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab disabled value="settings">
            Settings
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );

    const tab = screen.getByRole('tab', { name: 'Settings' });
    expect(tab).toHaveAttribute('data-disabled');
    expect(tab).toHaveClass('opacity-disabled');
  });
});
