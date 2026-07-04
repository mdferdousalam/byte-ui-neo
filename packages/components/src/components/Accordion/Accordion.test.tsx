import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion, type AccordionItem } from './Accordion';

const items: AccordionItem[] = [
  { id: 'one', title: 'One', content: <div>Content One</div> },
  { id: 'two', title: 'Two', content: <div>Content Two</div> },
  { id: 'three', title: 'Three', content: <div>Content Three</div>, disabled: true },
];

describe('Accordion', () => {
  it('renders a header button per item, all collapsed by default', () => {
    render(<Accordion items={items} />);
    const headers = screen.getAllByRole('button');
    expect(headers).toHaveLength(3);
    headers.forEach((header) => {
      expect(header).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('wires aria-controls to the panel and hides collapsed panels', () => {
    render(<Accordion items={items} />);
    const header = screen.getByRole('button', { name: /One/ });
    expect(header).toHaveAttribute('aria-controls', 'accordion-content-one');
    expect(document.getElementById('accordion-content-one')).not.toBeVisible();
  });

  it('expands a panel when its header is clicked', () => {
    render(<Accordion items={items} />);
    const header = screen.getByRole('button', { name: /One/ });
    fireEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Content One')).toBeVisible();
  });

  it('honours item defaultExpanded', () => {
    const withDefault: AccordionItem[] = [
      { id: 'a', title: 'A', content: <div>Content A</div>, defaultExpanded: true },
      { id: 'b', title: 'B', content: <div>Content B</div> },
    ];
    render(<Accordion items={withDefault} />);
    expect(screen.getByRole('button', { name: /A/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Content A')).toBeVisible();
  });

  it('collapses other panels in single mode', () => {
    render(<Accordion items={items} collapsible />);
    const first = screen.getByRole('button', { name: /One/ });
    const second = screen.getByRole('button', { name: /Two/ });

    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps multiple panels open with allowMultiple', () => {
    render(<Accordion items={items} allowMultiple />);
    const first = screen.getByRole('button', { name: /One/ });
    const second = screen.getByRole('button', { name: /Two/ });

    fireEvent.click(first);
    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });

  it('keeps the last panel open unless collapsible', () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole('button', { name: /One/ });
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    // Clicking again should not collapse when not collapsible and only one open.
    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
  });

  it('does not toggle a disabled item', () => {
    const onChange = vi.fn();
    render(<Accordion items={items} onChange={onChange} />);
    const disabled = screen.getByRole('button', { name: /Three/ });
    expect(disabled).toBeDisabled();
    fireEvent.click(disabled);
    expect(disabled).toHaveAttribute('aria-expanded', 'false');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('calls onChange with the expanded ids', () => {
    const onChange = vi.fn();
    render(<Accordion items={items} allowMultiple onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /One/ }));
    expect(onChange).toHaveBeenCalledWith(['one']);
    fireEvent.click(screen.getByRole('button', { name: /Two/ }));
    expect(onChange).toHaveBeenLastCalledWith(['one', 'two']);
  });

  it('moves focus between headers with ArrowDown, skipping disabled', () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole('button', { name: /One/ });
    const second = screen.getByRole('button', { name: /Two/ });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowDown' });
    expect(second).toHaveFocus();
    // Third is disabled, so ArrowDown wraps back to the first enabled header.
    fireEvent.keyDown(second, { key: 'ArrowDown' });
    expect(first).toHaveFocus();
  });

  it('supports controlled expanded state', () => {
    const { rerender } = render(<Accordion items={items} expanded={['two']} />);
    expect(screen.getByRole('button', { name: /Two/ })).toHaveAttribute('aria-expanded', 'true');
    // Clicking does not change internal state when controlled.
    fireEvent.click(screen.getByRole('button', { name: /One/ }));
    expect(screen.getByRole('button', { name: /One/ })).toHaveAttribute('aria-expanded', 'false');
    // Parent updates the prop.
    rerender(<Accordion items={items} expanded={['one']} />);
    expect(screen.getByRole('button', { name: /One/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /Two/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('merges a user className', () => {
    render(<Accordion items={items} className="custom-x" />);
    expect(screen.getByRole('region').className).toContain('custom-x');
  });
});
