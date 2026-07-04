/**
 * Progress Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - Linear and circular variants
 * - Determinate and indeterminate modes
 * - Custom colors (overrides the default bar/stroke color)
 * - Size variants (sm, md, lg)
 * - Optional label + percentage display
 * - SVG-based circular progress (stroke-dashoffset)
 * - WCAG AA compliant (role="progressbar" with aria-value* attributes)
 *
 * @example
 * ```tsx
 * import { Progress } from '@hikmaui/components';
 *
 * // Linear progress
 * <Progress value={75} showLabel label="Uploading..." />
 *
 * // Circular progress
 * <Progress value={60} variant="circular" size="lg" showLabel />
 *
 * // Indeterminate
 * <Progress indeterminate />
 * <Progress indeterminate variant="circular" />
 * ```
 */

import React, { forwardRef } from 'react';
import { cn } from '@hikmaui/core';
import { progressVariants } from '../../core/component-variants';
import { ARIA_ROLES } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export type ProgressVariant = 'linear' | 'circular';
export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressProps extends BaseComponentProps {
  /** Progress value (0-100) */
  value?: number;
  /** Max value (default: 100) */
  max?: number;
  /** Indeterminate state (animated) */
  indeterminate?: boolean;
  /** Variant */
  variant?: ProgressVariant;
  /** Size */
  size?: ProgressSize;
  /** Show label */
  showLabel?: boolean;
  /** Custom label */
  label?: string;
  /** Custom color (overrides default) */
  color?: string;
}

/** Linear track height per size (ported from the original core). */
const trackSizeClasses: Record<ProgressSize, string> = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

/** Circular SVG pixel size per size (ported from the original core). */
const circularSizeValue: Record<ProgressSize, number> = {
  sm: 64,
  md: 96,
  lg: 128,
};

/** Circular SVG stroke width per size (ported from the original core). */
const circularStrokeWidth: Record<ProgressSize, number> = {
  sm: 4,
  md: 6,
  lg: 8,
};

/** Circular percentage-text font size per size (ported from the original core). */
const circularFontSize: Record<ProgressSize, string> = {
  sm: '14',
  md: '18',
  lg: '24',
};

const clampPercentage = (value: number | undefined, max: number): number => {
  if (value === undefined) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
};

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(props, ref) {
  const {
    value,
    max = 100,
    indeterminate = false,
    variant = 'linear',
    size = 'md',
    showLabel = false,
    label,
    color,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const percentage = clampPercentage(value, max);

  const sharedAriaProps = {
    role: ARIA_ROLES.progressbar,
    'aria-valuemin': 0,
    'aria-valuemax': max,
    // Omit aria-valuenow while indeterminate or when no value was provided.
    'aria-valuenow': !indeterminate && value !== undefined ? value : undefined,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
    id,
    'data-testid': dataTestId,
  } as const;

  // Shared label row (linear shows a trailing percentage; circular does not).
  const labelNode = showLabel ? (
    <div className="flex items-center justify-between text-sm text-gray-700">
      <span>{label ?? 'Progress'}</span>
      {!indeterminate && variant === 'linear' && (
        <span className="font-medium">{`${Math.round(percentage)}%`}</span>
      )}
    </div>
  ) : null;

  if (variant === 'circular') {
    const svgSize = circularSizeValue[size];
    const strokeWidth = circularStrokeWidth[size];
    const radius = (svgSize - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div
        ref={ref}
        className={cn('hikma-progress', className)}
        {...sharedAriaProps}
      >
        <div className="flex flex-col items-center gap-2">
          <svg
            width={svgSize}
            height={svgSize}
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="transform -rotate-90"
          >
            {/* Background circle */}
            <circle
              cx={svgSize / 2}
              cy={svgSize / 2}
              r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth={strokeWidth}
            />
            {/* Progress circle */}
            <circle
              cx={svgSize / 2}
              cy={svgSize / 2}
              r={radius}
              fill="none"
              stroke={color ?? '#2563eb'}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeLinecap="round"
              strokeDashoffset={indeterminate ? circumference * 0.25 : offset}
              className={
                indeterminate
                  ? 'animate-spin'
                  : 'transition-all duration-300 ease-out'
              }
            />
            {/* Percentage text (inside circle) */}
            {!indeterminate && showLabel && (
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="currentColor"
                fontSize={circularFontSize[size]}
                fontWeight="600"
                className="transform rotate-90"
              >
                {`${Math.round(percentage)}%`}
              </text>
            )}
          </svg>
          {labelNode}
        </div>
      </div>
    );
  }

  // Linear variant.
  // `progressVariants` styles the track (rounded, overflow-hidden, size height,
  // and the default child bar color via `[&>div]:bg-*`). A raw `color` class,
  // when provided, overrides the bar background directly on the inner div.
  const trackClasses = cn(progressVariants({ size }), trackSizeClasses[size]);
  const barClasses = cn(
    'h-full rounded-full transition-all duration-300 ease-out',
    indeterminate && 'animate-progress-indeterminate',
    // `color` (raw class) overrides the default bar color from progressVariants.
    color
  );

  return (
    <div ref={ref} className={cn('hikma-progress', className)} {...sharedAriaProps}>
      <div className="space-y-1">
        {labelNode}
        <div className={trackClasses}>
          <div
            className={barClasses}
            style={{ width: indeterminate ? '40%' : `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
});

Progress.displayName = 'Progress';

export default Progress;
