/**
 * Skeleton Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - Variants: text, circular, rectangular (via the shared `skeletonVariants` cva)
 * - Animations: pulse, shimmer, none
 * - Custom width/height (number → px, string passed through)
 * - Multiple text lines via `lines` (last line rendered shorter)
 * - Decorative: marked `aria-hidden` so screen readers skip the placeholder
 *
 * @example
 * ```tsx
 * <Skeleton variant="text" />
 * <Skeleton variant="text" lines={3} />
 * <Skeleton variant="circular" width={48} height={48} />
 * <Skeleton variant="rectangular" width="100%" height={200} />
 * <Skeleton animation="shimmer" />
 * ```
 */

import React, { forwardRef } from 'react';
import { cn } from '@hikmaui/core';
import { skeletonVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';
export type SkeletonAnimation = 'pulse' | 'shimmer' | 'none';

export interface SkeletonProps extends BaseComponentProps {
  /** Visual variant. */
  variant?: SkeletonVariant;
  /** Animation type. */
  animation?: SkeletonAnimation;
  /** Width (CSS value; a number is interpreted as pixels). */
  width?: string | number;
  /** Height (CSS value; a number is interpreted as pixels). */
  height?: string | number;
  /** Number of text lines (for the `text` variant). */
  lines?: number;
}

/** Per-variant shape/spacing classes, ported from the original core implementation. */
const variantClasses: Record<SkeletonVariant, string> = {
  text: 'h-4 rounded',
  circular: 'rounded-full',
  rectangular: 'rounded-md',
};

/** Per-animation classes, ported from the original core implementation. */
const animationClasses: Record<SkeletonAnimation, string> = {
  pulse: 'animate-pulse',
  shimmer:
    'relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shimmer',
  none: '',
};

/**
 * The shared `skeletonVariants` cva bakes `animate-pulse` into its base, which
 * would fight the `animation` prop (`cn` is a plain joiner, not tailwind-merge,
 * so it can't strip the conflict). We reuse the cva for its per-variant shape
 * classes and strip the hardcoded `animate-pulse`, then layer the requested
 * animation on top.
 */
function variantShapeClasses(variant: SkeletonVariant): string {
  return skeletonVariants({ variant }).replace(/\banimate-pulse\b/g, '').trim();
}

/** Normalize a width/height value: numbers become pixel strings. */
function toDimension(value?: string | number): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(props, ref) {
  const {
    variant = 'rectangular',
    animation = 'pulse',
    width,
    height,
    lines,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  // Shape (from the shared cva, minus its hardcoded pulse) + explicit animation +
  // ported shape refinements + default dimensions (only when width/height are absent).
  const skeletonClasses = cn(
    variantShapeClasses(variant),
    'bg-gray-200',
    variantClasses[variant],
    animationClasses[animation],
    !width && variant === 'circular' && 'w-12',
    !height && variant === 'circular' && 'h-12',
    !width && variant === 'rectangular' && 'w-full',
    !height && variant === 'rectangular' && 'h-32'
  );

  const dimensionStyle: React.CSSProperties = {};
  const w = toDimension(width);
  const h = toDimension(height);
  if (w) dimensionStyle.width = w;
  if (h) dimensionStyle.height = h;

  const isMultiLine = variant === 'text' && typeof lines === 'number' && lines > 1;

  return (
    <div
      ref={ref}
      id={id}
      className={cn('hikma-skeleton', isMultiLine && 'space-y-2', className)}
      aria-hidden="true"
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      data-testid={dataTestId}
    >
      {isMultiLine ? (
        Array.from({ length: lines as number }).map((_, index) => (
          <div
            key={index}
            className={skeletonClasses}
            style={
              // Last line is typically shorter, matching the original behavior.
              index === (lines as number) - 1 ? { ...dimensionStyle, width: '80%' } : dimensionStyle
            }
          />
        ))
      ) : (
        <div className={skeletonClasses} style={dimensionStyle} />
      )}
    </div>
  );
});

Skeleton.displayName = 'Skeleton';

export default Skeleton;
