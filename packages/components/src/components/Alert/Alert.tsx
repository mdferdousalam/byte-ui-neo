/**
 * Alert Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - 4 semantic types: info, success, warning, error (via the shared `alertVariants` cva)
 * - Optional title + message content
 * - Dismissible with an accessible close button
 * - Action buttons (primary / secondary)
 * - Type-specific icons
 * - WCAG AA compliant (role="alert")
 *
 * @example
 * ```tsx
 * // Info alert
 * <Alert type="info" message="Important information" />
 *
 * // Success with title
 * <Alert type="success" title="Success!" message="Your profile has been updated." />
 *
 * // Dismissible alert
 * <Alert
 *   type="warning"
 *   message="Please review your settings."
 *   dismissible
 *   onDismiss={() => console.log('Dismissed')}
 * />
 *
 * // With actions
 * <Alert
 *   type="error"
 *   title="Error occurred"
 *   message="Failed to save changes."
 *   actions={[
 *     { label: 'Retry', onClick: handleRetry, variant: 'primary' },
 *     { label: 'Cancel', onClick: handleCancel },
 *   ]}
 * />
 * ```
 */

import React, { forwardRef } from 'react';
import { cn } from '@hikmaui/core';
import { alertVariants, type AlertVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export interface AlertAction {
  /** Action label. */
  label: string;
  /** Action handler. */
  onClick: () => void;
  /** Action variant. */
  variant?: 'primary' | 'secondary';
}

export interface AlertProps extends BaseComponentProps {
  /** Alert type. */
  type?: NonNullable<AlertVariants['variant']>;
  /** Alert title. */
  title?: string;
  /** Alert message. */
  message: string;
  /** Whether the alert is dismissible. */
  dismissible?: boolean;
  /** Dismiss handler. */
  onDismiss?: () => void;
  /** Action buttons. */
  actions?: AlertAction[];
  /** Show the type icon. */
  showIcon?: boolean;
}

type AlertType = NonNullable<AlertProps['type']>;

const iconPaths: Record<AlertType, React.ReactNode> = {
  info: (
    <path
      fillRule="evenodd"
      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
      clipRule="evenodd"
    />
  ),
  success: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  ),
  warning: (
    <path
      fillRule="evenodd"
      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
      clipRule="evenodd"
    />
  ),
  error: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
      clipRule="evenodd"
    />
  ),
};

const primaryActionClasses: Record<AlertType, string> = {
  info: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-600',
  success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-600',
  warning: 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-600',
  error: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
};

const secondaryActionClasses: Record<AlertType, string> = {
  info: 'bg-blue-100 text-blue-800 hover:bg-blue-200 focus:ring-blue-600',
  success: 'bg-green-100 text-green-800 hover:bg-green-200 focus:ring-green-600',
  warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 focus:ring-yellow-600',
  error: 'bg-red-100 text-red-800 hover:bg-red-200 focus:ring-red-600',
};

const focusRingClasses: Record<AlertType, string> = {
  info: 'focus:ring-blue-600',
  success: 'focus:ring-green-600',
  warning: 'focus:ring-yellow-600',
  error: 'focus:ring-red-600',
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  const {
    type = 'info',
    title,
    message,
    dismissible = false,
    onDismiss,
    actions,
    showIcon = true,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const classes = cn(
    'flex items-start gap-3 p-4 rounded-lg border-2',
    'transition-all duration-200',
    alertVariants({ variant: type }),
    className
  );

  return (
    <div
      ref={ref}
      role="alert"
      id={id}
      className={classes}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      data-testid={dataTestId}
    >
      {showIcon && (
        <div className="flex-shrink-0">
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            {iconPaths[type]}
          </svg>
        </div>
      )}

      <div className="flex-1 min-w-0">
        {title && <h3 className="text-sm font-semibold mb-1">{title}</h3>}
        <p className="text-sm">{message}</p>

        {actions && actions.length > 0 && (
          <div className="flex gap-2 mt-3">
            {actions.map((action, index) => (
              <button
                key={index}
                type="button"
                className={cn(
                  'text-sm font-medium rounded-md px-3 py-1.5',
                  'transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-offset-2',
                  action.variant === 'primary'
                    ? primaryActionClasses[type]
                    : secondaryActionClasses[type]
                )}
                onClick={action.onClick}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss alert"
          className={cn(
            'flex-shrink-0 rounded-md p-1',
            'hover:bg-black/5',
            'focus:outline-none focus:ring-2 focus:ring-offset-2',
            'transition-colors',
            focusRingClasses[type]
          )}
          onClick={() => onDismiss?.()}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
});

Alert.displayName = 'Alert';

export default Alert;
