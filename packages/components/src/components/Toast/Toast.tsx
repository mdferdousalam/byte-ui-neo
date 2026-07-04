/**
 * Toast Component - React
 * Idiomatic React implementation rendering real JSX.
 *
 * This module provides both:
 *
 * 1. The `<Toast>` component — a single toast notification UI element you can
 *    render directly. It supports semantic types, an optional title, a message,
 *    action buttons, an accessible dismiss button, pause-on-hover, and
 *    auto-dismiss (a `setTimeout` cleared on unmount — no imperative DOM,
 *    no `replaceChild`, safe to unmount).
 *
 * 2. The imperative `toast(...)` / `createToast(...)` API — preserved from the
 *    original framework-agnostic implementation, but reimplemented on top of a
 *    small module-level store and a lazily-mounted `<Toaster>` portal host that
 *    React renders into `document.body`. No manual `document.createElement`.
 *
 * @example Declarative usage
 * ```tsx
 * <Toast type="success" title="Saved" message="Your profile was updated." />
 * ```
 *
 * @example Imperative usage
 * ```tsx
 * import { toast } from '@hikmaui/components';
 *
 * toast.success('Profile updated!');
 * toast.error('Failed to save');
 * toast.promise(saveData(), {
 *   loading: 'Saving...',
 *   success: 'Saved!',
 *   error: 'Failed to save',
 * });
 * ```
 */

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@hikmaui/core';
import { ARIA_ROLES } from '../../core/accessibility';
import type { BaseComponentProps } from '../../core/base-component';

export type ToastType = 'info' | 'success' | 'warning' | 'error';
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface ToastAction {
  /** Action label. */
  label: string;
  /** Action handler. */
  onClick: () => void;
}

export interface ToastProps extends BaseComponentProps {
  /** Toast type / variant. */
  type?: ToastType;
  /** Optional title. */
  title?: string;
  /** Toast message. */
  message: string;
  /** Auto-dismiss delay in milliseconds. `0` (or omitted) disables auto-dismiss. */
  duration?: number;
  /** Position (used by the imperative API / <Toaster>). */
  position?: ToastPosition;
  /** Whether the toast shows a dismiss button. Defaults to `true`. */
  dismissible?: boolean;
  /** Action buttons. */
  actions?: ToastAction[];
  /** Called when the toast is dismissed (manually, by action, or auto). */
  onDismiss?: () => void;
}

export interface ToastOptions extends Omit<ToastProps, 'message'> {
  id?: string;
}

/* -------------------------------------------------------------------------- */
/*  Styling                                                                    */
/* -------------------------------------------------------------------------- */

const typeClasses: Record<ToastType, string> = {
  info: 'bg-blue-600 border-blue-700 text-white',
  success: 'bg-green-600 border-green-700 text-white',
  warning: 'bg-yellow-600 border-yellow-700 text-white',
  error: 'bg-red-600 border-red-700 text-white',
};

const iconPaths: Record<ToastType, React.ReactNode> = {
  info: (
    <path
      fillRule="evenodd"
      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
      clipRule="evenodd"
    />
  ),
  success: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  ),
  warning: (
    <path
      fillRule="evenodd"
      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
      clipRule="evenodd"
    />
  ),
  error: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
      clipRule="evenodd"
    />
  ),
};

/* -------------------------------------------------------------------------- */
/*  <Toast> component                                                          */
/* -------------------------------------------------------------------------- */

/**
 * A single toast notification. `error` and `warning` toasts use
 * `role="alert"` (assertive); other types use `role="status"` (polite).
 */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(props, ref) {
  const {
    type = 'info',
    title,
    message,
    duration = 0,
    dismissible = true,
    actions,
    onDismiss,
    className,
    id,
    ariaLabel,
    ariaDescribedBy,
    dataTestId,
  } = props;

  const [paused, setPaused] = useState(false);

  // Keep the latest onDismiss without re-arming the timer when it changes.
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  const dismiss = useCallback(() => {
    onDismissRef.current?.();
  }, []);

  // Auto-dismiss timer — cleared on unmount, when paused (hover), or when the
  // duration changes.
  useEffect(() => {
    if (!duration || duration <= 0 || paused) {
      return undefined;
    }
    const timer = setTimeout(() => {
      onDismissRef.current?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, paused]);

  // error/warning are more urgent -> assertive alert; others -> polite status.
  const isAssertive = type === 'error' || type === 'warning';
  const role = isAssertive ? ARIA_ROLES.alert : ARIA_ROLES.status;
  const ariaLive = isAssertive ? 'assertive' : 'polite';

  return (
    <div
      ref={ref}
      role={role}
      aria-live={ariaLive}
      aria-atomic="true"
      id={id}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      data-testid={dataTestId}
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg border-2 shadow-lg',
        'min-w-[320px] max-w-[480px]',
        'transition-all duration-200',
        typeClasses[type],
        className
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex-shrink-0">
        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          {iconPaths[type]}
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        {title && <h3 className="text-sm font-semibold mb-1">{title}</h3>}
        <p className="text-sm opacity-90">{message}</p>

        {actions && actions.length > 0 && (
          <div className="flex gap-2 mt-3">
            {actions.map((action, index) => (
              <button
                key={index}
                type="button"
                className="text-sm font-medium px-3 py-1.5 rounded-md bg-white/20 hover:bg-white/30 transition-colors"
                onClick={() => {
                  action.onClick();
                  dismiss();
                }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss notification"
          className="flex-shrink-0 rounded-md p-1 hover:bg-white/20 transition-colors"
          onClick={dismiss}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
});

Toast.displayName = 'Toast';

/* -------------------------------------------------------------------------- */
/*  Imperative store  (backs the toast() / createToast() API)                  */
/* -------------------------------------------------------------------------- */

interface ToastRecord extends ToastOptions {
  id: string;
  message: string;
  position: ToastPosition;
}

const MAX_TOASTS = 5;

/**
 * Module-level toast store. A tiny observable that the <Toaster> host
 * subscribes to via `useSyncExternalStore`. React renders every toast; no
 * direct DOM manipulation happens here.
 */
class ToastStore {
  private toasts: ToastRecord[] = [];
  private listeners = new Set<() => void>();
  private counter = 0;
  private hostMounted = false;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): ToastRecord[] => this.toasts;

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  add(message: string, options: ToastOptions = {}): string {
    this.ensureHost();

    const id = options.id || `toast-${++this.counter}`;
    const position = options.position || 'top-right';

    const record: ToastRecord = {
      ...options,
      id,
      message,
      type: options.type || 'info',
      duration: options.duration ?? 5000,
      dismissible: options.dismissible !== false,
      position,
    };

    // Drop the oldest if we're at capacity.
    let next = this.toasts.filter((t) => t.id !== id);
    if (next.length >= MAX_TOASTS) {
      next = next.slice(next.length - MAX_TOASTS + 1);
    }
    this.toasts = [...next, record];
    this.emit();
    return id;
  }

  dismiss(id: string): void {
    const existing = this.toasts.find((t) => t.id === id);
    if (!existing) return;
    this.toasts = this.toasts.filter((t) => t.id !== id);
    existing.onDismiss?.();
    this.emit();
  }

  dismissAll(): void {
    const current = this.toasts;
    this.toasts = [];
    this.emit();
    current.forEach((t) => t.onDismiss?.());
  }

  /**
   * Lazily mount a single <Toaster> host into document.body the first time a
   * toast is created (mirrors the original manager's lazy container creation).
   * No-op in non-DOM environments (e.g. SSR).
   */
  private ensureHost(): void {
    if (this.hostMounted || typeof document === 'undefined') return;
    this.hostMounted = true;

    const mount = () => {
      const container = document.createElement('div');
      container.setAttribute('data-hikma-toaster', '');
      document.body.appendChild(container);
      // Rendered lazily to avoid importing react-dom/client at module scope.
      void import('react-dom/client').then(({ createRoot }) => {
        createRoot(container).render(<Toaster />);
      });
    };

    if (document.body) {
      mount();
    } else if (typeof window !== 'undefined') {
      window.addEventListener('DOMContentLoaded', mount, { once: true });
    }
  }
}

const store = new ToastStore();

/* -------------------------------------------------------------------------- */
/*  <Toaster> host — React-rendered portal, subscribed to the store            */
/* -------------------------------------------------------------------------- */

const POSITION_CLASSES: Record<ToastPosition, string> = {
  'top-left': 'top-4 left-4',
  'top-center': 'top-4 left-1/2 -translate-x-1/2',
  'top-right': 'top-4 right-4',
  'bottom-left': 'bottom-4 left-4',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
  'bottom-right': 'bottom-4 right-4',
};

const POSITION_ORDER: ToastPosition[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

/**
 * Portal host that renders every toast in the store, grouped by position.
 * Mounted lazily by the store; also exported so consumers can mount it
 * themselves (e.g. within a specific React tree) if they prefer.
 */
export const Toaster: React.FC = () => {
  const toasts = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);

  if (typeof document === 'undefined') {
    return null;
  }

  const byPosition = POSITION_ORDER.map((position) => ({
    position,
    items: toasts.filter((t) => t.position === position),
  })).filter((group) => group.items.length > 0);

  return createPortal(
    <>
      {byPosition.map(({ position, items }) => (
        <div
          key={position}
          data-hikma-toast-region={position}
          className={cn(
            'fixed z-[10000] flex flex-col gap-2 pointer-events-none',
            POSITION_CLASSES[position]
          )}
        >
          {items.map((t) => (
            <div key={t.id} className="pointer-events-auto">
              <Toast
                type={t.type}
                title={t.title}
                message={t.message}
                duration={t.duration}
                dismissible={t.dismissible}
                actions={t.actions}
                onDismiss={() => store.dismiss(t.id)}
              />
            </div>
          ))}
        </div>
      ))}
    </>,
    document.body
  );
};

Toaster.displayName = 'Toaster';

/* -------------------------------------------------------------------------- */
/*  Imperative API — same names & signatures as the original                   */
/* -------------------------------------------------------------------------- */

export const toast = {
  show: (message: string, options?: ToastOptions) => store.add(message, options),
  info: (message: string, options?: Omit<ToastOptions, 'type'>) =>
    store.add(message, { ...options, type: 'info' }),
  success: (message: string, options?: Omit<ToastOptions, 'type'>) =>
    store.add(message, { ...options, type: 'success' }),
  warning: (message: string, options?: Omit<ToastOptions, 'type'>) =>
    store.add(message, { ...options, type: 'warning' }),
  error: (message: string, options?: Omit<ToastOptions, 'type'>) =>
    store.add(message, { ...options, type: 'error' }),
  dismiss: (id: string) => store.dismiss(id),
  dismissAll: () => store.dismissAll(),
  promise: async <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    },
    options?: ToastOptions
  ): Promise<T> => {
    const id = store.add(messages.loading, { ...options, type: 'info', duration: 0 });
    try {
      const data = await promise;
      store.dismiss(id);
      const successMsg =
        typeof messages.success === 'function' ? messages.success(data) : messages.success;
      store.add(successMsg, { ...options, type: 'success' });
      return data;
    } catch (error) {
      store.dismiss(id);
      const errorMsg =
        typeof messages.error === 'function' ? messages.error(error) : messages.error;
      store.add(errorMsg, { ...options, type: 'error' });
      throw error;
    }
  },
};

/**
 * Create a toast imperatively. Preserved for API compatibility with the
 * original `createToast(props)`; enqueues the toast into the shared store and
 * returns its id.
 */
export function createToast(props: ToastProps): string {
  const { message, ...options } = props;
  return store.add(message, options);
}

export default toast;
