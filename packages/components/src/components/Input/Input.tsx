/**
 * Input Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (label association, aria-invalid, aria-describedby)
 * - All HTML5 input types
 * - Start/end icon support (React nodes)
 * - Validation states (default / error / success) via the shared `inputVariants` (cva)
 * - Helper text and error messages (error overrides helper)
 * - Disabled and readonly states
 *
 * @example
 * ```tsx
 * <Input label="Username" placeholder="Enter username" />
 * <Input type="email" label="Email" required errorMessage={errors.email} />
 * <Input type="password" label="Password" iconStart={<LockIcon />} />
 * <Input label="Bio" helperText="Tell us about yourself" maxLength={200} />
 * ```
 */

import React, {
  forwardRef,
  useId,
  type ChangeEvent,
  type FocusEvent as ReactFocusEvent,
} from 'react';
import { cn } from '@hikmaui/core';
import { inputVariants, type InputVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export interface InputProps extends BaseComponentProps, InputVariants {
  /** Input type */
  type?:
    | 'text'
    | 'email'
    | 'password'
    | 'search'
    | 'tel'
    | 'url'
    | 'number'
    | 'date'
    | 'time'
    | 'datetime-local';

  /** Input name attribute */
  name?: string;

  /** Input value (controlled) */
  value?: string | number;

  /** Default value (uncontrolled) */
  defaultValue?: string | number;

  /** Placeholder text */
  placeholder?: string;

  /** Whether input is required */
  required?: boolean;

  /** Whether input is readonly */
  readonly?: boolean;

  /** Min value (for number/date inputs) */
  min?: string | number;

  /** Max value (for number/date inputs) */
  max?: string | number;

  /** Step value (for number inputs) */
  step?: string | number;

  /** Max length */
  maxLength?: number;

  /** Pattern for validation */
  pattern?: string;

  /** Autocomplete attribute */
  autocomplete?: string;

  /** Change handler — receives the React event and the current value. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;

  /** Focus handler (React event) */
  onFocus?: (event: ReactFocusEvent<HTMLInputElement>) => void;

  /** Blur handler (React event) */
  onBlur?: (event: ReactFocusEvent<HTMLInputElement>) => void;

  /** Icon rendered inside the input (start position). */
  iconStart?: React.ReactNode;

  /** Icon rendered inside the input (end position). */
  iconEnd?: React.ReactNode;

  /** Helper text below the input. */
  helperText?: string;

  /** Error message (overrides helperText and forces the error variant). */
  errorMessage?: string;

  /** Label text. */
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(props, ref) {
  const {
    type = 'text',
    name,
    value,
    defaultValue,
    placeholder,
    required = false,
    readonly = false,
    min,
    max,
    step,
    maxLength,
    pattern,
    autocomplete,
    onChange,
    onFocus,
    onBlur,
    iconStart,
    iconEnd,
    helperText,
    errorMessage,
    label,
    variant = 'default',
    size = 'md',
    disabled = false,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const generatedId = useId();
  const inputId = id ?? `input-${generatedId}`;
  const labelId = `${inputId}-label`;
  const helperId = `${inputId}-helper`;

  const hasError = Boolean(errorMessage);
  const hasHelper = Boolean(helperText || errorMessage);

  // Error message always forces the error variant.
  const resolvedVariant = hasError ? 'error' : variant;

  const inputClasses = cn(
    inputVariants({ variant: resolvedVariant, size }),
    iconStart && 'pl-10',
    iconEnd && 'pr-10',
    className
  );

  const describedBy = cn(ariaDescribedBy, hasHelper && helperId) || undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event, event.currentTarget.value);
  };

  return (
    <div className="hikma-input-container w-full">
      {label && (
        <label
          id={labelId}
          htmlFor={inputId}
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

      <div className="hikma-input-wrapper relative flex items-center">
        {iconStart && (
          <span
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            aria-hidden="true"
          >
            {iconStart}
          </span>
        )}

        <input
          ref={ref}
          type={type}
          id={inputId}
          name={name ?? inputId}
          className={inputClasses}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readonly}
          min={min}
          max={max}
          step={step}
          maxLength={maxLength}
          pattern={pattern}
          autoComplete={autocomplete}
          aria-label={ariaLabel}
          aria-labelledby={!ariaLabel && label ? labelId : undefined}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          aria-required={required || undefined}
          data-testid={dataTestId}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
        />

        {iconEnd && (
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            aria-hidden="true"
          >
            {iconEnd}
          </span>
        )}
      </div>

      {hasHelper && (
        <p
          id={helperId}
          className={hasError ? 'mt-1 text-sm text-red-600' : 'mt-1 text-sm text-gray-500'}
          role={hasError ? 'alert' : undefined}
        >
          {errorMessage || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
