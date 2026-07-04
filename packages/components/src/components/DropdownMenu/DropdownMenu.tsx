/**
 * Dropdown Menu Component - React
 * Idiomatic React implementation rendering real JSX through a portal.
 *
 * Features:
 * - WCAG AA compliant (aria-haspopup/aria-expanded trigger, role="menu",
 *   role="menuitem", role="separator", group labels)
 * - Full keyboard navigation (ArrowUp/Down, Home/End, Enter/Space, Escape)
 *   that skips separators, labels, and disabled items
 * - Icons, keyboard shortcuts, and checkable menu items
 * - Separators and section labels
 * - Portal rendering into document.body for z-index management
 * - Click outside / Escape to close, with focus returned to the trigger
 * - Controlled trigger positioning (bottom/top, start/end)
 *
 * @example
 * ```tsx
 * const items: DropdownMenuItemType[] = [
 *   { id: '1', label: 'Profile', icon: <UserIcon />, onClick: () => {} },
 *   { type: 'separator' },
 *   { type: 'label', label: 'Danger zone' },
 *   { id: '2', label: 'Delete', shortcut: '⌘⌫', disabled: true, onClick: () => {} },
 * ];
 *
 * <DropdownMenu trigger={<Button>Open menu</Button>} items={items} />
 * ```
 */

import React, {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@hikmaui/core';
import { KEYS } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';
import { useClickOutside, useEscapeKey } from '../../lib/accessibility';

/**
 * An actionable menu item. Rendered as `role="menuitem"`.
 */
export interface DropdownMenuItem {
  /** Unique identifier */
  id: string;
  /** Menu item label */
  label: string;
  /** Icon (React node) */
  icon?: React.ReactNode;
  /** Keyboard shortcut display */
  shortcut?: string;
  /** Whether item is disabled */
  disabled?: boolean;
  /** Whether item is checked (for checkable items) */
  checked?: boolean;
  /** Whether item is checkable */
  checkable?: boolean;
  /** Selection handler (fires on click / Enter / Space) */
  onClick?: () => void;
}

/**
 * A visual divider between groups of items. Rendered as `role="separator"`.
 */
export interface DropdownMenuSeparator {
  type: 'separator';
}

/**
 * A non-interactive section heading. Rendered as a group label.
 */
export interface DropdownMenuLabel {
  type: 'label';
  label: string;
}

/**
 * Union of everything that can appear in a menu: an action item, a
 * separator, or a section label. The presence of a `type` discriminant
 * distinguishes separators/labels from action items.
 */
export type DropdownMenuItemType =
  | DropdownMenuItem
  | DropdownMenuSeparator
  | DropdownMenuLabel;

export interface DropdownMenuProps extends BaseComponentProps {
  /** Menu items */
  items: DropdownMenuItemType[];
  /**
   * Trigger element rendered by the component. Clicking it (or pressing
   * Enter/Space/ArrowDown while focused) toggles the menu.
   */
  trigger: React.ReactNode;
  /** Menu position relative to trigger */
  position?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  /** Callback when menu closes */
  onClose?: () => void;
}

/** Type guard: is this entry an actionable menu item (not a separator/label)? */
function isActionItem(item: DropdownMenuItemType): item is DropdownMenuItem {
  return !('type' in item);
}

const menuClasses = cn(
  'min-w-[200px] max-w-[280px]',
  'bg-white border border-gray-200 rounded-lg shadow-lg',
  'py-1',
  'outline-none'
);

const menuItemClasses = (disabled: boolean | undefined) =>
  cn(
    'flex items-center gap-2 px-3 py-2',
    'text-sm text-gray-700',
    'cursor-pointer transition-colors',
    !disabled && 'hover:bg-gray-100 focus:bg-gray-100 focus:outline-none',
    disabled && 'opacity-50 cursor-not-allowed'
  );

const CheckIcon: React.FC<{ visible: boolean }> = ({ visible }) => (
  <span
    className="h-4 w-4 flex-shrink-0"
    style={{ opacity: visible ? 1 : 0 }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  </span>
);

/**
 * Compute the fixed position of the menu relative to the trigger rect.
 */
function computeMenuStyle(
  triggerRect: DOMRect,
  menuRect: { width: number; height: number },
  position: NonNullable<DropdownMenuProps['position']>
): React.CSSProperties {
  let top = 0;
  let left = 0;

  switch (position) {
    case 'bottom-start':
      top = triggerRect.bottom + 4;
      left = triggerRect.left;
      break;
    case 'bottom-end':
      top = triggerRect.bottom + 4;
      left = triggerRect.right - menuRect.width;
      break;
    case 'top-start':
      top = triggerRect.top - menuRect.height - 4;
      left = triggerRect.left;
      break;
    case 'top-end':
      top = triggerRect.top - menuRect.height - 4;
      left = triggerRect.right - menuRect.width;
      break;
  }

  return { position: 'fixed', top: `${top}px`, left: `${left}px`, zIndex: 9999 };
}

export const DropdownMenu: React.FC<DropdownMenuProps> = (props) => {
  const {
    items,
    trigger,
    position = 'bottom-start',
    onClose,
    className,
    id,
    ariaLabel,
    dataTestId,
  } = props;

  const generatedId = useId();
  const baseId = id ?? `hikma-dropdown-${generatedId}`;
  const menuId = `${baseId}-menu`;

  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 9999,
    visibility: 'hidden',
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Refs to the focusable (actionable, non-disabled) menu items, in DOM order.
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const focusedIndexRef = useRef<number>(-1);

  // Local checked state so checkable items visibly toggle, seeded from props.
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>({});

  const handleClose = useCallback(() => {
    setOpen((wasOpen) => {
      if (wasOpen) {
        onClose?.();
      }
      return false;
    });
  }, [onClose]);

  const closeAndRefocusTrigger = useCallback(() => {
    handleClose();
    triggerRef.current?.focus();
  }, [handleClose]);

  // Close on click outside (of both trigger and menu) and on Escape.
  useClickOutside(menuRef, handleClose, open);
  useEscapeKey(closeAndRefocusTrigger, open);

  // The subset of items that are focusable via keyboard nav.
  const focusableItems = items.filter(
    (item): item is DropdownMenuItem => isActionItem(item) && !item.disabled
  );

  const focusItemAt = useCallback((index: number) => {
    const el = itemRefs.current[index];
    if (el) {
      focusedIndexRef.current = index;
      el.focus();
    }
  }, []);

  // Position the menu and focus the first item once it opens.
  useEffect(() => {
    if (!open) {
      focusedIndexRef.current = -1;
      return;
    }

    const triggerEl = triggerRef.current;
    const menuEl = menuRef.current;
    if (triggerEl && menuEl) {
      const triggerRect = triggerEl.getBoundingClientRect();
      const menuRect = {
        width: menuEl.offsetWidth,
        height: menuEl.offsetHeight,
      };
      setMenuStyle({ ...computeMenuStyle(triggerRect, menuRect, position), visibility: 'visible' });
    }

    // Focus the first focusable item.
    if (itemRefs.current.length > 0) {
      focusItemAt(0);
    }
  }, [open, position, focusItemAt]);

  const toggle = useCallback(() => {
    setOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return true;
    });
  }, [onClose]);

  const selectItem = useCallback(
    (item: DropdownMenuItem) => {
      if (item.disabled) return;

      if (item.checkable) {
        setCheckedState((prev) => {
          const current = prev[item.id] ?? item.checked ?? false;
          return { ...prev, [item.id]: !current };
        });
      }

      item.onClick?.();
      handleClose();
    },
    [handleClose]
  );

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const count = itemRefs.current.filter(Boolean).length;
    const currentIndex = focusedIndexRef.current;

    switch (event.key) {
      case KEYS.ARROW_DOWN: {
        event.preventDefault();
        if (count === 0) return;
        const next = currentIndex < 0 ? 0 : (currentIndex + 1) % count;
        focusItemAt(next);
        break;
      }
      case KEYS.ARROW_UP: {
        event.preventDefault();
        if (count === 0) return;
        const prev = currentIndex <= 0 ? count - 1 : currentIndex - 1;
        focusItemAt(prev);
        break;
      }
      case KEYS.HOME:
        event.preventDefault();
        if (count > 0) focusItemAt(0);
        break;
      case KEYS.END:
        event.preventDefault();
        if (count > 0) focusItemAt(count - 1);
        break;
      case KEYS.ENTER:
      case KEYS.SPACE: {
        event.preventDefault();
        const item = focusableItems[currentIndex];
        if (item) selectItem(item);
        break;
      }
      default:
        break;
    }
  };

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open && (event.key === KEYS.ARROW_DOWN || event.key === KEYS.ENTER || event.key === KEYS.SPACE)) {
      event.preventDefault();
      setOpen(true);
    }
  };

  // Reset the refs array each render so indices stay in sync with the items.
  itemRefs.current = [];
  let focusableCursor = 0;

  const menu = open
    ? createPortal(
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={ariaLabel}
          tabIndex={-1}
          className={cn(menuClasses, 'transition-all duration-200', className)}
          style={menuStyle}
          onKeyDown={handleMenuKeyDown}
        >
          {items.map((item, index) => {
            if (!isActionItem(item)) {
              if (item.type === 'separator') {
                return (
                  <div
                    key={`separator-${index}`}
                    role="separator"
                    className="h-px bg-gray-200 my-1"
                  />
                );
              }
              // label
              return (
                <div
                  key={`label-${index}`}
                  role="presentation"
                  className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide"
                >
                  {item.label}
                </div>
              );
            }

            const isChecked = checkedState[item.id] ?? item.checked ?? false;
            const refIndex = item.disabled ? -1 : focusableCursor;
            if (!item.disabled) focusableCursor += 1;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  if (!item.disabled) itemRefs.current[refIndex] = el;
                }}
                role="menuitem"
                tabIndex={item.disabled ? -1 : 0}
                aria-disabled={item.disabled || undefined}
                aria-checked={item.checkable ? isChecked : undefined}
                className={menuItemClasses(item.disabled)}
                onClick={(event) => {
                  event.stopPropagation();
                  selectItem(item);
                }}
                onFocus={() => {
                  if (!item.disabled) focusedIndexRef.current = refIndex;
                }}
              >
                {item.checkable && <CheckIcon visible={isChecked} />}
                {item.icon && (
                  <span className="h-4 w-4 flex-shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="text-xs text-gray-400 ml-4">{item.shortcut}</span>
                )}
              </div>
            );
          })}
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        id={baseId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        data-testid={dataTestId}
        className="hikma-dropdown-trigger inline-flex"
        onClick={(event) => {
          event.stopPropagation();
          toggle();
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger}
      </button>
      {menu}
    </>
  );
};

DropdownMenu.displayName = 'DropdownMenu';

export default DropdownMenu;
