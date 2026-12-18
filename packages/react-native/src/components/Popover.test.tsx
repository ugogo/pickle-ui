import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { Popover, type PopoverProps } from './Popover';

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

    expect(screen.queryByRole('header')).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));
    await layOut();

    expect(screen.getByRole('header', { name: 'Share this page' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Share' })).toBeExpanded();

    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));

    expect(screen.queryByRole('header')).toBeNull();
  });

  it('opens from defaultOpen', async () => {
    await renderPopover({ defaultOpen: true });
    await layOut();

    expect(screen.getByRole('header', { name: 'Share this page' })).toBeOnTheScreen();
  });

  it('follows open, without reporting the changes it was told', async () => {
    const onOpenChange = jest.fn();
    await renderPopover({ onOpenChange, open: true });
    await layOut();

    expect(screen.getByRole('header', { name: 'Share this page' })).toBeOnTheScreen();

    await screen.rerender(
      <>
        <Popover onOpenChange={onOpenChange} open={false}>
          <Popover.Trigger variant="outline">Share</Popover.Trigger>
          <Popover.Content>
            <Popover.Title>Share this page</Popover.Title>
          </Popover.Content>
        </Popover>
        <PortalHost />
      </>,
    );

    expect(screen.queryByRole('header')).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalled();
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

  it('reports nothing on mount', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open={false} />);

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('reports a press once, after the parent follows it', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open={false} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));
    await screen.rerender(<Controlled onOpenChange={onOpenChange} open />);

    expect(onOpenChange.mock.calls).toEqual([[true]]);
  });

  it('stays closed when the parent ignores the change', async () => {
    const onOpenChange = jest.fn();
    await render(<Controlled onOpenChange={onOpenChange} open={false} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));

    expect(screen.getByRole('button', { name: 'Share' })).not.toBeExpanded();
    expect(screen.queryByText('Share this page', { includeHiddenElements: true })).toBeNull();
  });
});
