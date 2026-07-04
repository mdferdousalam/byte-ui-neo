/**
 * Accordion Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (button headers with aria-expanded/aria-controls,
 *   region panels with aria-labelledby)
 * - Single or multiple panel expansion
 * - Collapsible mode (allow all panels closed)
 * - Controlled (`expanded`) and uncontrolled (`item.defaultExpanded`) usage
 * - Disabled panels support
 * - Keyboard navigation (ArrowUp/Down, Home/End) that skips disabled headers;
 *   Enter/Space toggle natively via the button element
 *
 * @example
 * ```tsx
 * const items = [
 *   {
 *     id: '1',
 *     title: 'What is HikmaUI?',
 *     content: <p>HikmaUI is a zero-dependency component library.</p>,
 *     defaultExpanded: true,
 *   },
 *   {
 *     id: '2',
 *     title: 'How do I install it?',
 *     content: <p>Run: pnpm add @hikmaui/components</p>,
 *   },
 * ];
 *
 * <Accordion items={items} allowMultiple />
 * ```
 */

import React, {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn } from '@hikmaui/core';
import { KEYS } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface AccordionItem {
  /** Unique identifier */
  id: string;
  /** Panel header/title */
  title: string;
  /** Panel content */
  content: React.ReactNode;
  /** Whether panel is initially expanded (uncontrolled) */
  defaultExpanded?: boolean;
  /** Whether panel is disabled */
  disabled?: boolean;
}

export interface AccordionProps extends BaseComponentProps {
  /** Accordion items */
  items: AccordionItem[];
  /** Allow multiple panels to be expanded simultaneously */
  allowMultiple?: boolean;
  /** Allow all panels to be collapsed */
  collapsible?: boolean;
  /** Controlled set of expanded item ids */
  expanded?: string[];
  /** Callback when panel expansion changes */
  onChange?: (expandedIds: string[]) => void;
}

const chevronPath =
  'M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z';

const containerClasses =
  'hikma-accordion border border-gray-200 rounded-lg divide-y divide-gray-200';

const headerClasses = (isDisabled?: boolean) =>
  cn(
    'flex items-center justify-between w-full px-4 py-3',
    'text-sm text-gray-900',
    'transition-colors',
    !isDisabled && 'hover:bg-gray-50',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset',
    isDisabled && 'opacity-50 cursor-not-allowed'
  );

const iconClasses = (isExpanded: boolean) =>
  cn(
    'h-5 w-5 flex-shrink-0 transition-transform duration-200',
    isExpanded && 'rotate-180'
  );

/**
 * Build the initial expanded set from each item's `defaultExpanded`.
 * When `allowMultiple` is false, keep only the first expanded item.
 */
function initialExpanded(
  items: AccordionItem[],
  allowMultiple: boolean | undefined
): Set<string> {
  const expanded = new Set<string>();
  items.forEach((item) => {
    if (item.defaultExpanded && !item.disabled) {
      expanded.add(item.id);
    }
  });
  if (!allowMultiple && expanded.size > 1) {
    const first = Array.from(expanded)[0];
    expanded.clear();
    expanded.add(first);
  }
  return expanded;
}

export const Accordion: React.FC<AccordionProps> = (props) => {
  const {
    items,
    allowMultiple = false,
    collapsible = false,
    expanded: controlledExpanded,
    onChange,
    className,
    id,
    ariaLabel,
    dataTestId,
  } = props;

  const isControlled = controlledExpanded !== undefined;
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState<Set<string>>(
    () => initialExpanded(items, allowMultiple)
  );
  const expandedIds = isControlled
    ? new Set(controlledExpanded)
    : uncontrolledExpanded;

  const headerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggle = useCallback(
    (itemId: string) => {
      const item = items.find((i) => i.id === itemId);
      if (!item || item.disabled) return;

      const next = new Set(expandedIds);
      const isCurrentlyExpanded = next.has(itemId);

      if (isCurrentlyExpanded) {
        // Only allow collapsing if collapsible, or another panel stays open.
        if (collapsible || next.size > 1) {
          next.delete(itemId);
        }
      } else {
        if (!allowMultiple) {
          next.clear();
        }
        next.add(itemId);
      }

      if (!isControlled) {
        setUncontrolledExpanded(next);
      }
      onChange?.(Array.from(next));
    },
    [allowMultiple, collapsible, expandedIds, isControlled, items, onChange]
  );

  const firstEnabledIndex = () => items.findIndex((item) => !item.disabled);

  const lastEnabledIndex = () => {
    for (let i = items.length - 1; i >= 0; i -= 1) {
      if (!items[i]?.disabled) return i;
    }
    return 0;
  };

  const nextEnabledIndex = (from: number, direction: number) => {
    const total = items.length;
    let next = from;
    for (let i = 0; i < total; i += 1) {
      next = (next + direction + total) % total;
      if (!items[next]?.disabled) return next;
    }
    return from;
  };

  const focusHeader = (index: number) => {
    if (index >= 0) headerRefs.current[index]?.focus();
  };

  const handleKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let newIndex = currentIndex;

    switch (event.key) {
      case KEYS.ARROW_DOWN:
        event.preventDefault();
        newIndex = nextEnabledIndex(currentIndex, 1);
        break;
      case KEYS.ARROW_UP:
        event.preventDefault();
        newIndex = nextEnabledIndex(currentIndex, -1);
        break;
      case KEYS.HOME:
        event.preventDefault();
        newIndex = firstEnabledIndex();
        break;
      case KEYS.END:
        event.preventDefault();
        newIndex = lastEnabledIndex();
        break;
      default:
        return;
    }

    if (newIndex !== currentIndex) {
      focusHeader(newIndex);
    }
  };

  return (
    <div
      id={id}
      role="region"
      aria-label={ariaLabel}
      className={cn(containerClasses, className)}
      data-testid={dataTestId}
    >
      {items.map((item, index) => {
        const isExpanded = expandedIds.has(item.id);
        const headerId = `accordion-header-${item.id}`;
        const contentId = `accordion-content-${item.id}`;

        return (
          <div key={item.id} className="hikma-accordion-item">
            <button
              ref={(el) => {
                headerRefs.current[index] = el;
              }}
              type="button"
              id={headerId}
              aria-controls={contentId}
              aria-expanded={isExpanded}
              aria-disabled={item.disabled || undefined}
              disabled={item.disabled}
              className={headerClasses(item.disabled)}
              onClick={() => toggle(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="flex-1 text-left font-medium">{item.title}</span>
              <span aria-hidden="true" className={iconClasses(isExpanded)}>
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d={chevronPath} clipRule="evenodd" />
                </svg>
              </span>
            </button>

            <div
              id={contentId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isExpanded}
              className={isExpanded ? 'block' : 'hidden'}
            >
              <div className="px-4 py-3 text-sm text-gray-700">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

Accordion.displayName = 'Accordion';

export default Accordion;
