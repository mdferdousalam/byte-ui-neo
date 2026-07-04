import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Select, type SelectOption } from './Select';

const options: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true },
];

describe('Select', () => {
  it('renders a combobox trigger showing the placeholder', () => {
    render(<Select options={options} placeholder="Pick a fruit" />);
    const trigger = screen.getByRole('combobox');
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveTextContent('Pick a fruit');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the listbox with options when the trigger is clicked', () => {
    render(<Select options={options} />);
    const trigger = screen.getByRole('combobox');

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    fireEvent.click(trigger);

    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const opts = within(listbox).getAllByRole('option');
    expect(opts).toHaveLength(3);
    expect(opts[0]).toHaveTextContent('Apple');
  });

  it('selecting an option updates the value, fires onChange, and closes', () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: 'Banana' }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][1]).toBe('banana');

    // Closes after single selection.
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    // Trigger reflects the selected label.
    expect(screen.getByRole('combobox')).toHaveTextContent('Banana');
  });

  it('reflects a controlled value on the trigger', () => {
    render(<Select options={options} value="apple" onChange={() => {}} />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Apple');
  });

  it('closes the listbox when Escape is pressed', () => {
    render(<Select options={options} />);
    fireEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
  });

  it('does not select a disabled option', () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    const disabledOption = screen.getByRole('option', { name: 'Cherry' });
    expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(disabledOption);

    expect(onChange).not.toHaveBeenCalled();
    // Listbox stays open because nothing was selected.
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('supports multiple selection without closing', () => {
    const onChange = vi.fn();
    render(<Select options={options} multiple onChange={onChange} />);

    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', { name: 'Apple' }));
    fireEvent.click(screen.getByRole('option', { name: 'Banana' }));

    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange.mock.calls[1][1]).toEqual(['apple', 'banana']);
    // Stays open for multi-select.
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('does not open when disabled', () => {
    render(<Select options={options} disabled />);
    const trigger = screen.getByRole('combobox');
    expect(trigger).toBeDisabled();
    fireEvent.click(trigger);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('filters options when searchable', () => {
    render(<Select options={options} searchable />);
    fireEvent.click(screen.getByRole('combobox'));

    const search = screen.getByPlaceholderText('Search...');
    fireEvent.change(search, { target: { value: 'ban' } });

    const opts = screen.getAllByRole('option');
    expect(opts).toHaveLength(1);
    expect(opts[0]).toHaveTextContent('Banana');
  });

  it('renders label, helper text, and error message', () => {
    const { rerender } = render(
      <Select options={options} label="Fruit" helperText="Choose one" />
    );
    expect(screen.getByText('Fruit')).toBeInTheDocument();
    expect(screen.getByText('Choose one')).toBeInTheDocument();

    rerender(<Select options={options} label="Fruit" errorMessage="Required" />);
    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('Required');
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('forwards a ref to the trigger button', () => {
    const ref = vi.fn();
    render(<Select options={options} ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });
});
