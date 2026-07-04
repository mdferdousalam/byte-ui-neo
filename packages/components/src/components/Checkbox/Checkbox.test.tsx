import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('renders a checkbox input', () => {
    render(<Checkbox label="Accept terms" />);
    const box = screen.getByRole('checkbox');
    expect(box).toBeInTheDocument();
    expect(box.tagName).toBe('INPUT');
    expect(box).toHaveAttribute('type', 'checkbox');
  });

  it('associates the label with the input', () => {
    render(<Checkbox label="Accept terms" />);
    // getByLabelText resolves the input through the wrapping <label htmlFor>.
    expect(screen.getByLabelText('Accept terms')).toBe(screen.getByRole('checkbox'));
  });

  it('merges a user className onto the container', () => {
    const { container } = render(<Checkbox className="custom-x" />);
    expect(container.querySelector('.hikma-checkbox-container')?.className).toContain('custom-x');
  });

  it('fires onChange with the new checked value and flips checked', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Toggle" onChange={onChange} />);
    const box = screen.getByRole('checkbox') as HTMLInputElement;

    expect(box.checked).toBe(false);
    fireEvent.click(box);
    expect(box.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
  });

  it('respects defaultChecked for uncontrolled usage', () => {
    render(<Checkbox label="Preset" defaultChecked />);
    expect((screen.getByRole('checkbox') as HTMLInputElement).checked).toBe(true);
  });

  it('sets the indeterminate DOM property', () => {
    render(<Checkbox label="Select all" indeterminate />);
    expect((screen.getByRole('checkbox') as HTMLInputElement).indeterminate).toBe(true);
  });

  it('clears indeterminate when the prop is false', () => {
    const { rerender } = render(<Checkbox label="Select all" indeterminate />);
    expect((screen.getByRole('checkbox') as HTMLInputElement).indeterminate).toBe(true);
    rerender(<Checkbox label="Select all" indeterminate={false} />);
    expect((screen.getByRole('checkbox') as HTMLInputElement).indeterminate).toBe(false);
  });

  it('marks the input disabled so the browser blocks interaction', () => {
    render(<Checkbox label="Nope" disabled />);
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    // The native `disabled` attribute is the mechanism that blocks interaction;
    // jsdom does not enforce it for synthetic clicks, so we assert the attribute.
    expect(box).toBeDisabled();
    expect(box).toHaveAttribute('disabled');
  });

  it('marks the input invalid and shows an error message', () => {
    render(<Checkbox label="I agree" errorMessage="Required field" />);
    const box = screen.getByRole('checkbox');
    expect(box).toHaveAttribute('aria-invalid', 'true');
    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('Required field');
    expect(box).toHaveAttribute('aria-describedby', error.id);
  });

  it('renders helper text linked via aria-describedby', () => {
    render(<Checkbox label="Newsletter" helperText="We send weekly digests" />);
    const box = screen.getByRole('checkbox');
    const helper = screen.getByText('We send weekly digests');
    expect(box).toHaveAttribute('aria-describedby', helper.id);
  });

  it('applies the requested size classes to the visual', () => {
    const { container } = render(<Checkbox label="Large" size="lg" />);
    // The custom visual sits right after the sr-only input.
    expect(container.innerHTML).toContain('h-6 w-6');
  });

  it('forwards a ref to the underlying input element', () => {
    const ref = vi.fn();
    render(<Checkbox ref={ref} label="Ref" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
