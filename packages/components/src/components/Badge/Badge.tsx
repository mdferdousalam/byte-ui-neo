/**
 * Badge Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - Variants: solid, outline, dot (via the shared `badgeVariants` cva)
 * - Color options (blue, green, red, yellow, gray)
 * - Size options (sm, md, lg)
 * - Optional leading icon
 * - Dismissible option with fade-out animation + onDismiss callback
 * - Accessible labels (aria-label, data-testid)
 *
 * @example
 * ```tsx
 * <Badge color="blue">New</Badge>
 * <Badge variant="outline" color="green">Success</Badge>
 * <Badge variant="dot" color="red">3 unread messages</Badge>
 * <Badge icon={<CheckIcon />} color="green">Verified</Badge>
 * <Badge dismissible onDismiss={() => console.log('dismissed')}>Dismissible</Badge>
 * ```
 */

import React, { forwardRef, useState } from 'react';
import { cn } from '@hikmaui/core';
import { badgeVariants, type BadgeVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export interface BadgeProps extends BaseComponentProps {
  /** Visual variant. */
  variant?: NonNullable<BadgeVariants['variant']>;
  /** Color. */
  color?: NonNullable<BadgeVariants['color']>;
  /** Size. */
  size?: NonNullable<BadgeVariants['size']>;
  /** Badge content (React children). */
  children?: React.ReactNode;
  /** Icon rendered before the content. */
  icon?: React.ReactNode;
  /** Whether the badge is dismissible. */
  dismissible?: boolean;
  /** Called after the badge is dismissed. */
  onDismiss?: () => void;
}

/** Dot indicator color for the `dot` variant. */
const dotColorMap: Record<NonNullable<BadgeVariants['color']>, string> = {
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  red: 'bg-red-600',
  yellow: 'bg-yellow-500',
  gray: 'bg-gray-600',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(props, ref) {
  const {
    variant = 'solid',
    color = 'blue',
    size = 'md',
    children,
    icon,
    dismissible = false,
    onDismiss,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const [dismissing, setDismissing] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const classes = cn(badgeVariants({ variant, color, size }), className);

  const handleDismiss = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setDismissing(true);
    // Match the 200ms fade-out from the original implementation.
    window.setTimeout(() => {
      setDismissed(true);
      onDismiss?.();
    }, 200);
  };

  if (dismissed) {
    return null;
  }

  return (
    <span
      ref={ref}
      id={id}
      className={classes}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      data-testid={dataTestId}
      style={
        dismissing
          ? { transition: 'opacity 200ms, transform 200ms', opacity: 0, transform: 'scale(0.9)' }
          : undefined
      }
    >
      {variant === 'dot' && (
        <span
          aria-hidden="true"
          className={cn('inline-block h-2 w-2 rounded-full', dotColorMap[color])}
        />
      )}
      {icon && <span className="inline-flex items-center mr-1">{icon}</span>}
      {children}
      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss"
          className="inline-flex items-center justify-center ml-1 h-4 w-4 rounded-full hover:bg-black/10 transition-colors"
          onClick={handleDismiss}
        >
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;
