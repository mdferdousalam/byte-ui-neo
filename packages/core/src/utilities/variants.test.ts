import { describe, it, expect } from 'vitest';
import { cva, createVariants } from './variants';

describe('cva / createVariants', () => {
  const button = cva({
    base: 'btn',
    variants: {
      variant: { primary: 'btn-primary', secondary: 'btn-secondary' },
      size: { sm: 'btn-sm', lg: 'btn-lg' },
      fullWidth: { true: 'w-full', false: '' },
    },
    compoundVariants: [{ variant: 'primary', size: 'lg', class: 'btn-hero' }],
    defaultVariants: { variant: 'primary', size: 'sm', fullWidth: 'false' },
  });

  it('applies base + default variants when called with no args', () => {
    const result = button();
    expect(result).toContain('btn');
    expect(result).toContain('btn-primary');
    expect(result).toContain('btn-sm');
  });

  it('overrides defaults with explicit props', () => {
    const result = button({ variant: 'secondary', size: 'lg' });
    expect(result).toContain('btn-secondary');
    expect(result).toContain('btn-lg');
    expect(result).not.toContain('btn-primary');
  });

  it('applies compound variants only when all conditions match', () => {
    expect(button({ variant: 'primary', size: 'lg' })).toContain('btn-hero');
    expect(button({ variant: 'secondary', size: 'lg' })).not.toContain('btn-hero');
  });

  it('supports boolean-like "true"/"false" string variant keys', () => {
    expect(button({ fullWidth: 'true' })).toContain('w-full');
    expect(button({ fullWidth: 'false' })).not.toContain('w-full');
  });

  it('appends a user-provided className', () => {
    expect(button({ className: 'custom-class' })).toContain('custom-class');
  });

  it('cva is an alias of createVariants', () => {
    expect(cva).toBe(createVariants);
  });
});
