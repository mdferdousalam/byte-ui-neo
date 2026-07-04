import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs, type TabItem } from './Tabs';

const items: TabItem[] = [
  { id: 'one', label: 'One', content: <div>Content One</div> },
  { id: 'two', label: 'Two', content: <div>Content Two</div> },
  { id: 'three', label: 'Three', content: <div>Content Three</div>, disabled: true },
  { id: 'four', label: 'Four', content: <div>Content Four</div> },
];

describe('Tabs', () => {
  it('renders a tablist with a tab per item', () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);
    expect(tabs.map((t) => t.textContent)).toEqual(['One', 'Two', 'Three', 'Four']);
  });

  it('selects the first tab by default and shows its panel', () => {
    render(<Tabs items={items} />);
    const first = screen.getByRole('tab', { name: 'One' });
    expect(first).toHaveAttribute('aria-selected', 'true');
    expect(first).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('Content One')).toBeVisible();
  });

  it('honours defaultActiveIndex', () => {
    render(<Tabs items={items} defaultActiveIndex={1} />);
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Content Two')).toBeVisible();
  });

  it('shows the clicked tab panel and updates aria-selected', () => {
    render(<Tabs items={items} />);
    const second = screen.getByRole('tab', { name: 'Two' });
    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByText('Content Two')).toBeVisible();
  });

  it('calls onChange with the index and tab item on selection', () => {
    const onChange = vi.fn();
    render(<Tabs items={items} onChange={onChange} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(1, items[1]);
  });

  it('moves selection with ArrowRight', () => {
    render(<Tabs items={items} />);
    const first = screen.getByRole('tab', { name: 'One' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  });

  it('skips a disabled tab during keyboard navigation', () => {
    // Start on "Two"; ArrowRight should skip disabled "Three" and land on "Four".
    render(<Tabs items={items} defaultActiveIndex={1} />);
    const second = screen.getByRole('tab', { name: 'Two' });
    second.focus();
    fireEvent.keyDown(second, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tab', { name: 'Four' })).toHaveAttribute('aria-selected', 'true');
  });

  it('does not select a disabled tab on click', () => {
    const onChange = vi.fn();
    render(<Tabs items={items} onChange={onChange} />);
    const disabled = screen.getByRole('tab', { name: 'Three' });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(disabled);
    expect(disabled).toHaveAttribute('aria-selected', 'false');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('supports Home and End keys, landing on enabled tabs', () => {
    render(<Tabs items={items} defaultActiveIndex={1} />);
    const second = screen.getByRole('tab', { name: 'Two' });
    second.focus();
    fireEvent.keyDown(second, { key: 'End' });
    expect(screen.getByRole('tab', { name: 'Four' })).toHaveAttribute('aria-selected', 'true');

    const fourth = screen.getByRole('tab', { name: 'Four' });
    fireEvent.keyDown(fourth, { key: 'Home' });
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
  });

  it('wires up ARIA relationships between tabs and panels', () => {
    render(<Tabs items={items} />);
    const tab = screen.getByRole('tab', { name: 'One' });
    expect(tab).toHaveAttribute('id', 'tab-one');
    expect(tab).toHaveAttribute('aria-controls', 'panel-one');
    const panel = document.getElementById('panel-one');
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveAttribute('aria-labelledby', 'tab-one');
  });

  it('respects the controlled activeIndex prop', () => {
    const { rerender } = render(<Tabs items={items} activeIndex={0} />);
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    // Clicking does not change selection without a parent update.
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    // Parent updates the prop.
    rerender(<Tabs items={items} activeIndex={1} />);
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  });

  it('sets aria-orientation and merges a user className', () => {
    render(<Tabs items={items} orientation="vertical" className="custom-x" />);
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    expect(document.querySelector('.hikma-tabs')?.className).toContain('custom-x');
  });
});
