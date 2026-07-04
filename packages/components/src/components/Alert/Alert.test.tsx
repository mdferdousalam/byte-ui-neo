import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders with role alert and its message', () => {
    render(<Alert message="Something happened" />);
    const alert = screen.getByRole('alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Something happened');
  });

  it('renders the title when provided', () => {
    render(<Alert title="Heads up" message="Details here" />);
    expect(screen.getByRole('heading', { name: 'Heads up' })).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Details here');
  });

  it('applies the info variant classes by default', () => {
    render(<Alert message="Info" />);
    expect(screen.getByRole('alert').className).toContain('bg-blue-50');
  });

  it('applies the error variant classes', () => {
    render(<Alert type="error" message="Boom" />);
    expect(screen.getByRole('alert').className).toContain('bg-red-50');
  });

  it('merges a user className', () => {
    render(<Alert message="Hi" className="custom-x" />);
    expect(screen.getByRole('alert').className).toContain('custom-x');
  });

  it('renders an icon by default and hides it when showIcon is false', () => {
    const { container, rerender } = render(<Alert message="Icon test" />);
    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(<Alert message="Icon test" showIcon={false} />);
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('renders a dismiss button that calls onDismiss when dismissible', () => {
    const onDismiss = vi.fn();
    render(<Alert message="Closable" dismissible onDismiss={onDismiss} />);
    const dismiss = screen.getByRole('button', { name: 'Dismiss alert' });
    expect(dismiss).toBeInTheDocument();
    fireEvent.click(dismiss);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('does not render a dismiss button when not dismissible', () => {
    render(<Alert message="Not closable" />);
    expect(screen.queryByRole('button', { name: 'Dismiss alert' })).not.toBeInTheDocument();
  });

  it('renders action buttons and fires their handlers', () => {
    const onRetry = vi.fn();
    const onCancel = vi.fn();
    render(
      <Alert
        message="With actions"
        actions={[
          { label: 'Retry', onClick: onRetry, variant: 'primary' },
          { label: 'Cancel', onClick: onCancel },
        ]}
      />
    );

    const retry = screen.getByRole('button', { name: 'Retry' });
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    expect(retry).toBeInTheDocument();
    expect(cancel).toBeInTheDocument();

    fireEvent.click(retry);
    fireEvent.click(cancel);
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('forwards a ref to the underlying element', () => {
    const ref = vi.fn();
    render(<Alert ref={ref} message="Ref" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });
});
