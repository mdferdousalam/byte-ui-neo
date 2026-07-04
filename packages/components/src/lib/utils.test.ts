import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { composeRefs, generateId, debounce, throttle } from './utils';

describe('generateId', () => {
  it('returns unique ids', () => {
    const a = generateId();
    const b = generateId();
    expect(a).not.toBe(b);
    expect(a.length).toBeGreaterThan(0);
  });

  it('applies a prefix when given', () => {
    expect(generateId('button')).toMatch(/^button-/);
  });
});

describe('composeRefs', () => {
  it('updates both a callback ref and an object ref', () => {
    let fromCallback: unknown = null;
    const objectRef: { current: unknown } = { current: null };
    const node = { tag: 'div' };

    composeRefs<any>((n) => (fromCallback = n), objectRef)(node as any);

    expect(fromCallback).toBe(node);
    expect(objectRef.current).toBe(node);
  });

  it('ignores null/undefined refs', () => {
    expect(() =>
      composeRefs<any>(undefined, null as any)({} as any)
    ).not.toThrow();
  });
});

describe('debounce', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('invokes the function only once after the wait window', () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);
    debounced();
    debounced();
    debounced();
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('throttle', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('runs immediately then suppresses calls within the limit', () => {
    const fn = vi.fn();
    const throttled = throttle(fn, 100);
    throttled();
    throttled();
    expect(fn).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(100);
    throttled();
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
