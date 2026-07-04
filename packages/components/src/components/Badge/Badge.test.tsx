import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders a badge with its text content', () => {
    render(<Badge>New</Badge>);
    const badge = screen.getByText('New');
    expect(badge).toBeInTheDocument();
    expect(badge.tagName).toBe('SPAN');
  });

  it('applies the solid blue variant classes by default', () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText('Default').className).toContain('bg-blue-600');
  });

  it('applies the outline variant classes', () => {
    render(
      <Badge variant="outline" color="green">
        Success
      </Badge>
    );
    const badge = screen.getByText('Success');
    expect(badge.className).toContain('border-2');
    expect(badge.className).toContain('border-green-600');
  });

  it('applies size classes', () => {
    render(<Badge size="lg">Large</Badge>);
    expect(screen.getByText('Large').className).toContain('text-base');
  });

  it('merges a user className', () => {
    render(<Badge className="custom-x">Hi</Badge>);
    expect(screen.getByText('Hi').className).toContain('custom-x');
  });

  it('renders an icon when provided', () => {
    render(<Badge icon={<span data-testid="icon" />}>Verified</Badge>);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('renders a dot indicator for the dot variant', () => {
    const { container } = render(
      <Badge variant="dot" color="red">
        3 unread
      </Badge>
    );
    const dot = container.querySelector('[aria-hidden="true"]');
    expect(dot).toBeInTheDocument();
    expect(dot?.className).toContain('bg-red-600');
  });

  it('renders a dismiss button and calls onDismiss when dismissed', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(
      <Badge dismissible onDismiss={onDismiss}>
        Dismissible
      </Badge>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('forwards a ref to the underlying element', () => {
    const ref = vi.fn();
    render(<Badge ref={ref}>Ref</Badge>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSpanElement));
  });
});
