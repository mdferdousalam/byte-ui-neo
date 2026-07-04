/**
 * Tabs Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * Features:
 * - WCAG AA compliant (tablist/tab/tabpanel roles, roving tabindex)
 * - Horizontal and vertical orientations
 * - Animated sliding indicator (CSS transforms, measured from the DOM)
 * - Keyboard navigation (arrows, Home/End) that skips disabled tabs
 * - Controlled (activeIndex) and uncontrolled (defaultActiveIndex) usage
 * - Disabled tabs support
 *
 * @example
 * ```tsx
 * const items = [
 *   { id: '1', label: 'Tab 1', content: <div>Content 1</div> },
 *   { id: '2', label: 'Tab 2', content: <div>Content 2</div> },
 *   { id: '3', label: 'Tab 3', content: <div>Content 3</div>, disabled: true },
 * ];
 *
 * <Tabs items={items} defaultActiveIndex={0} />
 * <Tabs items={items} orientation="vertical" />
 * ```
 */

import React, {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { cn } from '@hikmaui/core';
import { KEYS } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export interface TabItem {
  /** Unique identifier */
  id: string;
  /** Tab label */
  label: string;
  /** Tab panel content */
  content: React.ReactNode;
  /** Whether tab is disabled */
  disabled?: boolean;
}

export interface TabsProps extends BaseComponentProps {
  /** Tab items */
  items: TabItem[];
  /** Default active tab index (uncontrolled) */
  defaultActiveIndex?: number;
  /** Controlled active index */
  activeIndex?: number;
  /** Orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Callback when tab changes */
  onChange?: (index: number, tab: TabItem) => void;
}

const containerClasses = (orientation: 'horizontal' | 'vertical') =>
  cn('hikma-tabs', orientation === 'vertical' ? 'flex gap-4' : '');

const tabListClasses = (orientation: 'horizontal' | 'vertical') =>
  cn(
    'relative flex',
    orientation === 'vertical'
      ? 'flex-col border-r border-gray-200'
      : 'border-b border-gray-200'
  );

const indicatorClasses = (orientation: 'horizontal' | 'vertical') =>
  cn(
    'absolute bg-blue-600 transition-all duration-200 ease-out',
    orientation === 'vertical' ? 'right-0 w-0.5' : 'bottom-0 h-0.5'
  );

const tabClasses = (
  isActive: boolean,
  isDisabled: boolean | undefined,
  orientation: 'horizontal' | 'vertical'
) =>
  cn(
    'px-4 py-2 text-sm font-medium transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
    isActive ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900',
    isDisabled && 'opacity-50 cursor-not-allowed',
    orientation === 'vertical' ? 'text-left' : ''
  );

export const Tabs: React.FC<TabsProps> = (props) => {
  const {
    items,
    defaultActiveIndex,
    activeIndex: controlledActiveIndex,
    orientation = 'horizontal',
    onChange,
    className,
    id,
    ariaLabel,
    dataTestId,
  } = props;

  const isControlled = controlledActiveIndex !== undefined;
  const [uncontrolledIndex, setUncontrolledIndex] = useState<number>(
    controlledActiveIndex ?? defaultActiveIndex ?? 0
  );
  const activeIndex = isControlled
    ? (controlledActiveIndex as number)
    : uncontrolledIndex;

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});

  // Measure and position the animated indicator relative to the active tab.
  useLayoutEffect(() => {
    const tabList = tabListRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!tabList || !activeTab) return;

    const listRect = tabList.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();

    if (orientation === 'vertical') {
      setIndicatorStyle({
        top: `${tabRect.top - listRect.top}px`,
        height: `${tabRect.height}px`,
      });
    } else {
      setIndicatorStyle({
        left: `${tabRect.left - listRect.left}px`,
        width: `${tabRect.width}px`,
      });
    }
  }, [activeIndex, orientation, items]);

  const selectTab = useCallback(
    (index: number, focusTab = false) => {
      const item = items[index];
      if (!item || item.disabled || index === activeIndex) {
        if (focusTab) tabRefs.current[index]?.focus();
        return;
      }
      if (!isControlled) {
        setUncontrolledIndex(index);
      }
      if (focusTab) {
        tabRefs.current[index]?.focus();
      }
      onChange?.(index, item);
    },
    [activeIndex, isControlled, items, onChange]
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

  const handleKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const isVertical = orientation === 'vertical';
    const nextKey = isVertical ? KEYS.ARROW_DOWN : KEYS.ARROW_RIGHT;
    const prevKey = isVertical ? KEYS.ARROW_UP : KEYS.ARROW_LEFT;
    let newIndex = currentIndex;

    switch (event.key) {
      case nextKey:
        event.preventDefault();
        newIndex = nextEnabledIndex(currentIndex, 1);
        break;
      case prevKey:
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

    if (newIndex !== currentIndex && newIndex >= 0) {
      selectTab(newIndex, true);
    }
  };

  return (
    <div
      id={id}
      className={cn(containerClasses(orientation), className)}
      data-testid={dataTestId}
    >
      <div
        ref={tabListRef}
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation={orientation}
        className={tabListClasses(orientation)}
      >
        <div className={indicatorClasses(orientation)} style={indicatorStyle} />
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
              aria-selected={isActive}
              aria-disabled={item.disabled || undefined}
              disabled={item.disabled}
              tabIndex={isActive ? 0 : -1}
              className={tabClasses(isActive, item.disabled, orientation)}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`panel-${item.id}`}
              aria-labelledby={`tab-${item.id}`}
              tabIndex={0}
              hidden={!isActive}
              className={isActive ? 'block' : 'hidden'}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

Tabs.displayName = 'Tabs';

export default Tabs;
