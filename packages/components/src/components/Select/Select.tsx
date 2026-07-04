/**
 * Select Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * A custom dropdown select built from a button trigger and a listbox popup.
 *
 * Features:
 * - WCAG AA compliant (combobox trigger + listbox with option roles, active-descendant)
 * - Single and multi-select support
 * - Search/filter functionality
 * - Keyboard navigation (Arrows, Home/End, Enter, Escape) that skips disabled options
 * - Controlled (`value`) and uncontrolled (`defaultValue`) usage
 * - Custom descriptions per option
 * - Error/validation states, label, helper text
 *
 * @example
 * ```tsx
 * // Basic select
 * <Select
 *   options={[
 *     { value: '1', label: 'Option 1' },
 *     { value: '2', label: 'Option 2' },
 *     { value: '3', label: 'Option 3' }
 *   ]}
 * />
 *
 * // Controlled select
 * const [value, setValue] = useState('');
 * <Select
 *   label="Choose option"
 *   options={options}
 *   value={value}
 *   onChange={(e, value) => setValue(value as string)}
 * />
 *
 * // With search
 * <Select
 *   label="Search countries"
 *   options={countries}
 *   searchable
 *   searchPlaceholder="Type to search..."
 * />
 *
 * // Multi-select
 * const [values, setValues] = useState<string[]>([]);
 * <Select
 *   label="Select multiple"
 *   options={options}
 *   multiple
 *   value={values}
 *   onChange={(e, value) => setValues(value as string[])}
 * />
 *
 * // With error
 * <Select label="Required field" options={options} required errorMessage={errors.field} />
 *
 * // Different sizes
 * <Select options={options} size="sm" />
 * ```
 */

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn } from '@hikmaui/core';
import { KEYS } from '../../core/accessibility';
import { useClickOutside, useEscapeKey } from '../../lib/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface SelectOption {
  /** Option value */
  value: string;
  /** Option label (displayed text) */
  label: string;
  /** Whether option is disabled */
  disabled?: boolean;
  /** Optional description */
  description?: string;
}

export interface SelectProps extends BaseComponentProps {
  /** Select name attribute */
  name?: string;
  /** Available options */
  options: SelectOption[];
  /** Selected value(s) — controlled */
  value?: string | string[];
  /** Default selected value(s) — uncontrolled */
  defaultValue?: string | string[];
  /** Allow multiple selections */
  multiple?: boolean;
  /** Enable search/filter */
  searchable?: boolean;
  /** Search placeholder text */
  searchPlaceholder?: string;
  /** Placeholder text when nothing selected */
  placeholder?: string;
  /** Whether select is required */
  required?: boolean;
  /**
   * Change handler.
   * The event is a synthetic change event on the hidden native <select>.
   */
  onChange?: (event: ChangeEvent<HTMLSelectElement>, value: string | string[]) => void;
  /** Label text */
  label?: string;
  /** Helper text */
  helperText?: string;
  /** Error message */
  errorMessage?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<SelectProps['size']>, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-11 px-4 text-lg',
};

/** Normalize a value/defaultValue prop into a Set of selected values. */
function toValueSet(value: string | string[] | undefined): Set<string> {
  if (Array.isArray(value)) return new Set(value);
  if (value) return new Set([value]);
  return new Set();
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  function Select(props, ref) {
    const {
      name,
      options,
      value: controlledValue,
      defaultValue,
      multiple = false,
      searchable = false,
      searchPlaceholder = 'Search...',
      placeholder = 'Select...',
      required = false,
      onChange,
      label,
      helperText,
      errorMessage,
      size = 'md',
      className,
      id,
      disabled = false,
      ariaLabel,
      ariaDescribedBy,
      dataTestId,
    } = props;

    const generatedId = useId();
    const baseId = id ?? `hikma-select-${generatedId}`;
    const listboxId = `${baseId}-listbox`;
    const helperId = `${baseId}-helper`;

    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState<Set<string>>(
      () => toValueSet(defaultValue)
    );
    const selectedValues = useMemo(
      () => (isControlled ? toValueSet(controlledValue) : uncontrolledValue),
      [isControlled, controlledValue, uncontrolledValue]
    );

    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [query, setQuery] = useState('');

    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
    const nativeSelectRef = useRef<HTMLSelectElement>(null);

    // Expose the trigger button through the forwarded ref.
    useEffect(() => {
      if (typeof ref === 'function') ref(buttonRef.current);
      else if (ref) ref.current = buttonRef.current;
    }, [ref]);

    const filteredOptions = useMemo(() => {
      if (!searchable || !query) return options;
      const q = query.toLowerCase();
      return options.filter(
        (option) =>
          option.label.toLowerCase().includes(q) ||
          option.description?.toLowerCase().includes(q)
      );
    }, [options, searchable, query]);

    const displayText = useMemo(() => {
      if (selectedValues.size === 0) return '';
      const selected = options.filter((opt) => selectedValues.has(opt.value));
      if (multiple) return selected.map((opt) => opt.label).join(', ');
      return selected[0]?.label ?? '';
    }, [options, selectedValues, multiple]);

    const currentValue = useCallback(
      (values: Set<string>): string | string[] =>
        multiple ? Array.from(values) : (Array.from(values)[0] ?? ''),
      [multiple]
    );

    const close = useCallback(() => {
      setIsOpen(false);
      setActiveIndex(-1);
      setQuery('');
    }, []);

    // Close on outside click / Escape while open.
    useClickOutside(containerRef, close, isOpen);
    useEscapeKey(() => {
      close();
      buttonRef.current?.focus();
    }, isOpen);

    const open = useCallback(() => {
      if (disabled) return;
      setIsOpen(true);
    }, [disabled]);

    // When opening, focus the search input (if searchable) and reset the active
    // option to the first selected one (or the first enabled option).
    useEffect(() => {
      if (!isOpen) return;
      if (searchable) {
        searchInputRef.current?.focus();
      }
    }, [isOpen, searchable]);

    // Keep the active option scrolled into view.
    useEffect(() => {
      if (!isOpen || activeIndex < 0) return;
      optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
    }, [isOpen, activeIndex]);

    const firstEnabledIndex = useCallback(() => {
      return filteredOptions.findIndex((opt) => !opt.disabled);
    }, [filteredOptions]);

    const lastEnabledIndex = useCallback(() => {
      for (let i = filteredOptions.length - 1; i >= 0; i -= 1) {
        if (!filteredOptions[i]?.disabled) return i;
      }
      return -1;
    }, [filteredOptions]);

    const nextEnabledIndex = useCallback(
      (from: number, direction: number) => {
        const total = filteredOptions.length;
        if (total === 0) return -1;
        let next = from;
        for (let i = 0; i < total; i += 1) {
          next = (next + direction + total) % total;
          if (!filteredOptions[next]?.disabled) return next;
        }
        return from;
      },
      [filteredOptions]
    );

    const commit = useCallback(
      (nextValues: Set<string>) => {
        if (!isControlled) {
          setUncontrolledValue(nextValues);
        }
        if (onChange) {
          // Synthesize a change event carrying the value on the hidden native
          // <select>, so consumers relying on `event.target.value` still work.
          const target = nativeSelectRef.current;
          const value = currentValue(nextValues);
          if (target) {
            target.value = Array.isArray(value) ? (value[0] ?? '') : value;
          }
          const event = {
            target,
            currentTarget: target,
            type: 'change',
          } as unknown as ChangeEvent<HTMLSelectElement>;
          onChange(event, value);
        }
      },
      [isControlled, onChange, currentValue]
    );

    const selectOption = useCallback(
      (option: SelectOption) => {
        if (option.disabled) return;

        const next = new Set(selectedValues);
        if (multiple) {
          if (next.has(option.value)) next.delete(option.value);
          else next.add(option.value);
        } else {
          next.clear();
          next.add(option.value);
        }

        commit(next);

        if (!multiple) {
          close();
          buttonRef.current?.focus();
        }
      },
      [selectedValues, multiple, commit, close]
    );

    const toggle = useCallback(() => {
      if (disabled) return;
      if (isOpen) close();
      else open();
    }, [disabled, isOpen, close, open]);

    const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
      switch (event.key) {
        case KEYS.ENTER:
        case KEYS.SPACE:
        case KEYS.ARROW_DOWN:
          event.preventDefault();
          if (!isOpen) {
            open();
            setActiveIndex(firstEnabledIndex());
          } else {
            setActiveIndex((prev) => nextEnabledIndex(prev, 1));
          }
          break;
        case KEYS.ARROW_UP:
          event.preventDefault();
          if (!isOpen) {
            open();
            setActiveIndex(lastEnabledIndex());
          } else {
            setActiveIndex((prev) => nextEnabledIndex(prev, -1));
          }
          break;
        default:
          break;
      }
    };

    // Keyboard navigation while the listbox is open. Shared by the trigger
    // (when not searchable) and the search input (when searchable).
    const handleListNavigation = (
      event: ReactKeyboardEvent<HTMLElement>
    ) => {
      switch (event.key) {
        case KEYS.ARROW_DOWN:
          event.preventDefault();
          setActiveIndex((prev) =>
            prev < 0 ? firstEnabledIndex() : nextEnabledIndex(prev, 1)
          );
          break;
        case KEYS.ARROW_UP:
          event.preventDefault();
          setActiveIndex((prev) =>
            prev < 0 ? lastEnabledIndex() : nextEnabledIndex(prev, -1)
          );
          break;
        case KEYS.HOME:
          event.preventDefault();
          setActiveIndex(firstEnabledIndex());
          break;
        case KEYS.END:
          event.preventDefault();
          setActiveIndex(lastEnabledIndex());
          break;
        case KEYS.ENTER:
          event.preventDefault();
          if (activeIndex >= 0) {
            const option = filteredOptions[activeIndex];
            if (option) selectOption(option);
          }
          break;
        default:
          break;
      }
    };

    const describedBy =
      ariaDescribedBy ?? (helperText || errorMessage ? helperId : undefined);

    const activeOption =
      activeIndex >= 0 ? filteredOptions[activeIndex] : undefined;
    const activeDescendant = activeOption
      ? `${baseId}-option-${activeOption.value}`
      : undefined;

    optionRefs.current = [];

    return (
      <div
        ref={containerRef}
        className={cn('hikma-select-container relative w-full', className)}
        data-testid={dataTestId}
      >
        {/* Hidden native select mirrors the value for forms and change events. */}
        <select
          ref={nativeSelectRef}
          name={name}
          multiple={multiple}
          required={required}
          disabled={disabled}
          value={multiple ? Array.from(selectedValues) : (Array.from(selectedValues)[0] ?? '')}
          aria-hidden="true"
          tabIndex={-1}
          className="sr-only"
          // Value is driven by the custom UI; onChange is a no-op to satisfy React.
          onChange={() => {}}
        >
          <option value="" />
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {label && (
          <label
            htmlFor={baseId}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {label}
            {required && (
              <span className="text-red-500 ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        <button
          ref={buttonRef}
          type="button"
          id={baseId}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={isOpen ? activeDescendant : undefined}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={errorMessage ? true : undefined}
          disabled={disabled}
          className={cn(
            'flex items-center justify-between w-full rounded-md border-2 transition-colors',
            SIZE_CLASSES[size],
            'border-gray-300 bg-white text-gray-900',
            'hover:border-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2',
            disabled && 'opacity-50 cursor-not-allowed bg-gray-100',
            errorMessage && 'border-red-500 focus:ring-red-600'
          )}
          onClick={toggle}
          onKeyDown={handleTriggerKeyDown}
        >
          <span className={cn('truncate', !displayText && 'text-gray-400')}>
            {displayText || placeholder}
          </span>
          <svg
            className={cn(
              'h-5 w-5 text-gray-400 transition-transform',
              isOpen && 'rotate-180'
            )}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg border border-gray-200">
            {searchable && (
              <div className="p-2 border-b border-gray-200">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  placeholder={searchPlaceholder}
                  className={cn(
                    'w-full px-3 py-2 border border-gray-300 rounded-md',
                    'focus:outline-none focus:ring-2 focus:ring-blue-600'
                  )}
                  aria-controls={listboxId}
                  aria-activedescendant={activeDescendant}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(-1);
                  }}
                  onKeyDown={handleListNavigation}
                />
              </div>
            )}

            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              aria-label={ariaLabel ?? label}
              tabIndex={searchable ? -1 : 0}
              className="max-h-60 overflow-auto py-1 focus:outline-none"
              onKeyDown={searchable ? undefined : handleListNavigation}
            >
              {filteredOptions.length === 0 ? (
                <li className="px-3 py-2 text-sm text-gray-500">
                  No options found
                </li>
              ) : (
                filteredOptions.map((option, index) => {
                  const isSelected = selectedValues.has(option.value);
                  const isActive = index === activeIndex;
                  return (
                    <li
                      key={option.value}
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      id={`${baseId}-option-${option.value}`}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={option.disabled || undefined}
                      className={cn(
                        'px-3 py-2 cursor-pointer select-none',
                        'hover:bg-blue-50',
                        isSelected && 'bg-blue-100 text-blue-900',
                        option.disabled && 'opacity-50 cursor-not-allowed',
                        isActive && 'bg-gray-100'
                      )}
                      onMouseEnter={() => {
                        if (!option.disabled) setActiveIndex(index);
                      }}
                      onClick={() => selectOption(option)}
                    >
                      <div>
                        <span className="block text-sm font-medium">
                          {option.label}
                        </span>
                        {option.description && (
                          <span className="block text-xs text-gray-500 mt-1">
                            {option.description}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}

        {(helperText || errorMessage) && (
          <p
            id={helperId}
            role={errorMessage ? 'alert' : undefined}
            className={
              errorMessage
                ? 'mt-1 text-sm text-red-600'
                : 'mt-1 text-sm text-gray-500'
            }
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
