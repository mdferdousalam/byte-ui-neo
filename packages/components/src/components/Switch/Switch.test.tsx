import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders a switch input', () => {
    render(<Switch label="Enable notifications" />);
    const toggle = screen.getByRole('switch');
    expect(toggle).toBeInTheDocument();
    expect(toggle.tagName).toBe('INPUT');
    expect(toggle).toHaveAttribute('type', 'checkbox');
  });

  it('exposes checked state via aria-checked', () => {
    render(<Switch label="Dark mode" defaultChecked />);
    // A checkbox with role="switch" surfaces its checked state to the a11y tree.
    expect(screen.getByRole('switch', { checked: true })).toBeInTheDocument();
  });

  it('associates the label with the input', () => {
    render(<Switch label="Enable notifications" />);
    // getByLabelText resolves the input through the wrapping <label htmlFor>.
    expect(screen.getByLabelText('Enable notifications')).toBe(screen.getByRole('switch'));
  });

  it('merges a user className onto the container', () => {
    const { container } = render(<Switch className="custom-x" />);
    expect(container.querySelector('.hikma-switch-container')?.className).toContain('custom-x');
  });

  it('fires onChange with the new checked value and flips checked', () => {
    const onChange = vi.fn();
    render(<Switch label="Toggle" onChange={onChange} />);
    const toggle = screen.getByRole('switch') as HTMLInputElement;

    expect(toggle.checked).toBe(false);
    fireEvent.click(toggle);
    expect(toggle.checked).toBe(true);
    expect(screen.getByRole('switch', { checked: true })).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
  });

  it('respects defaultChecked for uncontrolled usage', () => {
    render(<Switch label="Preset" defaultChecked />);
    expect((screen.getByRole('switch') as HTMLInputElement).checked).toBe(true);
  });

  it('marks the input disabled so the browser blocks interaction', () => {
    render(<Switch label="Nope" disabled />);
    const toggle = screen.getByRole('switch') as HTMLInputElement;
    // The native `disabled` attribute is the mechanism that blocks interaction.
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveAttribute('disabled');
  });

  it('marks the input invalid and shows an error message', () => {
    render(<Switch label="Accept terms" errorMessage="Required field" />);
    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-invalid', 'true');
    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('Required field');
    expect(toggle).toHaveAttribute('aria-describedby', error.id);
  });

  it('renders helper text linked via aria-describedby', () => {
    render(<Switch label="Notifications" helperText="Weekly digest emails" />);
    const toggle = screen.getByRole('switch');
    const helper = screen.getByText('Weekly digest emails');
    expect(toggle).toHaveAttribute('aria-describedby', helper.id);
  });

  it('renders on/off labels inside the track when showLabels is set', () => {
    render(<Switch label="Feature flag" showLabels onLabel="YES" offLabel="NO" />);
    expect(screen.getByText('YES')).toBeInTheDocument();
    expect(screen.getByText('NO')).toBeInTheDocument();
  });

  it('applies the requested size classes to the track', () => {
    const { container } = render(<Switch label="Large" size="lg" />);
    expect(container.innerHTML).toContain('h-7 w-14');
  });

  it('renders the label before the input when labelPosition is start', () => {
    render(<Switch label="Before" labelPosition="start" />);
    const labelWrapper = screen.getByText('Before').closest('label');
    const input = screen.getByRole('switch');
    expect(labelWrapper).not.toBeNull();
    // The label text node precedes the input in DOM order.
    expect(
      labelWrapper!.compareDocumentPosition(input) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(screen.getByText('Before')).toBeInTheDocument();
  });

  it('forwards a ref to the underlying input element', () => {
    const ref = vi.fn();
    render(<Switch ref={ref} label="Ref" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
