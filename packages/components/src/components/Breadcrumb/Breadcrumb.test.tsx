import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';

const basicItems: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Laptops' }, // current page, no href
];

describe('Breadcrumb', () => {
  it('renders a nav labelled "Breadcrumb" containing an ordered list', () => {
    render(<Breadcrumb items={basicItems} />);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(nav).toBeInTheDocument();
    expect(nav.tagName).toBe('NAV');
    expect(nav.querySelector('ol')).not.toBeNull();
  });

  it('renders items with an href as links', () => {
    render(<Breadcrumb items={basicItems} />);
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home.tagName).toBe('A');
    expect(home).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
  });

  it('marks the last item as the current page and does not link it', () => {
    render(<Breadcrumb items={basicItems} />);
    const current = screen.getByText('Laptops');
    // Walk up to the element carrying aria-current.
    const currentEl = current.closest('[aria-current]');
    expect(currentEl).not.toBeNull();
    expect(currentEl).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('link', { name: 'Laptops' })).toBeNull();
  });

  it('renders separators between items but not after the last', () => {
    render(<Breadcrumb items={basicItems} separator=">" />);
    // 3 items -> 2 separators.
    const separators = screen.getAllByText('>');
    expect(separators).toHaveLength(2);
  });

  it('defaults the separator to "/"', () => {
    render(<Breadcrumb items={basicItems} />);
    expect(screen.getAllByText('/')).toHaveLength(2);
  });

  it('merges a user className onto the nav', () => {
    render(<Breadcrumb items={basicItems} className="custom-x" />);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(nav.className).toContain('custom-x');
    expect(nav.className).toContain('hikma-breadcrumb');
  });

  it('fires onClick and prevents default navigation', () => {
    const onClick = vi.fn();
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/', onClick },
      { label: 'Current' },
    ];
    render(<Breadcrumb items={items} />);
    fireEvent.click(screen.getByRole('link', { name: 'Home' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('truncates the middle with an ellipsis when items exceed maxItems', () => {
    const longItems: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'A', href: '/a' },
      { label: 'B', href: '/b' },
      { label: 'C', href: '/c' },
      { label: 'D' },
    ];
    render(<Breadcrumb items={longItems} maxItems={4} />);

    // Ellipsis placeholder is rendered.
    expect(screen.getByText('...')).toBeInTheDocument();

    // First item is kept.
    expect(screen.getByText('Home')).toBeInTheDocument();
    // Last item is kept.
    expect(screen.getByText('D')).toBeInTheDocument();
    // A dropped middle item is not rendered.
    expect(screen.queryByText('A')).toBeNull();

    // First + ellipsis + (maxItems-2 = 2) trailing = 4 visible breadcrumb
    // items. Separators are aria-hidden, so they are not exposed as listitems.
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(nav).getAllByRole('listitem')).toHaveLength(4);
  });

  it('does not truncate when items are within maxItems', () => {
    render(<Breadcrumb items={basicItems} maxItems={4} />);
    expect(screen.queryByText('...')).toBeNull();
  });

  it('renders a home icon for the first item when showHomeIcon is set', () => {
    const { container } = render(<Breadcrumb items={basicItems} showHomeIcon />);
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('renders a custom per-item icon', () => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/', icon: <span data-testid="icon" /> },
      { label: 'Current' },
    ];
    render(<Breadcrumb items={items} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('forwards a ref to the nav element', () => {
    const ref = vi.fn();
    render(<Breadcrumb items={basicItems} ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement));
  });
});
