import { IconPlus } from '@tabler/icons-react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Badge } from './Badge';
import { Button } from './Button';
import { Dialog } from './Dialog';
import { Menu } from './Menu';

describe('Button', () => {
  it('renders its children and defaults to type="button"', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it.each([
    ['xs', 'h-6'],
    ['sm', 'h-7'],
    ['md', 'h-8'],
    ['lg', 'h-9'],
    ['xl', 'h-10'],
  ] as const)('keeps size %s at %s on every screen width', (size, height) => {
    render(<Button size={size}>Save</Button>);
    const classes = [...screen.getByRole('button').classList];

    expect(classes).toContain(height);
    expect(classes.filter((name) => /^sm:(h|size|min-[hw])-/.test(name))).toEqual([]);
  });

  it('draws its icon hidden from screen readers, in its size or its own', () => {
    const { container } = render(
      <Button size="xs">
        <Button.Icon icon={IconPlus} />
        <Button.Icon className="text-info size-5" icon={IconPlus} />
        Add
      </Button>,
    );

    const [icon, custom] = container.querySelectorAll('[data-slot=button-icon]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).toHaveClass('size-3.5', 'opacity-80');
    expect(custom).toHaveClass('size-5', 'text-info');
    expect(custom).not.toHaveClass('size-3.5');
  });

  it('marks the side that holds an icon next to a label', () => {
    render(
      <>
        <Button>
          <svg data-testid="start" />
          Add
        </Button>
        <Button>
          Next
          <svg />
        </Button>
        <Button aria-label="Close" size="icon">
          <svg />
        </Button>
        <Button>Plain</Button>
      </>,
    );

    const [start, end, iconOnly, plain] = screen.getAllByRole('button');
    expect(start).toHaveAttribute('data-icon-start', '');
    expect(start).not.toHaveAttribute('data-icon-end');
    expect(end).toHaveAttribute('data-icon-end', '');
    expect(end).not.toHaveAttribute('data-icon-start');
    expect(iconOnly).not.toHaveAttribute('data-icon-start');
    expect(plain).not.toHaveAttribute('data-icon-start');
    expect(plain).not.toHaveAttribute('data-icon-end');
  });

  it('trims the side of an icon that comes in a fragment', () => {
    render(
      <Button>
        <>
          <Button.Icon icon={IconPlus} />
          Add
        </>
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Add' })).toHaveAttribute('data-icon-start');
  });

  it('trims the icon side unless the consumer sets its own padding', () => {
    render(
      <>
        <Button>
          <svg />
          <span>Add</span>
        </Button>
        <Button className="px-6">
          <svg />
          Add
        </Button>
      </>,
    );

    const [wrapped, custom] = screen.getAllByRole('button');
    expect(wrapped).toHaveAttribute('data-icon-start', '');
    expect(wrapped).toHaveClass('ps-2');
    expect(custom).toHaveClass('px-6');
    expect(custom).not.toHaveClass('ps-2');
  });

  it('exposes its variant and size as data attributes, defaults included', () => {
    render(
      <>
        <Button>Default</Button>
        <Button size="lg" variant="outline">
          Outline
        </Button>
      </>,
    );

    const defaultButton = screen.getByRole('button', { name: 'Default' });
    expect(defaultButton).toHaveAttribute('data-variant', 'default');
    expect(defaultButton).toHaveAttribute('data-size', 'md');

    const outlineButton = screen.getByRole('button', { name: 'Outline' });
    expect(outlineButton).toHaveAttribute('data-variant', 'outline');
    expect(outlineButton).toHaveAttribute('data-size', 'lg');
  });

  it('shows a silent loading indicator when loading', () => {
    const { container } = render(<Button loading>Save</Button>);

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelector('[data-slot="button-loading-indicator"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('hides every child but the spinner while loading', () => {
    render(
      <Button loading>
        Fork <Badge>48</Badge>
      </Button>,
    );

    expect(screen.getByRole('button')).toHaveClass(
      'data-loading:text-transparent',
      'data-loading:[&>:not([data-slot=button-loading-indicator])]:opacity-0',
    );
  });

  it('keeps its focus and ignores clicks while loading', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    button.focus();

    rerender(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );

    expect(button).toHaveFocus();
    expect(button).toBeEnabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(fireEvent.click(button)).toBe(false);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('opens no menu while loading', () => {
    render(
      <Menu>
        <Menu.Trigger render={<Button loading />}>Actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Rename</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    const trigger = screen.getByRole('button', { name: 'Actions' });

    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    fireEvent.keyDown(trigger, { key: 'ArrowUp' });
    fireEvent.mouseDown(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  // Enter in a field clicks the submit button: browsers do it, jsdom doesn't.
  it('submits no form while loading', () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());

    const form = (loading: boolean) => (
      <form onSubmit={onSubmit}>
        <Button loading={loading} type="submit">
          Save
        </Button>
      </form>
    );

    const { rerender } = render(form(true));
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();

    rerender(form(false));
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('keeps a loading link in the tab order', () => {
    render(
      <Button loading render={<a href="/docs" />}>
        Documentation
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('aria-busy', 'true');
    expect(link).not.toHaveAttribute('tabindex');
  });

  it('renders button styles on the element passed to render', () => {
    render(
      <Button render={<a href="/docs" />} variant="outline">
        Documentation
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('data-slot', 'button');
    expect(link).not.toHaveAttribute('type');
    expect(link.className).toContain('border');
  });

  it('keeps a disabled link out of reach', () => {
    render(
      <Button disabled render={<a href="/docs" />}>
        Documentation
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('tabindex', '-1');
    expect(link).toHaveClass('aria-disabled:pointer-events-none', 'aria-disabled:opacity-disabled');
    expect(fireEvent.click(link)).toBe(false);
  });

  it.each([{ disabled: true }, { loading: true }])(
    'runs no click handler of a blocked link with %o',
    (props) => {
      const onClick = vi.fn();

      render(
        <Button {...props} onClick={onClick} render={<a href="/docs" onClick={onClick} />}>
          Documentation
        </Button>,
      );

      expect(fireEvent.click(screen.getByRole('link', { name: 'Documentation' }))).toBe(false);
      expect(onClick).not.toHaveBeenCalled();
    },
  );

  it('keeps a disabled link component out of reach', () => {
    function Link(props: React.ComponentProps<'a'>) {
      return <a {...props} />;
    }

    render(
      <Button disabled render={<Link href="/docs" />}>
        Docs
      </Button>,
    );

    const link = screen.getByRole('link', { name: 'Docs' });

    expect(link).toHaveAttribute('tabindex', '-1');
    expect(fireEvent.click(link)).toBe(false);
  });

  it('passes disabled to a component it renders', () => {
    render(
      <Dialog>
        <Button disabled render={<Dialog.Trigger />}>
          Open
        </Button>
        <Dialog.Content>
          <Dialog.Title>Dialog</Dialog.Title>
        </Dialog.Content>
      </Dialog>,
    );

    const trigger = screen.getByRole('button', { name: 'Open' });
    fireEvent.click(trigger);

    expect(trigger).toBeDisabled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not shrink a link on press', () => {
    render(<Button variant="link">Documentation</Button>);
    const button = screen.getByRole('button', { name: 'Documentation' });

    expect(button).toHaveClass('motion-safe:active:scale-100');
    expect(button).not.toHaveClass('motion-safe:active:scale-[0.96]');
  });
});
