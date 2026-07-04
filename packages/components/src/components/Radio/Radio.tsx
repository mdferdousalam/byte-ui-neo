/**
 * Radio Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (accessible role, aria-checked/aria-invalid)
 * - Radio groups via a shared `name` attribute (native browser grouping)
 * - Controlled and uncontrolled usage
 * - Error/validation states with helper/error text
 * - Keyboard navigation (Arrow keys move selection within the same-name group,
 *   Space is handled natively by the input)
 * - Label support with positioning (start/end)
 * - Size variants (sm, md, lg)
 *
 * @example
 * ```tsx
 * // Basic radio
 * <Radio name="option" value="1" label="Option 1" />
 *
 * // Controlled radio
 * const [selected, setSelected] = useState('1');
 * <Radio
 *   name="option"
 *   value="1"
 *   label="Option 1"
 *   checked={selected === '1'}
 *   onChange={(e, value) => setSelected(value)}
 * />
 *
 * // Radio group (multiple radios sharing a `name`)
 * const options = ['Option 1', 'Option 2', 'Option 3'];
 * {options.map((opt, i) => (
 *   <Radio
 *     key={i}
 *     name="options"
 *     value={String(i + 1)}
 *     label={opt}
 *     checked={selected === String(i + 1)}
 *     onChange={(e, value) => setSelected(value)}
 *   />
 * ))}
 *
 * // With error
 * <Radio name="option" value="1" label="I agree" required errorMessage={errors.option} />
 *
 * // Different sizes
 * <Radio name="option" value="1" label="Small" size="sm" />
 * <Radio name="option" value="2" label="Medium" size="md" />
 * <Radio name="option" value="3" label="Large" size="lg" />
 * ```
 */

import React, {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn, cva } from '@hikmaui/core';
import { ARIA_ROLES, KEYS } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface RadioProps extends BaseComponentProps {
  /** Radio name attribute (groups radios with the same name) */
  name: string;
  /** Radio value */
  value: string;
  /** Whether radio is checked (controlled) */
  checked?: boolean;
  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;
  /** Whether radio is required */
  required?: boolean;
  /** Change handler (React event) */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;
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

/** Size classes for the custom radio visual. */
const radioVisual = cva({
  base: 'flex items-center justify-center rounded-full border-2 transition-all border-gray-300 bg-white peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2 peer-hover:border-blue-500',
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

/** Size classes for the inner dot (shown when checked). */
const radioDot = cva({
  base: 'hidden peer-checked:block rounded-full bg-white',
  variants: {
    size: {
      sm: 'h-1.5 w-1.5',
      md: 'h-2 w-2',
      lg: 'h-2.5 w-2.5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const ARROW_KEYS: string[] = [
  KEYS.ARROW_UP,
  KEYS.ARROW_DOWN,
  KEYS.ARROW_LEFT,
  KEYS.ARROW_RIGHT,
];

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  function Radio(props, ref) {
    const {
      name,
      value,
      checked,
      defaultChecked,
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

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event, value);
    };

    // Arrow-key navigation within the same-name radio group.
    // Mirrors native radio-group behavior: wrap around, skip disabled radios,
    // move focus and selection to the next/previous radio sharing this `name`.
    const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
      if (!ARROW_KEYS.includes(event.key)) return;
      event.preventDefault();

      const current = inputRef.current;
      if (!current) return;

      const radios = Array.from(
        document.querySelectorAll<HTMLInputElement>(
          `input[type="radio"][name="${name}"]`
        )
      );

      const currentIndex = radios.indexOf(current);
      if (currentIndex === -1) return;

      const goPrev = event.key === KEYS.ARROW_UP || event.key === KEYS.ARROW_LEFT;
      const total = radios.length;

      // Step through the group (skipping disabled radios), wrapping around.
      for (let step = 1; step <= total; step += 1) {
        const nextIndex = goPrev
          ? (currentIndex - step + total) % total
          : (currentIndex + step) % total;
        const nextRadio = radios[nextIndex];
        if (nextRadio && !nextRadio.disabled) {
          nextRadio.focus();
          nextRadio.checked = true;
          nextRadio.dispatchEvent(new Event('change', { bubbles: true }));
          break;
        }
      }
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
          radioVisual({ size }),
          disabled && 'bg-gray-100',
          hasError && 'border-red-500 peer-checked:border-red-600 peer-checked:bg-red-600'
        )}
      >
        <span className={radioDot({ size })} />
      </span>
    );

    return (
      <div className={cn('hikma-radio-container', className)} data-testid={dataTestId}>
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
            type="radio"
            id={inputId}
            name={name}
            value={value}
            className="sr-only peer"
            role={ARIA_ROLES.radio}
            checked={checked}
            defaultChecked={checked === undefined ? defaultChecked : undefined}
            disabled={disabled}
            required={required}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy ?? describedById}
            aria-invalid={hasError || undefined}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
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

Radio.displayName = 'Radio';

export default Radio;
