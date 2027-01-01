import { PortalHost } from '@rn-primitives/portal';
import { act, fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { BackHandler } from 'react-native';

import { Popover, type PopoverProps } from './popover';

/** `@rn-primitives` shows the popover once it has measured it: the layout a device would report. */
async function layOut() {
  let element = screen.getByText('Share this page', { includeHiddenElements: true }).parent;
  while (element && element.props.role !== 'dialog') element = element.parent;

  await fireEvent(element!, 'layout', {
    nativeEvent: { layout: { height: 120, width: 288, x: 0, y: 0 } },
  });
}

async function renderPopover(props: PopoverProps = {}) {
  await render(
    <>
      <Popover {...props}>
        <Popover.Trigger variant="outline">Share</Popover.Trigger>
        <Popover.Content>
          <Popover.Header>
            <Popover.Title>Share this page</Popover.Title>
            <Popover.Description>Anyone with the link can view it.</Popover.Description>
          </Popover.Header>
          <Popover.Close>Done</Popover.Close>
        </Popover.Content>
      </Popover>
      <PortalHost />
    </>,
  );
}

describe('Popover', () => {
  it('opens from its trigger, with a heading, and closes from Close', async () => {
    await renderPopover();

    expect(screen.queryByRole('heading')).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));
    await layOut();

    expect(screen.getByRole('heading', { name: 'Share this page' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Share' })).toBeExpanded();

    await userEvent.press(screen.getByRole('button', { name: 'Done' }));

    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('opens from defaultOpen', async () => {
    await renderPopover({ defaultOpen: true });
    await layOut();

    expect(screen.getByRole('heading', { name: 'Share this page' })).toBeOnTheScreen();
  });
});

describe('Popover, controlled', () => {
  function Controlled({ onOpenChange, open }: { onOpenChange: jest.Mock; open: boolean }) {
    return (
      <>
        <Popover onOpenChange={onOpenChange} open={open}>
          <Popover.Trigger variant="outline">Share</Popover.Trigger>
          <Popover.Content>
            <Popover.Title>Share this page</Popover.Title>
          </Popover.Content>
        </Popover>
        <PortalHost />
      </>
    );
  }

  it('follows open, without reporting the changes it was told', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open />);
    await layOut();

    expect(screen.getByRole('heading', { name: 'Share this page' })).toBeOnTheScreen();

    await screen.rerender(<Controlled onOpenChange={onOpenChange} open={false} />);

    expect(screen.queryByRole('heading')).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('reports a press once, after the parent follows it', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open={false} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));
    await screen.rerender(<Controlled onOpenChange={onOpenChange} open />);

    expect(onOpenChange.mock.calls).toEqual([[true]]);
  });

  it('reports the back button to the latest onOpenChange', async () => {
    const addEventListener = jest.spyOn(BackHandler, 'addEventListener');
    const [first, latest] = [jest.fn(), jest.fn()];

    await render(<Controlled onOpenChange={first} open />);
    await layOut();
    await screen.rerender(<Controlled onOpenChange={latest} open />);

    const [, pressBack] = addEventListener.mock.lastCall!;
    await act(async () => void pressBack({ timeStamp: 0, type: 'hardwareBackPress' }));

    expect(first).not.toHaveBeenCalled();
    expect(latest.mock.calls).toEqual([[false]]);
  });

  it('stays closed when the parent ignores the change', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open={false} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));

    expect(screen.getByRole('button', { name: 'Share' })).not.toBeExpanded();
    expect(screen.queryByText('Share this page', { includeHiddenElements: true })).toBeNull();
  });
});
