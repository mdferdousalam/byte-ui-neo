/**
 * Breadcrumb Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - Automatic truncation for long paths (collapse the middle with an ellipsis)
 * - Custom separators
 * - Icons support (per-item, plus an optional home icon for the first item)
 * - Disabled and current item states
 * - WCAG AA compliant (`<nav aria-label="Breadcrumb">` + `aria-current="page"`)
 *
 * @example
 * ```tsx
 * import { Breadcrumb } from '@hikmaui/components';
 *
 * const items = [
 *   { label: 'Home', href: '/' },
 *   { label: 'Products', href: '/products' },
 *   { label: 'Electronics', href: '/products/electronics' },
 *   { label: 'Laptops' }, // Current page (no href)
 * ];
 *
 * <Breadcrumb items={items} showHomeIcon />
 *
 * // With truncation
 * <Breadcrumb items={longPathItems} maxItems={4} />
 * ```
 */

import React, { forwardRef, type MouseEvent as ReactMouseEvent } from 'react';
import { cn } from '@hikmaui/core';
import type { BaseComponentProps } from '../../core/base-component';

export interface BreadcrumbItem {
  /** Item label. */
  label: string;
  /** Item href (optional — items without an href render as plain text). */
  href?: string;
  /** Custom icon rendered before the label. */
  icon?: React.ReactNode;
  /** Whether the item is disabled. */
  disabled?: boolean;
  /** Click handler (called instead of following the href). */
  onClick?: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
}

export interface BreadcrumbProps extends BaseComponentProps {
  /** Breadcrumb items. */
  items: BreadcrumbItem[];
  /** Custom separator (default: '/'). */
  separator?: React.ReactNode;
  /** Max items to show before truncation (0 or unset = no truncation). */
  maxItems?: number;
  /** Show a home icon for the first item. */
  showHomeIcon?: boolean;
}

const HomeIcon = () => (
  <span className="h-4 w-4 flex-shrink-0">
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  </span>
);

function getItemClasses(isCurrent: boolean, isDisabled?: boolean): string {
  return cn(
    'flex items-center gap-1.5',
    'transition-colors',
    isCurrent
      ? 'text-gray-900 font-medium'
      : isDisabled
        ? 'text-gray-400 cursor-not-allowed'
        : 'text-gray-600 hover:text-gray-900 hover:underline'
  );
}

/**
 * Collapse a long list of items into: first, an ellipsis placeholder, and the
 * trailing `maxItems - 2` items. Matches the legacy core behavior exactly.
 */
function getTruncatedItems(items: BreadcrumbItem[], maxItems?: number): BreadcrumbItem[] {
  const max = maxItems ?? 0;

  if (max === 0 || items.length <= max) {
    return items;
  }

  const firstItem = items[0];
  const lastItems = items.slice(-(max - 2));

  return [firstItem, { label: '...', disabled: true }, ...lastItems];
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  props,
  ref
) {
  const {
    items,
    separator,
    maxItems,
    showHomeIcon = false,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const displayItems = getTruncatedItems(items, maxItems);
  const separatorNode: React.ReactNode = separator ?? '/';

  return (
    <nav
      ref={ref}
      className={cn('hikma-breadcrumb', className)}
      aria-label={ariaLabel ?? 'Breadcrumb'}
      aria-describedby={ariaDescribedBy}
      id={id}
      data-testid={dataTestId}
    >
      <ol role="list" className="flex items-center space-x-2 text-sm">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isFirst = index === 0;
          const isLink = Boolean(item.href) && !item.disabled && !isLast;

          const iconNode =
            isFirst && showHomeIcon ? (
              <HomeIcon />
            ) : item.icon != null ? (
              <span className="h-4 w-4 flex-shrink-0">{item.icon}</span>
            ) : null;

          return (
            <React.Fragment key={index}>
              <li className="flex items-center">
                {isLink ? (
                  <a
                    href={item.href}
                    className={getItemClasses(false, item.disabled)}
                    aria-current={isLast ? 'page' : undefined}
                    onClick={(event) => {
                      if (item.onClick) {
                        event.preventDefault();
                        item.onClick(event);
                      }
                    }}
                  >
                    {iconNode}
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <span
                    className={getItemClasses(isLast, item.disabled)}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {iconNode}
                    <span>{item.label}</span>
                  </span>
                )}
              </li>

              {!isLast && (
                <li role="presentation" aria-hidden="true" className="flex items-center">
                  <span className="text-gray-400 select-none">{separatorNode}</span>
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = 'Breadcrumb';

export default Breadcrumb;
