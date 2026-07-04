/**
 * Tooltip Component - React
 * Idiomatic React implementation rendering real JSX through a portal.
 *
 * Features:
 * - WCAG AA compliant (role="tooltip" + aria-describedby on the trigger)
 * - 12 positions: top/bottom/left/right × start/center/end
 * - Show/hide delays (customizable, cleared on unmount)
 * - Show on hover (mouseenter) and keyboard focus; hide on mouseleave/blur/Escape
 * - Portal rendering into document.body for z-index management
 * - Position computed from the trigger's getBoundingClientRect (guarded for jsdom)
 *
 * The trigger is a single React child that the tooltip wraps and describes.
 *
 * @example
 * ```tsx
 * import { Tooltip } from '@hikmaui/components';
 *
 * // Basic usage
 * <Tooltip content="Click to copy">
 *   <button>Copy</button>
 * </Tooltip>
 *
 * // With custom position
 * <Tooltip content="Help text" position="right">
 *   <span>?</span>
 * </Tooltip>
 *
 * // With delays
 * <Tooltip content="Detailed information" showDelay={500} hideDelay={100}>
 *   <button>Info</button>
 * </Tooltip>
 * ```
 */

import React, {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@hikmaui/core';
import type { BaseComponentProps } from '../../core/base-component';

export type TooltipPosition =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export interface TooltipProps extends BaseComponentProps {
  /** Content to display in the tooltip. */
  content: ReactNode;
  /** The single element that triggers the tooltip (hover / focus). */
  children: ReactNode;
  /** Preferred position of the tooltip relative to the trigger. */
  position?: TooltipPosition;
  /** Delay before showing (ms). */
  showDelay?: number;
  /** Delay before hiding (ms). */
  hideDelay?: number;
  /** Whether the tooltip is disabled (never shows). */
  disabled?: boolean;
}

interface Coords {
  top: number;
  left: number;
}

const TOOLTIP_CLASSES = cn(
  'px-3 py-2 rounded-lg',
  'bg-gray-900 text-white text-sm',
  'shadow-lg',
  'max-w-xs',
  'transition-opacity duration-200'
);

const GAP = 8; // Space between trigger and tooltip.

/**
 * Compute the tooltip's top/left from the trigger and tooltip rects.
 * Mirrors the geometry from the legacy Tooltip.core.ts calculatePosition.
 */
function calculateCoords(
  position: TooltipPosition,
  triggerRect: DOMRect,
  tooltipRect: { width: number; height: number }
): Coords {
  const t = triggerRect;
  const w = tooltipRect.width;
  const h = tooltipRect.height;

  const positions: Record<TooltipPosition, Coords> = {
    top: { top: t.top - h - GAP, left: t.left + t.width / 2 - w / 2 },
    'top-start': { top: t.top - h - GAP, left: t.left },
    'top-end': { top: t.top - h - GAP, left: t.right - w },
    bottom: { top: t.bottom + GAP, left: t.left + t.width / 2 - w / 2 },
    'bottom-start': { top: t.bottom + GAP, left: t.left },
    'bottom-end': { top: t.bottom + GAP, left: t.right - w },
    left: { top: t.top + t.height / 2 - h / 2, left: t.left - w - GAP },
    'left-start': { top: t.top, left: t.left - w - GAP },
    'left-end': { top: t.bottom - h, left: t.left - w - GAP },
    right: { top: t.top + t.height / 2 - h / 2, left: t.right + GAP },
    'right-start': { top: t.top, left: t.right + GAP },
    'right-end': { top: t.bottom - h, left: t.right + GAP },
  };

  return positions[position];
}

/**
 * Tooltip Component for React.
 * Wraps a single trigger child and shows a positioned overlay on hover/focus.
 */
export const Tooltip: React.FC<TooltipProps> = (props) => {
  const {
    content,
    children,
    position = 'top',
    showDelay = 200,
    hideDelay = 0,
    disabled = false,
    className,
    id,
    ariaLabel,
    dataTestId,
  } = props;

  const generatedId = useId();
  const tooltipId = id ?? `hikma-tooltip-${generatedId}`;

  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState<Coords>({ top: 0, left: 0 });

  const clearTimers = useCallback(() => {
    if (showTimer.current) {
      clearTimeout(showTimer.current);
      showTimer.current = null;
    }
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const scheduleShow = useCallback(() => {
    if (disabled) return;
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    showTimer.current = setTimeout(() => {
      setVisible(true);
    }, showDelay);
  }, [disabled, showDelay]);

  const scheduleHide = useCallback(() => {
    if (showTimer.current) {
      clearTimeout(showTimer.current);
      showTimer.current = null;
    }
    hideTimer.current = setTimeout(() => {
      setVisible(false);
    }, hideDelay);
  }, [hideDelay]);

  // Clear any pending timers on unmount (fixes the crash-on-unmount behavior).
  useEffect(() => clearTimers, [clearTimers]);

  // Compute position once the tooltip is visible and both elements exist.
  // Guarded so it stays robust in jsdom, where layout is not calculated.
  useEffect(() => {
    if (!visible) return;
    const trigger = triggerRef.current;
    if (!trigger || typeof trigger.getBoundingClientRect !== 'function') return;

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipRect = tooltipRef.current?.getBoundingClientRect();
    const size = {
      width: tooltipRect?.width ?? 0,
      height: tooltipRect?.height ?? 0,
    };
    setCoords(calculateCoords(position, triggerRect, size));
  }, [visible, position, content]);

  // Hide on Escape while visible.
  useEffect(() => {
    if (!visible) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        clearTimers();
        setVisible(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [visible, clearTimers]);

  if (!isValidElement(children)) {
    throw new Error('Tooltip expects a single React element as its child (the trigger).');
  }

  const child = children as ReactElement;

  const setTriggerRef = (node: HTMLElement | null) => {
    triggerRef.current = node;
    // Preserve any ref the child already had.
    const childRef = (child as { ref?: React.Ref<HTMLElement> }).ref;
    if (typeof childRef === 'function') {
      childRef(node);
    } else if (childRef && typeof childRef === 'object') {
      (childRef as React.MutableRefObject<HTMLElement | null>).current = node;
    }
  };

  const composeHandler =
    <E,>(own: () => void, theirs?: (event: E) => void) =>
    (event: E) => {
      theirs?.(event);
      own();
    };

  const childProps = child.props as Record<string, unknown>;

  const trigger = cloneElement(child, {
    ref: setTriggerRef,
    'aria-describedby': visible
      ? cn(childProps['aria-describedby'] as string | undefined, tooltipId)
      : (childProps['aria-describedby'] as string | undefined),
    onMouseEnter: composeHandler(scheduleShow, childProps.onMouseEnter as (e: unknown) => void),
    onMouseLeave: composeHandler(scheduleHide, childProps.onMouseLeave as (e: unknown) => void),
    onFocus: composeHandler(scheduleShow, childProps.onFocus as (e: unknown) => void),
    onBlur: composeHandler(scheduleHide, childProps.onBlur as (e: unknown) => void),
  } as Record<string, unknown>);

  const overlay =
    visible && !disabled
      ? createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            aria-label={ariaLabel}
            data-testid={dataTestId}
            className={cn(TOOLTIP_CLASSES, className)}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              zIndex: 9999,
              pointerEvents: 'none',
            }}
          >
            <div className="relative z-10">{content}</div>
            <div className="absolute h-2 w-2 bg-gray-900 transform rotate-45" aria-hidden="true" />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {trigger}
      {overlay}
    </>
  );
};

Tooltip.displayName = 'Tooltip';

export default Tooltip;
