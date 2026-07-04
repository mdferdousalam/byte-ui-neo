import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('renders its children', () => {
    render(
      <Card>
        <span>Card content</span>
      </Card>
    );
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('renders a div by default', () => {
    render(<Card>Body</Card>);
    expect(screen.getByText('Body').tagName).toBe('DIV');
  });

  it('applies the elevated variant classes by default', () => {
    render(<Card>Elevated</Card>);
    expect(screen.getByText('Elevated').className).toContain('shadow-md');
  });

  it('applies the outline variant classes', () => {
    render(<Card variant="outline">Outline</Card>);
    expect(screen.getByText('Outline').className).toContain('border-gray-300');
  });

  it('applies padding classes', () => {
    render(<Card padding="lg">Padded</Card>);
    expect(screen.getByText('Padded').className).toContain('p-8');
  });

  it('merges a user className', () => {
    render(<Card className="custom-x">Hi</Card>);
    expect(screen.getByText('Hi').className).toContain('custom-x');
  });

  it('fires onClick when an interactive card is clicked', () => {
    const onClick = vi.fn();
    render(<Card onClick={onClick}>Click me</Card>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('exposes button semantics for interactive cards', () => {
    render(<Card interactive>Interactive</Card>);
    const card = screen.getByRole('button', { name: 'Interactive' });
    expect(card).toHaveAttribute('tabindex', '0');
  });

  it('activates on Enter and Space for interactive cards', () => {
    const onClick = vi.fn();
    render(<Card onClick={onClick}>Press</Card>);
    const card = screen.getByRole('button');
    fireEvent.keyDown(card, { key: 'Enter' });
    fireEvent.keyDown(card, { key: ' ' });
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Card onClick={onClick} disabled>
        Nope
      </Card>
    );
    fireEvent.click(screen.getByText('Nope'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as an anchor when href is provided', () => {
    render(<Card href="https://example.com">Visit</Card>);
    const link = screen.getByText('Visit');
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('adds rel="noopener noreferrer" for target=_blank anchors', () => {
    render(
      <Card href="https://example.com" target="_blank">
        Visit
      </Card>
    );
    expect(screen.getByText('Visit')).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders the polymorphic element from the `as` prop', () => {
    render(<Card as="article">Article</Card>);
    expect(screen.getByText('Article').tagName).toBe('ARTICLE');
  });

  it('forwards a ref to the underlying element', () => {
    const ref = vi.fn();
    render(<Card ref={ref}>Ref</Card>);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
