/**
 * Card Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - Multiple variants (elevated, outline, glass, flat) via the shared `cardVariants` (cva)
 * - Padding options (none, sm, md, lg)
 * - Interactive state (clickable) with button semantics + keyboard support
 * - Polymorphic: renders a <div> (or article/section/aside) or an <a> (when `href`)
 * - WCAG AA compliant (focus management, role="button" for interactive cards)
 *
 * @example
 * ```tsx
 * // Elevated card (default)
 * <Card>
 *   <h3 className="text-lg font-semibold">Title</h3>
 *   <p className="text-gray-600">Content</p>
 * </Card>
 *
 * // Outline card with custom padding
 * <Card variant="outline" padding="lg">
 *   Large padded card
 * </Card>
 *
 * // Interactive card (clickable)
 * <Card interactive onClick={() => console.log('clicked')}>
 *   Click me!
 * </Card>
 *
 * // Link card
 * <Card href="https://hikmaui.com" target="_blank">
 *   Visit HikmaUI
 * </Card>
 *
 * // Glass effect card
 * <Card variant="glass" padding="md">
 *   Glassmorphism effect
 * </Card>
 * ```
 */

import React, {
  forwardRef,
  type MouseEvent as ReactMouseEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn } from '@hikmaui/core';
import { cardVariants, type CardVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export interface CardProps extends BaseComponentProps {
  /** Visual variant. */
  variant?: NonNullable<CardVariants['variant']>;
  /** Padding preset. */
  padding?: NonNullable<CardVariants['padding']>;
  /** Whether the card is interactive (clickable / keyboard-focusable). */
  interactive?: boolean;
  /** Card content. */
  children?: React.ReactNode;
  /** Click handler (for interactive cards). */
  onClick?: (event: ReactMouseEvent<HTMLDivElement | HTMLAnchorElement>) => void;
  /** Render as a link with this href. */
  href?: string;
  /** Anchor target (only when rendering an anchor). */
  target?: '_blank' | '_self' | '_parent' | '_top';
  /** Element to render when not a link. */
  as?: 'div' | 'article' | 'section' | 'aside';
}

export const Card = forwardRef<HTMLDivElement | HTMLAnchorElement, CardProps>(
  function Card(props, ref) {
    const {
      variant = 'elevated',
      padding = 'md',
      interactive,
      children,
      onClick,
      href,
      target,
      as = 'div',
      disabled = false,
      className,
      id,
      ariaLabel,
      ariaDescribedBy,
      dataTestId,
    } = props;

    // Interactive when explicitly set, or implicitly when a handler / link is present.
    const isInteractive = interactive ?? Boolean(onClick || href);

    const classes = cn(
      cardVariants({
        variant,
        padding,
        interactive: isInteractive ? 'true' : 'false',
      }),
      disabled && 'opacity-50 cursor-not-allowed',
      className
    );

    const handleClick = (event: ReactMouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    // Render as an anchor when an href is provided.
    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={disabled ? undefined : href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          id={id}
          className={classes}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-disabled={disabled || undefined}
          data-testid={dataTestId}
          style={disabled ? { pointerEvents: 'none' } : undefined}
          onClick={handleClick}
        >
          {children}
        </a>
      );
    }

    const Element = as;

    return (
      <Element
        ref={ref as React.Ref<HTMLDivElement>}
        id={id}
        className={classes}
        role={isInteractive ? 'button' : undefined}
        tabIndex={isInteractive ? (disabled ? -1 : 0) : undefined}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-disabled={disabled || undefined}
        data-testid={dataTestId}
        onClick={isInteractive || onClick ? handleClick : undefined}
        onKeyDown={
          isInteractive
            ? (event: ReactKeyboardEvent<HTMLDivElement>) => {
                if (disabled) return;
                if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
                  event.preventDefault();
                  event.currentTarget.click();
                }
              }
            : undefined
        }
      >
        {children}
      </Element>
    );
  }
);

Card.displayName = 'Card';

export default Card;
