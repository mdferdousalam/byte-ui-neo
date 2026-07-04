/**
 * Switch Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (accessible role="switch", aria-checked/aria-invalid)
 * - On/off states with smooth track/thumb animations
 * - Error/validation states with helper/error text
 * - Keyboard toggling (native checkbox input handles Space)
 * - Label support with positioning (start/end)
 * - Optional on/off text labels inside the track
 * - Size variants (sm, md, lg)
 *
 * @example
 * ```tsx
 * // Basic switch
 * <Switch label="Enable notifications" />
 *
 * // Controlled switch
 * const [enabled, setEnabled] = useState(false);
 * <Switch
 *   label="Dark mode"
 *   checked={enabled}
 *   onChange={(e, checked) => setEnabled(checked)}
 * />
 *
 * // With on/off labels
 * <Switch label="Feature flag" showLabels onLabel="ON" offLabel="OFF" />
 *
 * // With error
 * <Switch label="Accept terms" required errorMessage={errors.terms} />
 *
 * // Different sizes
 * <Switch label="Small" size="sm" />
 * <Switch label="Large" size="lg" />
 * ```
 */

import React, {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
} from 'react';
import { cn, cva } from '@hikmaui/core';
import { ARIA_ROLES } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface SwitchProps extends BaseComponentProps {
  /** Switch name attribute */
  name?: string;
  /** Whether switch is checked / on (controlled) */
  checked?: boolean;
  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;
  /** Whether switch is required */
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
  /** Show on/off labels inside the switch track */
  showLabels?: boolean;
  /** Custom on label text */
  onLabel?: string;
  /** Custom off label text */
  offLabel?: string;
}

/** Size classes for the track. */
const switchTrack = cva({
  base: 'relative inline-flex items-center rounded-full transition-colors duration-200 bg-gray-300 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2',
  variants: {
    size: {
      sm: 'h-5 w-9',
      md: 'h-6 w-11',
      lg: 'h-7 w-14',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

/** Size classes for the sliding thumb, including its checked translation. */
const switchThumb = cva({
  base: 'block rounded-full bg-white shadow-md transition-transform duration-200 translate-x-0.5',
  variants: {
    size: {
      sm: 'h-4 w-4 peer-checked:translate-x-4',
      md: 'h-5 w-5 peer-checked:translate-x-5',
      lg: 'h-6 w-6 peer-checked:translate-x-7',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

/** Text size for the optional on/off labels. */
const labelTextSize: Record<NonNullable<SwitchProps['size']>, string> = {
  sm: 'text-[0.5rem]',
  md: 'text-xs',
  lg: 'text-sm',
};

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(props, ref) {
    const {
      name,
      checked,
      defaultChecked,
      required = false,
      onChange,
      label,
      labelPosition = 'end',
      helperText,
      errorMessage,
      size = 'md',
      showLabels = false,
      onLabel = 'ON',
      offLabel = 'OFF',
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
          switchTrack({ size }),
          disabled && 'bg-gray-200',
          hasError && 'bg-red-300 peer-checked:bg-red-600'
        )}
      >
        {showLabels && (
          <>
            <span
              className={cn(
                'absolute left-1.5 text-white font-medium hidden peer-checked:block',
                labelTextSize[size]
              )}
            >
              {onLabel}
            </span>
            <span
              className={cn(
                'absolute right-1.5 text-gray-600 font-medium peer-checked:hidden',
                labelTextSize[size]
              )}
            >
              {offLabel}
            </span>
          </>
        )}
        <span className={switchThumb({ size })} />
      </span>
    );

    return (
      <div className={cn('hikma-switch-container', className)} data-testid={dataTestId}>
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
            className="sr-only peer"
            role={ARIA_ROLES.switch}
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

Switch.displayName = 'Switch';

export default Switch;
