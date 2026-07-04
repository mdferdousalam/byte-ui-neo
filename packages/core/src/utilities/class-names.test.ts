import { describe, it, expect } from 'vitest';
import { cx } from './class-names';
import { cn, merge } from './class-merge';

describe('cx', () => {
  it('joins truthy string args and skips falsy ones', () => {
    expect(cx('a', false, 'b', undefined, null, 'c')).toBe('a b c');
  });

  it('flattens arrays', () => {
    expect(cx(['a', 'b'], 'c')).toBe('a b c');
  });

  it('includes object keys whose value is truthy', () => {
    expect(cx({ a: true, b: false, c: true })).toBe('a c');
  });

  it('returns an empty string when given nothing truthy', () => {
    expect(cx(false, null, undefined)).toBe('');
  });
});

describe('cn / merge', () => {
  it('returns a string', () => {
    expect(typeof cn('a', 'b')).toBe('string');
    expect(typeof merge('a', 'b')).toBe('string');
  });

  it('keeps distinct classes', () => {
    expect(cn('px-2', 'text-center')).toContain('px-2');
    expect(cn('px-2', 'text-center')).toContain('text-center');
  });
});
