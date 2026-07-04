import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders an image with alt text when src is given', () => {
    const { container } = render(<Avatar src="/user.jpg" alt="John Doe" dataTestId="av" />);
    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/user.jpg');
    expect(img).toHaveAttribute('alt', 'John Doe');
    // Root exposes the accessible label.
    expect(screen.getByTestId('av')).toHaveAttribute('aria-label', 'John Doe');
  });

  it('falls back to initials when the image fails to load', () => {
    const onImageError = vi.fn();
    const { container } = render(
      <Avatar src="/broken.jpg" name="John Doe" onImageError={onImageError} />
    );

    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();

    fireEvent.error(img!);

    expect(container.querySelector('img')).not.toBeInTheDocument();
    expect(screen.getByText('JD')).toBeInTheDocument();
    expect(onImageError).toHaveBeenCalledTimes(1);
  });

  it('renders initials from a single-word name (first two chars)', () => {
    render(<Avatar name="Cher" />);
    expect(screen.getByText('CH')).toBeInTheDocument();
  });

  it('renders a fallback icon when no src or name is provided', () => {
    render(<Avatar />);
    const root = screen.getByRole('img', { name: 'Avatar' });
    expect(root.querySelector('svg')).toBeInTheDocument();
  });

  it('applies size classes', () => {
    render(<Avatar name="John Doe" size="xl" dataTestId="av" />);
    expect(screen.getByTestId('av').className).toContain('h-14');
    expect(screen.getByTestId('av').className).toContain('w-14');
  });

  it('applies square shape classes', () => {
    render(<Avatar name="John Doe" shape="square" dataTestId="av" />);
    expect(screen.getByTestId('av').className).toContain('rounded-lg');
  });

  it('applies circle shape classes by default', () => {
    render(<Avatar name="John Doe" dataTestId="av" />);
    expect(screen.getByTestId('av').className).toContain('rounded-full');
  });

  it('renders a status indicator with the preset color', () => {
    render(<Avatar name="John Doe" status="online" dataTestId="av" />);
    const status = screen.getByTestId('av-status');
    expect(status).toBeInTheDocument();
    expect(status.className).toContain('bg-green-500');
  });

  it('uses a custom status color when provided', () => {
    render(<Avatar name="John Doe" statusColor="bg-pink-500" dataTestId="av" />);
    expect(screen.getByTestId('av-status').className).toContain('bg-pink-500');
  });

  it('does not render a status indicator when none is set', () => {
    render(<Avatar name="John Doe" dataTestId="av" />);
    expect(screen.queryByTestId('av-status')).not.toBeInTheDocument();
  });

  it('applies the ring classes when ring is set', () => {
    render(<Avatar name="John Doe" ring dataTestId="av" />);
    expect(screen.getByTestId('av').className).toContain('ring-2');
  });

  it('merges a user className', () => {
    render(<Avatar name="John Doe" className="custom-x" dataTestId="av" />);
    expect(screen.getByTestId('av').className).toContain('custom-x');
  });

  it('forwards a ref to the root element', () => {
    const ref = vi.fn();
    render(<Avatar name="John Doe" ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
