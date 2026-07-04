/**
 * Button Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (accessible roles, aria-busy/aria-disabled)
 * - Variants, sizes, full-width via the shared `buttonVariants` (cva)
 * - Loading state with spinner
 * - Start/end icons
 * - Polymorphic: renders <button> or an <a> (when `href` / `as="a"`)
 *
 * @example
 * ```tsx
 * <Button variant="primary">Click me</Button>
 * <Button loading>Loading…</Button>
 * <Button iconStart={<Icon />}>Click me</Button>
 * <Button href="https://hikmaui.com" target="_blank">Visit</Button>
 * ```
 */

import React, { forwardRef, type MouseEvent as ReactMouseEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { cn } from '@hikmaui/core';
import { buttonVariants, type ButtonVariants } from '../../core/component-variants';
import type { BaseComponentProps } from '../../core/base-component';

export interface ButtonProps extends BaseComponentProps {
  /** Visual variant. */
  variant?: NonNullable<ButtonVariants['variant']>;
  /** Size. */
  size?: NonNullable<ButtonVariants['size']>;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Button content. */
  children?: React.ReactNode;
  /** Click handler. */
  onClick?: (event: ReactMouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  /** Icon rendered before the content. */
  iconStart?: React.ReactNode;
  /** Icon rendered after the content. */
  iconEnd?: React.ReactNode;
  /** Native button type (ignored when rendering an anchor). */
  type?: 'button' | 'submit' | 'reset';
  /** Loading state — shows a spinner and disables interaction. */
  loading?: boolean;
  /** Render as a link with this href. */
  href?: string;
  /** Anchor target (only when rendering an anchor). */
  target?: '_blank' | '_self' | '_parent' | '_top';
  /** Force the rendered element. */
  as?: 'button' | 'a';
}

const spinnerClasses =
  'inline-block h-4 w-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent';

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      children,
      onClick,
      iconStart,
      iconEnd,
      type = 'button',
      loading = false,
      disabled = false,
      href,
      target,
      className,
      id,
      ariaLabel,
      ariaDescribedBy,
      dataTestId,
      as,
    } = props;

    const isDisabled = Boolean(disabled || loading);
    const classes = cn(
      buttonVariants({ variant, size, fullWidth: fullWidth ? 'true' : 'false' }),
      className
    );

    const handleClick = (event: ReactMouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
      if (isDisabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    const content = (
      <>
        {loading && <span aria-hidden="true" className={spinnerClasses} />}
        {!loading && iconStart && (
          <span className="inline-flex items-center mr-2">{iconStart}</span>
        )}
        {children}
        {!loading && iconEnd && (
          <span className="inline-flex items-center ml-2">{iconEnd}</span>
        )}
      </>
    );

    const renderAsAnchor = as === 'a' || (Boolean(href) && as !== 'button');

    if (renderAsAnchor) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={isDisabled ? undefined : href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          role="button"
          id={id}
          className={classes}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-disabled={isDisabled || undefined}
          aria-busy={loading || undefined}
          data-testid={dataTestId}
          style={isDisabled ? { pointerEvents: 'none' } : undefined}
          onClick={handleClick}
          onKeyDown={(event: ReactKeyboardEvent<HTMLAnchorElement>) => {
            if (event.key === ' ' || event.key === 'Spacebar') {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        id={id}
        className={classes}
        disabled={isDisabled}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-busy={loading || undefined}
        data-testid={dataTestId}
        onClick={handleClick}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
