import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders a button with its text content', () => {
    render(<Button>Click me</Button>);
    const btn = screen.getByRole('button', { name: 'Click me' });
    expect(btn).toBeInTheDocument();
    expect(btn.tagName).toBe('BUTTON');
  });

  it('applies the primary variant classes by default', () => {
    render(<Button>Primary</Button>);
    expect(screen.getByRole('button').className).toContain('bg-blue-600');
  });

  it('applies the destructive variant classes', () => {
    render(<Button variant="destructive">Delete</Button>);
    expect(screen.getByRole('button').className).toContain('bg-red-600');
  });

  it('merges a user className', () => {
    render(<Button className="custom-x">Hi</Button>);
    expect(screen.getByRole('button').className).toContain('custom-x');
  });

  it('fires onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Nope
      </Button>
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('shows a spinner and is busy while loading', () => {
    render(<Button loading>Loading</Button>);
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).toBeDisabled();
  });

  it('renders as an anchor when href is provided', () => {
    render(<Button href="https://example.com">Visit</Button>);
    const link = screen.getByRole('button', { name: 'Visit' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('adds rel="noopener noreferrer" for target=_blank anchors', () => {
    render(
      <Button href="https://example.com" target="_blank">
        Visit
      </Button>
    );
    expect(screen.getByRole('button', { name: 'Visit' })).toHaveAttribute(
      'rel',
      'noopener noreferrer'
    );
  });

  it('forwards a ref to the underlying element', () => {
    const ref = vi.fn();
    render(<Button ref={ref}>Ref</Button>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  it('renders start and end icons but hides them while loading', () => {
    const { rerender } = render(
      <Button iconStart={<span data-testid="s" />} iconEnd={<span data-testid="e" />}>
        Icons
      </Button>
    );
    expect(screen.getByTestId('s')).toBeInTheDocument();
    expect(screen.getByTestId('e')).toBeInTheDocument();

    rerender(
      <Button loading iconStart={<span data-testid="s" />} iconEnd={<span data-testid="e" />}>
        Icons
      </Button>
    );
    expect(screen.queryByTestId('s')).not.toBeInTheDocument();
    expect(screen.queryByTestId('e')).not.toBeInTheDocument();
  });
});
