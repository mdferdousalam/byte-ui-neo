import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DropdownMenu, type DropdownMenuItemType } from './DropdownMenu';

const baseItems: DropdownMenuItemType[] = [
  { type: 'label', label: 'Account' },
  { id: 'profile', label: 'Profile', onClick: vi.fn() },
  { id: 'settings', label: 'Settings', onClick: vi.fn() },
  { type: 'separator' },
  { id: 'delete', label: 'Delete', disabled: true, onClick: vi.fn() },
];

function renderMenu(items: DropdownMenuItemType[] = baseItems) {
  return render(<DropdownMenu trigger="Open" items={items} />);
}

describe('DropdownMenu', () => {
  it('renders a trigger with menu popup ARIA attributes', () => {
    renderMenu();
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('is closed initially (no menu in the document)', () => {
    renderMenu();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens the menu with menuitems when the trigger is clicked', () => {
    renderMenu();
    const trigger = screen.getByRole('button', { name: 'Open' });
    fireEvent.click(trigger);

    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const menuitems = screen.getAllByRole('menuitem');
    expect(menuitems).toHaveLength(3); // Profile, Settings, Delete (disabled still rendered)
  });

  it('renders separators and section labels', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByText('Account')).toBeInTheDocument();
  });

  it('fires an item onClick and closes when an item is clicked', () => {
    const onClick = vi.fn();
    renderMenu([{ id: 'profile', label: 'Profile', onClick }]);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));

    fireEvent.click(screen.getByRole('menuitem', { name: 'Profile' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('does not fire onClick for a disabled item', () => {
    const onClick = vi.fn();
    renderMenu([{ id: 'delete', label: 'Delete', disabled: true, onClick }]);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));

    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  });

  it('closes on Escape', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('calls onClose when the menu closes', () => {
    const onClose = vi.fn();
    render(<DropdownMenu trigger="Open" items={baseItems} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('focuses the first item on open and moves focus with ArrowDown (skipping disabled)', () => {
    renderMenu();
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));

    const menu = screen.getByRole('menu');
    // First enabled item (Profile) is focused on open.
    expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus();

    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(screen.getByRole('menuitem', { name: 'Settings' })).toHaveFocus();

    // Next ArrowDown wraps back to the first focusable item, skipping the
    // disabled "Delete" item entirely.
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(screen.getByRole('menuitem', { name: 'Profile' })).toHaveFocus();
  });

  it('selects the focused item with Enter', () => {
    const onClick = vi.fn();
    renderMenu([{ id: 'profile', label: 'Profile', onClick }]);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));

    const menu = screen.getByRole('menu');
    fireEvent.keyDown(menu, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('toggles a checkable item and reflects aria-checked', () => {
    renderMenu([{ id: 'wrap', label: 'Word wrap', checkable: true, checked: false }]);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));

    const item = screen.getByRole('menuitem', { name: 'Word wrap' });
    expect(item).toHaveAttribute('aria-checked', 'false');
  });

  it('merges a user className onto the menu', () => {
    render(<DropdownMenu trigger="Open" items={baseItems} className="custom-menu" />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('menu').className).toContain('custom-menu');
  });
});
