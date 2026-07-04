import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Radio } from './Radio';

describe('Radio', () => {
  it('renders a radio input', () => {
    render(<Radio name="opt" value="1" label="Option 1" />);
    const radio = screen.getByRole('radio');
    expect(radio).toBeInTheDocument();
    expect(radio.tagName).toBe('INPUT');
    expect(radio).toHaveAttribute('type', 'radio');
    expect(radio).toHaveAttribute('value', '1');
  });

  it('associates the label with the input', () => {
    render(<Radio name="opt" value="1" label="Option 1" />);
    // getByLabelText resolves the input through the wrapping <label htmlFor>.
    expect(screen.getByLabelText('Option 1')).toBe(screen.getByRole('radio'));
  });

  it('merges a user className onto the container', () => {
    const { container } = render(<Radio name="opt" value="1" className="custom-x" />);
    expect(container.querySelector('.hikma-radio-container')?.className).toContain('custom-x');
  });

  it('fires onChange with the radio value when selected', () => {
    const onChange = vi.fn();
    render(<Radio name="opt" value="a" label="A" onChange={onChange} />);
    const radio = screen.getByRole('radio') as HTMLInputElement;

    expect(radio.checked).toBe(false);
    fireEvent.click(radio);
    expect(radio.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'a');
  });

  it('respects defaultChecked for uncontrolled usage', () => {
    render(<Radio name="opt" value="1" label="Preset" defaultChecked />);
    expect((screen.getByRole('radio') as HTMLInputElement).checked).toBe(true);
  });

  it('keeps only one radio in a group checked at a time', () => {
    render(
      <>
        <Radio name="group" value="1" label="One" />
        <Radio name="group" value="2" label="Two" />
        <Radio name="group" value="3" label="Three" />
      </>
    );
    const [one, two, three] = screen.getAllByRole('radio') as HTMLInputElement[];

    fireEvent.click(one);
    expect(one.checked).toBe(true);
    expect(two.checked).toBe(false);
    expect(three.checked).toBe(false);

    // Native grouping (shared `name`) unchecks the previously selected radio.
    fireEvent.click(three);
    expect(one.checked).toBe(false);
    expect(two.checked).toBe(false);
    expect(three.checked).toBe(true);
  });

  it('moves selection to the next radio in the group with ArrowDown', () => {
    render(
      <>
        <Radio name="nav" value="1" label="One" defaultChecked />
        <Radio name="nav" value="2" label="Two" />
        <Radio name="nav" value="3" label="Three" />
      </>
    );
    const [one, two, three] = screen.getAllByRole('radio') as HTMLInputElement[];

    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowDown' });

    expect(two.checked).toBe(true);
    expect(one.checked).toBe(false);
    expect(three.checked).toBe(false);
    expect(document.activeElement).toBe(two);
  });

  it('wraps to the last radio with ArrowUp from the first', () => {
    render(
      <>
        <Radio name="wrap" value="1" label="One" defaultChecked />
        <Radio name="wrap" value="2" label="Two" />
        <Radio name="wrap" value="3" label="Three" />
      </>
    );
    const [one, , three] = screen.getAllByRole('radio') as HTMLInputElement[];

    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowUp' });

    expect(three.checked).toBe(true);
    expect(document.activeElement).toBe(three);
  });

  it('skips disabled radios during arrow navigation', () => {
    render(
      <>
        <Radio name="skip" value="1" label="One" defaultChecked />
        <Radio name="skip" value="2" label="Two" disabled />
        <Radio name="skip" value="3" label="Three" />
      </>
    );
    const [one, two, three] = screen.getAllByRole('radio') as HTMLInputElement[];

    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowDown' });

    expect(two.checked).toBe(false);
    expect(three.checked).toBe(true);
    expect(document.activeElement).toBe(three);
  });

  it('marks the input disabled so the browser blocks interaction', () => {
    render(<Radio name="opt" value="1" label="Nope" disabled />);
    const radio = screen.getByRole('radio');
    expect(radio).toBeDisabled();
    expect(radio).toHaveAttribute('disabled');
  });

  it('marks the input invalid and shows an error message', () => {
    render(<Radio name="opt" value="1" label="I agree" errorMessage="Required field" />);
    const radio = screen.getByRole('radio');
    expect(radio).toHaveAttribute('aria-invalid', 'true');
    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('Required field');
    expect(radio).toHaveAttribute('aria-describedby', error.id);
  });

  it('renders helper text linked via aria-describedby', () => {
    render(<Radio name="opt" value="1" label="Pick" helperText="Choose one option" />);
    const radio = screen.getByRole('radio');
    const helper = screen.getByText('Choose one option');
    expect(radio).toHaveAttribute('aria-describedby', helper.id);
  });

  it('applies the requested size classes to the visual', () => {
    const { container } = render(<Radio name="opt" value="1" label="Large" size="lg" />);
    expect(container.innerHTML).toContain('h-6 w-6');
  });

  it('renders a required indicator', () => {
    render(<Radio name="opt" value="1" label="Terms" required />);
    expect(screen.getByRole('radio')).toBeRequired();
    expect(screen.getByLabelText('required')).toHaveTextContent('*');
  });

  it('forwards a ref to the underlying input element', () => {
    const ref = vi.fn();
    render(<Radio ref={ref} name="opt" value="1" label="Ref" />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});
