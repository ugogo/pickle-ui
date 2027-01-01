import { fireEvent, render, screen } from '@testing-library/react-native';
import { createRef } from 'react';
import { I18nManager, type ScrollView } from 'react-native';

import { Tabs } from './tabs';
import { Text } from './text';

function ProjectTabs(props: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs {...props}>
      <Tabs.List accessibilityLabel="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">
          Activity
          <Tabs.Count>12</Tabs.Count>
        </Tabs.Tab>
        <Tabs.Tab disabled value="settings">
          Settings
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <Text>Overview panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <Text>Activity panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <Text>Settings panel</Text>
      </Tabs.Panel>
    </Tabs>
  );
}

const nativeMethods = jest.requireActual<{ default: { measureInWindow: jest.Mock } }>(
  require.resolve('@react-native/jest-preset/jest/MockNativeMethods', {
    paths: [require.resolve('jest-expo')],
  }),
);

/** Lays out the tabs in their list, the selected one at `tab`, as a device would report. */
async function layOut(
  tab: { width: number; x: number },
  { content = 600, list: width = 300 } = {},
) {
  placeSelectedTab(tab);
  const list = screen.getByLabelText('Project');
  await fireEvent(list, 'layout', { nativeEvent: { layout: { width } } });
  await fireEvent(list, 'contentSizeChange', content, 44);
}

function placeSelectedTab(tab: { width: number; x: number }) {
  nativeMethods.default.measureInWindow.mockImplementation(function measure(
    this: { props: { role?: string } },
    callback: (x: number, y: number, width: number, height: number) => void,
  ) {
    if (this.props.role === 'tab') callback(tab.x, 0, tab.width, 32);
    else callback(0, 0, 300, 44);
  });
}

async function renderStrip(selected: string) {
  const ref = createRef<React.ComponentRef<typeof ScrollView>>();
  const strip = (value: string) => (
    <Tabs value={value}>
      <Tabs.List accessibilityLabel="Project" ref={ref}>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
  await render(strip(selected));
  const scrollTo = jest.mocked(ref.current!.scrollTo);
  scrollTo.mockClear();
  return { scrollTo, strip };
}

const fades = () => JSON.stringify(screen.toJSON()).match(/inset-[se]-0/g);

describe('Tabs', () => {
  it('reaches past a short label, up to half the gap between tabs', async () => {
    await render(<ProjectTabs defaultValue="overview" />);

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveProp('hitSlop', {
      bottom: 4,
      left: 4,
      right: 4,
      top: 4,
    });
  });

  it('styles the text of a tab and of its count through classNames', async () => {
    await render(
      <Tabs defaultValue="activity">
        <Tabs.List accessibilityLabel="Project">
          <Tabs.Tab classNames={{ label: 'uppercase' }} value="activity">
            Activity
            <Tabs.Count classNames={{ label: 'text-info' }}>12</Tabs.Count>
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );

    expect(screen.getByText('Activity')).toHaveProp(
      'className',
      expect.stringContaining('uppercase'),
    );
    expect(screen.getByText('12')).toHaveProp('className', expect.stringContaining('text-info'));
  });

  it('fades the ends past which tabs hide', async () => {
    await render(<ProjectTabs defaultValue="overview" />);
    expect(fades()).toBeNull();

    await layOut({ width: 80, x: 4 });
    expect(fades()).toEqual(['inset-e-0']);

    const scrollTo = (x: number) =>
      fireEvent(screen.getByLabelText('Project'), 'scroll', {
        nativeEvent: { contentOffset: { x } },
      });
    await scrollTo(100);
    expect(fades()).toEqual(['inset-s-0', 'inset-e-0']);

    await scrollTo(300);
    expect(fades()).toEqual(['inset-s-0']);
  });

  it('counts from the right in a right-to-left app', async () => {
    const isRTL = jest.replaceProperty(I18nManager, 'isRTL', true);
    const { scrollTo } = await renderStrip('activity');

    // 60pt past the left edge, plus the fade.
    await layOut({ width: 80, x: -60 });

    expect(scrollTo).toHaveBeenLastCalledWith({ animated: false, x: 84 });
    isRTL.restore();
  });

  it('scrolls a selected tab past the edge into view', async () => {
    const { scrollTo, strip } = await renderStrip('activity');

    await layOut({ width: 80, x: 280 });
    // Past the fade, and at once: the strip has just appeared.
    expect(scrollTo.mock.calls).toEqual([[{ animated: false, x: 84 }]]);

    // The same tab at the same width: the strip stays where the user left it.
    await layOut({ width: 80, x: 400 });
    expect(scrollTo).toHaveBeenCalledTimes(1);

    await screen.rerender(strip('overview'));
    expect(scrollTo).toHaveBeenLastCalledWith({ animated: true, x: 204 });
  });

  it('reveals a tab added and selected at once, when the content has grown', async () => {
    const { scrollTo, strip } = await renderStrip('overview');
    await layOut({ width: 80, x: 4 }, { content: 300 });

    placeSelectedTab({ width: 80, x: 304 });
    await screen.rerender(strip('activity'));
    expect(scrollTo).not.toHaveBeenCalled();

    await fireEvent(screen.getByLabelText('Project'), 'contentSizeChange', 388, 44);
    expect(scrollTo.mock.calls).toEqual([[{ animated: false, x: 88 }]]);
  });

  it('reveals the selected tab again when the list narrows', async () => {
    const { scrollTo } = await renderStrip('activity');
    await layOut({ width: 80, x: 500 }, { list: 700 });
    expect(scrollTo).not.toHaveBeenCalled();

    await layOut({ width: 80, x: 500 });
    expect(scrollTo).toHaveBeenLastCalledWith({ animated: false, x: 300 });
  });

  it('leaves the strip alone once no tab is selected', async () => {
    const { scrollTo, strip } = await renderStrip('activity');
    await layOut({ width: 80, x: 4 });
    await screen.rerender(strip('none'));

    await layOut({ width: 90, x: 400 });
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('renders a tab list whose active tab shows its panel', async () => {
    await render(<ProjectTabs defaultValue="overview" />);

    expect(screen.getByLabelText('Project')).toHaveProp('role', 'tablist');
    expect(screen.getByRole('tab', { name: 'Overview' })).toBeSelected();
    expect(screen.getByText('Overview panel')).toBeOnTheScreen();
    expect(screen.queryByText('Activity panel')).toBeNull();

    await fireEvent.press(screen.getByRole('tab', { name: /^Activity/ }));

    expect(screen.getByRole('tab', { name: /^Activity/ })).toBeSelected();
    expect(screen.getByText('Activity panel')).toBeOnTheScreen();
    expect(screen.queryByText('Overview panel')).toBeNull();
  });

  it('names a tab with its count', async () => {
    await render(<ProjectTabs defaultValue="overview" />);

    expect(screen.getByRole('tab', { name: 'Activity 12' })).toBeOnTheScreen();
  });

  it('inverts the count on the active tab', async () => {
    await render(<ProjectTabs defaultValue="overview" />);

    expect(screen.getByText('12')).not.toHaveProp(
      'className',
      expect.stringContaining('text-primary'),
    );

    await fireEvent.press(screen.getByRole('tab', { name: /^Activity/ }));

    expect(screen.getByText('12')).toHaveProp('className', expect.stringContaining('text-primary'));
  });

  it('marks the active and disabled tabs with data attributes', async () => {
    await render(<ProjectTabs defaultValue="overview" />);

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveProp('data-active', true);
    expect(screen.getByRole('tab', { name: /^Activity/ })).not.toHaveProp('data-active', true);
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveProp('data-disabled', true);
  });

  it('lays its tabs out in a column when vertical', async () => {
    await render(<ProjectTabs defaultValue="overview" orientation="vertical" />);

    const list = screen.getByLabelText('Project');
    expect(list).toHaveProp('horizontal', false);
    expect(list).toHaveProp('contentContainerClassName', expect.stringContaining('flex-col'));
    expect(list).not.toHaveProp('contentContainerClassName', expect.stringContaining('flex-row'));
  });

  it('follows the value prop when controlled', async () => {
    const onValueChange = jest.fn();
    await render(<ProjectTabs onValueChange={onValueChange} value="overview" />);

    await fireEvent.press(screen.getByRole('tab', { name: /^Activity/ }));

    expect(onValueChange).toHaveBeenCalledWith('activity');
    expect(screen.getByRole('tab', { name: 'Overview' })).toBeSelected();
  });

  it("runs a tab's own onPress and still selects it", async () => {
    const onPress = jest.fn();
    await render(
      <Tabs defaultValue="overview">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab onPress={onPress} value="activity">
          Activity
        </Tabs.Tab>
      </Tabs>,
    );

    await fireEvent.press(screen.getByRole('tab', { name: 'Activity' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('tab', { name: 'Activity' })).toBeSelected();
  });

  it('keeps a long label on one line', async () => {
    await render(
      <Tabs defaultValue="billing">
        <Tabs.List>
          <Tabs.Tab value="billing">Billing and invoices</Tabs.Tab>
        </Tabs.List>
      </Tabs>,
    );

    expect(screen.getByText('Billing and invoices')).toHaveProp('numberOfLines', 1);
  });

  it('ignores a press on a disabled tab', async () => {
    const onValueChange = jest.fn();
    await render(<ProjectTabs defaultValue="overview" onValueChange={onValueChange} />);

    await fireEvent.press(screen.getByRole('tab', { name: 'Settings' }));

    expect(screen.getByRole('tab', { name: 'Settings' })).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
