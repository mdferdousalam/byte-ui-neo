/**
 * Avatar Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - 6 sizes: xs (24px), sm (32px), md (40px), lg (48px), xl (56px), 2xl (64px)
 * - Image with automatic fallback to initials (via onError)
 * - Fallback to a generic user icon if no name provided
 * - Status indicators: online, offline, busy, away (or a custom color)
 * - Circular and square variants
 * - Optional ring around the avatar (via the shared `avatarVariants` cva)
 *
 * @example
 * ```tsx
 * // With image (falls back to initials on load error)
 * <Avatar src="/user.jpg" alt="John Doe" name="John Doe" size="lg" status="online" />
 *
 * // With initials fallback
 * <Avatar name="John Doe" size="md" />
 *
 * // With icon fallback
 * <Avatar size="sm" />
 *
 * // Square shape
 * <Avatar name="Jane Smith" shape="square" />
 * ```
 */

import React, { forwardRef, useEffect, useState } from 'react';
import { cn } from '@hikmaui/core';
import { avatarVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';
export type AvatarShape = 'circle' | 'square';

export interface AvatarProps extends BaseComponentProps {
  /** Image source URL. */
  src?: string;
  /** Alt text for image (used for accessibility). */
  alt?: string;
  /** User name (used for initials fallback). */
  name?: string;
  /** Size variant. */
  size?: AvatarSize;
  /** Shape variant. */
  shape?: AvatarShape;
  /** Status indicator. */
  status?: AvatarStatus;
  /** Custom status color (overrides status presets). */
  statusColor?: string;
  /** Show a ring around the avatar. */
  ring?: boolean;
  /** Callback when image fails to load. */
  onImageError?: () => void;
}

/** Size dimension + font-size classes for the full 6-size scale. */
const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-14 w-14 text-xl',
  '2xl': 'h-16 w-16 text-2xl',
};

/** Shape classes. */
const shapeClasses: Record<AvatarShape, string> = {
  circle: 'rounded-full',
  square: 'rounded-lg',
};

/** Status dot dimensions + border by size. */
const statusSizeClasses: Record<AvatarSize, string> = {
  xs: 'h-1.5 w-1.5 border',
  sm: 'h-2 w-2 border',
  md: 'h-2.5 w-2.5 border-2',
  lg: 'h-3 w-3 border-2',
  xl: 'h-3.5 w-3.5 border-2',
  '2xl': 'h-4 w-4 border-2',
};

/** Preset status background colors. */
const statusColorClasses: Record<AvatarStatus, string> = {
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  busy: 'bg-red-500',
  away: 'bg-yellow-500',
};

/** Compute up to two uppercase initials from a name. */
function getInitials(name: string): string {
  if (!name || name.trim().length === 0) return '';

  const words = name.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }

  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(function Avatar(props, ref) {
  const {
    src,
    alt,
    name,
    size = 'md',
    shape = 'circle',
    status,
    statusColor,
    ring = false,
    onImageError,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const [imageError, setImageError] = useState(false);

  // Reset the error state whenever the src changes so a new image is retried.
  useEffect(() => {
    setImageError(false);
  }, [src]);

  const showImage = Boolean(src) && !imageError;

  const handleImageError = () => {
    setImageError(true);
    onImageError?.();
  };

  const classes = cn(
    // Shared base + ring from the cva; the base includes the default rounding
    // which we override below via the shape class.
    avatarVariants({ ring: ring ? 'true' : 'false' }),
    'bg-gray-200 text-gray-700 font-semibold uppercase transition-all duration-200',
    sizeClasses[size],
    shapeClasses[shape],
    className
  );

  const showStatus = Boolean(status || statusColor);
  const statusBg =
    statusColor || (status ? statusColorClasses[status] : 'bg-gray-400');

  return (
    <div
      ref={ref}
      id={id}
      role="img"
      className={classes}
      aria-label={ariaLabel || alt || name || 'Avatar'}
      aria-describedby={ariaDescribedBy}
      data-testid={dataTestId}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || name || ''}
          className="h-full w-full object-cover"
          onError={handleImageError}
        />
      ) : name ? (
        <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white">
          {getInitials(name)}
        </span>
      ) : (
        <span className="flex h-full w-full items-center justify-center">
          <svg
            className="h-2/3 w-2/3 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      )}

      {showStatus && (
        <span
          aria-hidden="true"
          data-testid={dataTestId ? `${dataTestId}-status` : undefined}
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-white transition-colors duration-200',
            statusSizeClasses[size],
            statusBg
          )}
        />
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';

export default Avatar;
