/**
 * Checkbox Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (accessible role, aria-checked/aria-invalid)
 * - Indeterminate state support (via DOM property)
 * - Controlled and uncontrolled usage
 * - Error/validation states with helper/error text
 * - Keyboard navigation (native input handles Space to toggle)
 * - Label support with positioning (start/end)
 * - Size variants (sm, md, lg)
 *
 * @example
 * ```tsx
 * // Basic checkbox
 * <Checkbox label="Accept terms" />
 *
 * // Controlled checkbox
 * const [checked, setChecked] = useState(false);
 * <Checkbox
 *   label="Subscribe"
 *   checked={checked}
 *   onChange={(e, checked) => setChecked(checked)}
 * />
 *
 * // Indeterminate checkbox (for "select all")
 * <Checkbox
 *   label="Select all"
 *   indeterminate={someChecked && !allChecked}
 *   checked={allChecked}
 * />
 *
 * // With error
 * <Checkbox label="I agree" required errorMessage={errors.agree} />
 *
 * // Different sizes
 * <Checkbox label="Small" size="sm" />
 * <Checkbox label="Large" size="lg" />
 * ```
 */

import React, {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
} from 'react';
import { cn, cva } from '@hikmaui/core';
import { ARIA_ROLES } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface CheckboxProps extends BaseComponentProps {
  /** Checkbox name attribute */
  name?: string;
  /** Checkbox value */
  value?: string;
  /** Whether checkbox is checked (controlled) */
  checked?: boolean;
  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;
  /** Indeterminate state (for "select all" checkboxes) */
  indeterminate?: boolean;
  /** Whether checkbox is required */
  required?: boolean;
  /** Change handler (React event) */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /** Label text */
  label?: string;
  /** Label position */
  labelPosition?: 'start' | 'end';
  /** Helper text */
  helperText?: string;
  /** Error message */
  errorMessage?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

/** Size classes for the custom checkbox visual. */
const checkboxVisual = cva({
  base: 'flex items-center justify-center rounded border-2 transition-all border-gray-300 bg-white peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2 peer-hover:border-blue-500',
  variants: {
    size: {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(props, ref) {
    const {
      name,
      value,
      checked,
      defaultChecked,
      indeterminate = false,
      required = false,
      onChange,
      label,
      labelPosition = 'end',
      helperText,
      errorMessage,
      size = 'md',
      disabled = false,
      className,
      id,
      ariaLabel,
      ariaDescribedBy,
      dataTestId,
    } = props;

    const inputRef = useRef<HTMLInputElement>(null);
    // Expose the input node through the forwarded ref while keeping our own.
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hasError = Boolean(errorMessage);
    const describedById = helperText || errorMessage ? `${inputId}-description` : undefined;

    // `indeterminate` is a DOM property, not an attribute — set it imperatively.
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate, checked, defaultChecked]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event, event.target.checked);
    };

    const labelText = label ? (
      <span className="text-sm font-medium text-gray-700">
        {label}
        {required && (
          <span className="text-red-500 ml-1" aria-label="required">
            *
          </span>
        )}
      </span>
    ) : null;

    const visual = (
      <span
        aria-hidden="true"
        className={cn(
          checkboxVisual({ size }),
          disabled && 'bg-gray-100',
          hasError && 'border-red-500 peer-checked:border-red-600 peer-checked:bg-red-600'
        )}
      >
        {/* Checkmark (shown when checked) */}
        <svg
          className="h-full w-full text-white hidden peer-checked:block"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z"
            fill="currentColor"
          />
        </svg>
        {/* Indeterminate dash (shown when indeterminate) */}
        <svg
          className={cn('h-full w-full text-white', indeterminate ? 'block' : 'hidden')}
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M4 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );

    return (
      <div className={cn('hikma-checkbox-container', className)} data-testid={dataTestId}>
        <label
          htmlFor={inputId}
          className={cn(
            'inline-flex items-center gap-2 cursor-pointer select-none',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          {labelPosition === 'start' && labelText}
          <input
            ref={inputRef}
            type="checkbox"
            id={inputId}
            name={name ?? inputId}
            value={value}
            className="sr-only peer"
            role={ARIA_ROLES.checkbox}
            checked={checked}
            defaultChecked={checked === undefined ? defaultChecked : undefined}
            disabled={disabled}
            required={required}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy ?? describedById}
            aria-invalid={hasError || undefined}
            onChange={handleChange}
          />
          {visual}
          {labelPosition !== 'start' && labelText}
        </label>

        {(helperText || errorMessage) && (
          <p
            id={describedById}
            role={hasError ? 'alert' : undefined}
            className={cn('mt-1 text-sm', hasError ? 'text-red-600' : 'text-gray-500')}
          >
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
