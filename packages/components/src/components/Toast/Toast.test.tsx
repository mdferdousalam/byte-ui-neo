import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Toast, createToast, toast } from './Toast';

describe('Toast', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the message with a polite status role by default', () => {
    render(<Toast message="Saved successfully" />);
    const status = screen.getByRole('status');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('Saved successfully')).toBeInTheDocument();
  });

  it('renders an optional title', () => {
    render(<Toast title="Success" message="All done" />);
    expect(screen.getByRole('heading', { name: 'Success' })).toBeInTheDocument();
    expect(screen.getByText('All done')).toBeInTheDocument();
  });

  it('uses an assertive alert role for error and warning types', () => {
    const { rerender } = render(<Toast type="error" message="Boom" />);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveAttribute('aria-live', 'assertive');

    rerender(<Toast type="warning" message="Careful" />);
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
  });

  it('applies type-specific variant classes', () => {
    render(<Toast type="success" message="Yay" />);
    expect(screen.getByRole('status').className).toContain('bg-green-600');
  });

  it('merges a user className', () => {
    render(<Toast message="Hi" className="custom-x" />);
    expect(screen.getByRole('status').className).toContain('custom-x');
  });

  it('fires onDismiss when the dismiss button is clicked', () => {
    const onDismiss = vi.fn();
    render(<Toast message="Bye" onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('hides the dismiss button when dismissible is false', () => {
    render(<Toast message="No close" dismissible={false} />);
    expect(
      screen.queryByRole('button', { name: 'Dismiss notification' })
    ).not.toBeInTheDocument();
  });

  it('renders action buttons and dismisses after the action runs', () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    render(
      <Toast
        message="Undo?"
        onDismiss={onDismiss}
        actions={[{ label: 'Undo', onClick: onAction }]}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('auto-dismisses after the given duration', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Toast message="Auto" duration={3000} onDismiss={onDismiss} />);

    expect(onDismiss).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(2999);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('does not auto-dismiss when duration is 0', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Toast message="Sticky" duration={0} onDismiss={onDismiss} />);
    act(() => {
      vi.advanceTimersByTime(60000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('clears the auto-dismiss timer on unmount (no dismiss after unmount)', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    const { unmount } = render(<Toast message="Gone" duration={3000} onDismiss={onDismiss} />);
    unmount();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('pauses the auto-dismiss timer on hover and resumes on leave', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Toast message="Hover" duration={3000} onDismiss={onDismiss} />);
    const status = screen.getByRole('status');

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    // Pause while hovered.
    fireEvent.mouseEnter(status);
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(onDismiss).not.toHaveBeenCalled();

    // Resume: a fresh full-duration timer starts on leave.
    fireEvent.mouseLeave(status);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

describe('imperative toast API', () => {
  afterEach(() => {
    // Clear anything mounted into document.body between tests.
    toast.dismissAll();
    document.querySelectorAll('[data-hikma-toaster]').forEach((el) => el.remove());
  });

  it('exposes the expected imperative surface with stable signatures', () => {
    expect(typeof toast.show).toBe('function');
    expect(typeof toast.info).toBe('function');
    expect(typeof toast.success).toBe('function');
    expect(typeof toast.warning).toBe('function');
    expect(typeof toast.error).toBe('function');
    expect(typeof toast.dismiss).toBe('function');
    expect(typeof toast.dismissAll).toBe('function');
    expect(typeof toast.promise).toBe('function');
  });

  it('toast.show returns a string id and uses a provided id', () => {
    const generated = toast.show('Generated');
    expect(typeof generated).toBe('string');

    const explicit = toast.show('Explicit', { id: 'my-id' });
    expect(explicit).toBe('my-id');
  });

  it('createToast enqueues a toast and returns its id', () => {
    const id = createToast({ message: 'Imperative', type: 'success', id: 'created-1' });
    expect(id).toBe('created-1');
  });
});
