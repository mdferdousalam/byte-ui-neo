import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Progress } from './Progress';

describe('Progress', () => {
  it('renders a progressbar with aria-value* reflecting the value', () => {
    render(<Progress value={40} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toBeInTheDocument();
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('respects a custom max on aria-valuemax', () => {
    render(<Progress value={5} max={10} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '5');
    expect(bar).toHaveAttribute('aria-valuemax', '10');
  });

  it('sets the linear bar width to the value percentage', () => {
    const { container } = render(<Progress value={75} />);
    const inner = container.querySelector('.hikma-progress div div div') as HTMLElement;
    expect(inner).toBeTruthy();
    expect(inner.style.width).toBe('75%');
  });

  it('clamps the linear width against a custom max', () => {
    const { container } = render(<Progress value={5} max={10} />);
    const inner = container.querySelector('.hikma-progress div div div') as HTMLElement;
    expect(inner.style.width).toBe('50%');
  });

  it('renders an svg for the circular variant', () => {
    const { container } = render(<Progress value={60} variant="circular" />);
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
    // Background + progress circles.
    expect(container.querySelectorAll('circle')).toHaveLength(2);
  });

  it('omits aria-valuenow when indeterminate (linear)', () => {
    render(<Progress indeterminate />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });

  it('omits aria-valuenow when indeterminate (circular)', () => {
    render(<Progress indeterminate variant="circular" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });

  it('omits aria-valuenow when no value is provided', () => {
    render(<Progress />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
  });

  it('animates the indeterminate linear bar at a fixed width', () => {
    const { container } = render(<Progress indeterminate />);
    const inner = container.querySelector('.hikma-progress div div div') as HTMLElement;
    expect(inner.style.width).toBe('40%');
    expect(inner.className).toContain('animate-progress-indeterminate');
  });

  it('renders the label and trailing percentage when showLabel (linear)', () => {
    render(<Progress value={30} showLabel label="Uploading" />);
    expect(screen.getByText('Uploading')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
  });

  it('renders the percentage text inside the circular svg when showLabel', () => {
    const { container } = render(
      <Progress value={60} variant="circular" showLabel />
    );
    expect(container.querySelector('text')?.textContent).toBe('60%');
  });

  it('applies a custom color class to the linear bar', () => {
    const { container } = render(<Progress value={50} color="bg-green-600" />);
    const inner = container.querySelector('.hikma-progress div div div') as HTMLElement;
    expect(inner.className).toContain('bg-green-600');
  });

  it('merges a user className onto the root', () => {
    render(<Progress value={50} className="custom-x" />);
    expect(screen.getByRole('progressbar').className).toContain('custom-x');
  });

  it('forwards a ref to the root element', () => {
    let node: HTMLDivElement | null = null;
    render(<Progress value={50} ref={(el) => { node = el; }} />);
    expect(node).toBeInstanceOf(HTMLDivElement);
  });
});
