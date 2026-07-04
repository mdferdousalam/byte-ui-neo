/**
 * Pagination Component - React
 * Idiomatic React implementation rendering real JSX with smart ellipsis.
 *
 * Features:
 * - Smart ellipsis calculation (shows ... when needed)
 * - Previous/Next navigation (disabled at bounds)
 * - First/Last page buttons
 * - Optional page size selector
 * - Optional results info section
 * - WCAG AA compliant (nav landmark, aria-current on current page)
 *
 * @example
 * ```tsx
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={20}
 *   totalItems={200}
 *   pageSize={10}
 *   onPageChange={(page) => setCurrentPage(page)}
 *   showPrevNext
 *   showFirstLast
 * />
 *
 * // With page size selector
 * <Pagination
 *   currentPage={currentPage}
 *   totalPages={totalPages}
 *   pageSize={pageSize}
 *   pageSizeOptions={[10, 25, 50, 100]}
 *   showPageSize
 *   onPageSizeChange={(size) => setPageSize(size)}
 * />
 * ```
 */

import React from 'react';
import { cn } from '@hikmaui/core';
import type { BaseComponentProps } from '../../core/base-component';

export interface PaginationProps extends BaseComponentProps {
  /** Current page (1-indexed) */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Total number of items (optional, for display) */
  totalItems?: number;
  /** Items per page (optional, for page size selector) */
  pageSize?: number;
  /** Available page sizes */
  pageSizeOptions?: number[];
  /** Number of pages to show on each side of current (default: 1) */
  siblingCount?: number;
  /** Show previous/next buttons */
  showPrevNext?: boolean;
  /** Show first/last buttons */
  showFirstLast?: boolean;
  /** Show page size selector */
  showPageSize?: boolean;
  /** Callback when page changes */
  onPageChange?: (page: number) => void;
  /** Callback when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
}

/**
 * Compute the visible page range with smart ellipsis.
 * Ported verbatim from the previous imperative core implementation so the
 * ellipsis behaviour is identical.
 */
function calculatePageRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1
): (number | 'ellipsis')[] {
  // Total page numbers to show (including current, siblings, first, last)
  const totalPageNumbers = siblingCount * 2 + 5; // current + 2*siblings + first + last + 2 ellipsis

  // If total pages less than total numbers to show, show all
  if (totalPages <= totalPageNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = leftSiblingIndex > 2;
  const showRightEllipsis = rightSiblingIndex < totalPages - 1;

  const range: (number | 'ellipsis')[] = [];

  // Always show first page
  range.push(1);

  if (showLeftEllipsis) {
    range.push('ellipsis');
  }

  // Show pages around current
  for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
    if (i !== 1 && i !== totalPages) {
      range.push(i);
    }
  }

  if (showRightEllipsis) {
    range.push('ellipsis');
  }

  // Always show last page
  if (totalPages > 1) {
    range.push(totalPages);
  }

  return range;
}

function getButtonClasses(isCurrent: boolean, isDisabled?: boolean): string {
  return cn(
    'min-w-[36px] h-9 px-3 rounded-md text-sm font-medium',
    'transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
    isCurrent
      ? 'bg-blue-600 text-white'
      : isDisabled
        ? 'text-gray-400 cursor-not-allowed'
        : 'text-gray-700 hover:bg-gray-100'
  );
}

export const Pagination: React.FC<PaginationProps> = (props) => {
  const {
    currentPage,
    totalPages,
    totalItems,
    pageSize = 10,
    pageSizeOptions,
    siblingCount = 1,
    showPrevNext = true,
    showFirstLast = false,
    showPageSize = false,
    onPageChange,
    onPageSizeChange,
    className,
    id,
    ariaLabel = 'Pagination',
    ariaDescribedBy,
    dataTestId,
  } = props;

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }
    onPageChange?.(page);
  };

  const pages = calculatePageRange(currentPage, totalPages, siblingCount);

  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  // Results info section
  const info =
    totalItems !== undefined ? (
      <div className="text-sm text-gray-700">
        {`Showing ${(currentPage - 1) * pageSize + 1} to ${Math.min(
          currentPage * pageSize,
          totalItems
        )} of ${totalItems} results`}
      </div>
    ) : null;

  const navButton = (
    label: string,
    page: number,
    disabled: boolean,
    label2: string
  ) => (
    <button
      type="button"
      className={getButtonClasses(false, disabled)}
      disabled={disabled}
      aria-label={label2}
      onClick={() => goToPage(page)}
    >
      {label}
    </button>
  );

  return (
    <nav
      role="navigation"
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      id={id}
      data-testid={dataTestId}
      className={cn('hikma-pagination flex items-center justify-between gap-4', className)}
    >
      {info}

      <div className="flex items-center gap-2">
        {/* Page size selector */}
        {showPageSize && pageSizeOptions && (
          <div className="flex items-center gap-2 text-sm mr-4">
            <span className="text-gray-700">Show</span>
            <select
              className={cn(
                'px-2 py-1 border border-gray-300 rounded-md',
                'text-sm text-gray-700',
                'focus:outline-none focus:ring-2 focus:ring-blue-500'
              )}
              value={pageSize}
              onChange={(event) =>
                onPageSizeChange?.(Number.parseInt(event.target.value, 10))
              }
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* First button */}
        {showFirstLast && navButton('«', 1, isFirst, 'Go to first page')}

        {/* Previous button */}
        {showPrevNext !== false &&
          navButton('‹', Math.max(1, currentPage - 1), isFirst, 'Go to previous page')}

        {/* Page numbers */}
        <div className="flex items-center gap-1">
          {pages.map((page, index) =>
            page === 'ellipsis' ? (
              <span key={`ellipsis-${index}`} className="px-2 text-gray-500">
                ...
              </span>
            ) : (
              <button
                key={page}
                type="button"
                className={getButtonClasses(page === currentPage)}
                aria-label={`Go to page ${page}`}
                aria-current={page === currentPage ? 'page' : undefined}
                onClick={() => goToPage(page)}
              >
                {page}
              </button>
            )
          )}
        </div>

        {/* Next button */}
        {showPrevNext !== false &&
          navButton(
            '›',
            Math.min(totalPages, currentPage + 1),
            isLast,
            'Go to next page'
          )}

        {/* Last button */}
        {showFirstLast && navButton('»', totalPages, isLast, 'Go to last page')}
      </div>
    </nav>
  );
};

Pagination.displayName = 'Pagination';

export default Pagination;
