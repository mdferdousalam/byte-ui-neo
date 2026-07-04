import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from './Input';

describe('Input', () => {
  it('renders a textbox by default', () => {
    render(<Input />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('applies the default variant classes', () => {
    render(<Input />);
    expect(screen.getByRole('textbox').className).toContain('border-gray-300');
  });

  it('applies the success variant classes', () => {
    render(<Input variant="success" />);
    expect(screen.getByRole('textbox').className).toContain('border-green-500');
  });

  it('merges a user className', () => {
    render(<Input className="custom-x" />);
    expect(screen.getByRole('textbox').className).toContain('custom-x');
  });

  it('associates the label with the input', () => {
    render(<Input label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('INPUT');
  });

  it('fires onChange with the event and current value when typing', () => {
    const onChange = vi.fn();
    render(<Input onChange={onChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'hello' } });
    expect(onChange).toHaveBeenCalledTimes(1);
    const [event, value] = onChange.mock.calls[0];
    expect(value).toBe('hello');
    expect(event.target).toBe(input);
  });

  it('sets aria-invalid and wires aria-describedby to the error text in the error state', () => {
    render(<Input label="Email" errorMessage="Required field" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Required field');
    expect(alert.id).toBe(describedBy);
    expect(input.className).toContain('border-red-500');
  });

  it('renders helper text and links it via aria-describedby without aria-invalid', () => {
    render(<Input label="Bio" helperText="Tell us about yourself" />);
    const input = screen.getByRole('textbox');
    expect(input).not.toHaveAttribute('aria-invalid');

    const helper = screen.getByText('Tell us about yourself');
    expect(input.getAttribute('aria-describedby')).toBe(helper.id);
  });

  it('marks a required input and shows the required indicator', () => {
    render(<Input label="Name" required />);
    const input = screen.getByRole('textbox');
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText('required')).toHaveTextContent('*');
  });

  it('disables the input when disabled', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('renders start and end icons', () => {
    render(
      <Input iconStart={<span data-testid="s" />} iconEnd={<span data-testid="e" />} />
    );
    expect(screen.getByTestId('s')).toBeInTheDocument();
    expect(screen.getByTestId('e')).toBeInTheDocument();
    expect(screen.getByRole('textbox').className).toContain('pl-10');
    expect(screen.getByRole('textbox').className).toContain('pr-10');
  });

  it('forwards a ref to the underlying input element', () => {
    const ref = vi.fn();
    render(<Input ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });

  it('mounts and unmounts cleanly', () => {
    const { unmount } = render(<Input label="Email" helperText="hint" />);
    expect(() => unmount()).not.toThrow();
  });
});
