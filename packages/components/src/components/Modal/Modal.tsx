/**
 * Modal/Dialog Component - React
 * Idiomatic React implementation rendering real JSX through a portal.
 *
 * Features:
 * - WCAG AA compliant with proper ARIA roles (role="dialog", aria-modal)
 * - Focus trap (keeps focus inside the dialog while open)
 * - ESC key to close (optional)
 * - Click outside backdrop to close (optional)
 * - Portal rendering into document.body for z-index management
 * - Scroll lock on body while open (optional)
 * - Multiple sizes (sm, md, lg, xl, full)
 * - Backdrop blur options
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 *
 * <Button onClick={() => setOpen(true)}>Open Modal</Button>
 *
 * <Modal
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="Confirm Action"
 *   description="Are you sure you want to proceed?"
 * >
 *   <p>Modal content here</p>
 * </Modal>
 *
 * // With custom footer
 * <Modal
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="Confirm"
 *   footer={
 *     <>
 *       <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
 *       <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
 *     </>
 *   }
 * >
 *   <p>Modal content</p>
 * </Modal>
 *
 * // Different sizes / blur / behavior
 * <Modal size="lg" backdropBlur="md" closeOnBackdropClick={false} {...props} />
 * ```
 */

import React, { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@hikmaui/core';
import type { BaseComponentProps } from '../../core/base-component';
import { useEscapeKey, useFocusTrap, usePreventScroll } from '../../lib/accessibility';

export interface ModalProps extends BaseComponentProps {
  /**
   * Whether modal is open
   */
  open?: boolean;

  /**
   * Close handler
   */
  onClose?: () => void;

  /**
   * Modal title
   */
  title?: string;

  /**
   * Modal description
   */
  description?: string;

  /**
   * Modal size
   */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';

  /**
   * Whether to show close button
   */
  showCloseButton?: boolean;

  /**
   * Whether clicking backdrop closes modal
   */
  closeOnBackdropClick?: boolean;

  /**
   * Whether pressing ESC closes modal
   */
  closeOnEscape?: boolean;

  /**
   * Backdrop blur intensity
   */
  backdropBlur?: 'none' | 'sm' | 'md' | 'lg';

  /**
   * Whether to lock body scroll when modal is open
   */
  lockScroll?: boolean;

  /**
   * Modal content (children)
   */
  children?: ReactNode;

  /**
   * Custom header content
   */
  header?: ReactNode;

  /**
   * Custom footer content
   */
  footer?: ReactNode;
}

const BACKDROP_BLUR_CLASSES: Record<NonNullable<ModalProps['backdropBlur']>, string> = {
  none: '',
  sm: 'backdrop-blur-sm',
  md: 'backdrop-blur-md',
  lg: 'backdrop-blur-lg',
};

const SIZE_CLASSES: Record<NonNullable<ModalProps['size']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full w-full h-full',
};

/**
 * Modal Component for React
 */
export const Modal: React.FC<ModalProps> = (props) => {
  const {
    open = false,
    onClose,
    title,
    description,
    size = 'md',
    showCloseButton = true,
    closeOnBackdropClick = true,
    closeOnEscape = true,
    backdropBlur = 'sm',
    lockScroll = true,
    children,
    header,
    footer,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const generatedId = useId();
  const baseId = id ?? `hikma-modal-${generatedId}`;
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = () => onClose?.();

  // Accessibility hooks — only active while open.
  useFocusTrap(open, dialogRef);
  useEscapeKey(handleClose, open && closeOnEscape);
  usePreventScroll(open && lockScroll);

  // Restore focus to the element that was focused before the modal opened.
  const previousActiveElement = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) {
      previousActiveElement.current = document.activeElement as HTMLElement | null;
      return () => {
        previousActiveElement.current?.focus?.();
      };
    }
    return undefined;
  }, [open]);

  if (!open) {
    return null;
  }

  const hasHeader = Boolean(title || header || showCloseButton);

  const describedBy = ariaDescribedBy ?? (description ? descriptionId : undefined);

  const handleBackdropClick = () => {
    if (closeOnBackdropClick) {
      handleClose();
    }
  };

  const overlay = (
    <div
      className="hikma-modal-portal fixed inset-0 z-[9999]"
      data-testid={dataTestId}
    >
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 transition-opacity duration-200',
          BACKDROP_BLUR_CLASSES[backdropBlur]
        )}
        aria-hidden="true"
        onClick={handleBackdropClick}
      />

      {/* Centering container */}
      <div className="fixed inset-0 overflow-y-auto flex items-center justify-center p-4">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          id={baseId}
          className={cn(
            'relative w-full bg-white rounded-lg shadow-xl',
            'transform transition-all duration-200',
            SIZE_CLASSES[size],
            className
          )}
        >
          {hasHeader && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                {title && (
                  <h2 id={titleId} className="text-lg font-semibold text-gray-900">
                    {title}
                  </h2>
                )}
                {header}
              </div>

              {showCloseButton && (
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={handleClose}
                  className={cn(
                    'rounded-md p-1 text-gray-400',
                    'hover:text-gray-500 hover:bg-gray-100',
                    'focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2',
                    'transition-colors'
                  )}
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {description && (
              <p id={descriptionId} className="text-sm text-gray-600">
                {description}
              </p>
            )}
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(overlay, document.body);
};

Modal.displayName = 'Modal';

export default Modal;
