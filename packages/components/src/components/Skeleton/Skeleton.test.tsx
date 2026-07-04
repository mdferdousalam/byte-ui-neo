import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Skeleton } from './Skeleton';

/** The skeleton placeholder element(s) live inside the wrapper div. */
function placeholders(container: HTMLElement): HTMLElement[] {
  const wrapper = container.firstElementChild as HTMLElement;
  return Array.from(wrapper.children) as HTMLElement[];
}

describe('Skeleton', () => {
  it('renders a wrapper containing a single placeholder by default', () => {
    const { container } = render(<Skeleton />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.tagName).toBe('DIV');
    expect(placeholders(container)).toHaveLength(1);
  });

  it('applies the default rectangular variant classes', () => {
    const { container } = render(<Skeleton />);
    const [el] = placeholders(container);
    expect(el.className).toContain('rounded-md');
    expect(el.className).toContain('bg-gray-200');
    // Default rectangular dimensions when width/height are absent.
    expect(el.className).toContain('w-full');
    expect(el.className).toContain('h-32');
  });

  it('applies circular variant classes and default dimensions', () => {
    const { container } = render(<Skeleton variant="circular" />);
    const [el] = placeholders(container);
    expect(el.className).toContain('rounded-full');
    expect(el.className).toContain('w-12');
    expect(el.className).toContain('h-12');
  });

  it('applies text variant classes', () => {
    const { container } = render(<Skeleton variant="text" />);
    const [el] = placeholders(container);
    expect(el.className).toContain('h-4');
  });

  it('uses the pulse animation class by default', () => {
    const { container } = render(<Skeleton />);
    const [el] = placeholders(container);
    expect(el.className).toContain('animate-pulse');
  });

  it('applies the shimmer animation classes', () => {
    const { container } = render(<Skeleton animation="shimmer" />);
    const [el] = placeholders(container);
    expect(el.className).toContain('animate-shimmer');
    expect(el.className).not.toContain('animate-pulse');
  });

  it('applies no animation class when animation is none', () => {
    const { container } = render(<Skeleton animation="none" />);
    const [el] = placeholders(container);
    expect(el.className).not.toContain('animate-pulse');
    expect(el.className).not.toContain('animate-shimmer');
  });

  it('applies width and height via inline style (numbers become pixels)', () => {
    const { container } = render(<Skeleton width={200} height={48} />);
    const [el] = placeholders(container);
    expect(el.style.width).toBe('200px');
    expect(el.style.height).toBe('48px');
  });

  it('passes string dimensions through unchanged', () => {
    const { container } = render(<Skeleton width="100%" height="10rem" />);
    const [el] = placeholders(container);
    expect(el.style.width).toBe('100%');
    expect(el.style.height).toBe('10rem');
  });

  it('renders one placeholder per line for the text variant', () => {
    const { container } = render(<Skeleton variant="text" lines={3} />);
    const lines = placeholders(container);
    expect(lines).toHaveLength(3);
    // The last line is rendered shorter.
    expect(lines[lines.length - 1].style.width).toBe('80%');
  });

  it('renders a single placeholder when lines is 1', () => {
    const { container } = render(<Skeleton variant="text" lines={1} />);
    expect(placeholders(container)).toHaveLength(1);
  });

  it('is decorative and hidden from assistive technology', () => {
    const { container } = render(<Skeleton />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
  });

  it('merges a user className onto the wrapper', () => {
    const { container } = render(<Skeleton className="custom-x" />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.className).toContain('custom-x');
  });

  it('forwards a ref to the wrapper element', () => {
    let node: HTMLDivElement | null = null;
    render(<Skeleton ref={(el) => (node = el)} />);
    expect(node).toBeInstanceOf(HTMLDivElement);
  });

  it('forwards data-testid to the wrapper', () => {
    render(<Skeleton dataTestId="skel" />);
    expect(screen.getByTestId('skel')).toBeInTheDocument();
  });
});
