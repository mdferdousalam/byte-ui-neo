import { describe, it, expect } from 'vitest';
import { JITCompiler } from './compiler';
import { defaultPreset } from '../presets';
import type { HikmaConfig } from '../types/config';

const config = defaultPreset as HikmaConfig;

describe('JITCompiler', () => {
  it('compiles an explicit set of utility classes to a CSS string', async () => {
    const compiler = new JITCompiler({ config, mode: 'production' });
    const css = await compiler.compile(new Set(['p-4', 'm-2']));
    expect(typeof css).toBe('string');
    expect(css.length).toBeGreaterThan(0);
  });

  it('produces stable output across repeated compiles (production cache path)', async () => {
    const compiler = new JITCompiler({ config, mode: 'production' });
    const first = await compiler.compile(new Set(['p-4', 'm-2']));
    const second = await compiler.compile(new Set(['p-4', 'm-2']));
    expect(second).toBe(first);
  });

  it('does not throw on unknown classes', async () => {
    const compiler = new JITCompiler({ config, mode: 'development' });
    await expect(
      compiler.compile(new Set(['definitely-not-a-real-utility']))
    ).resolves.toBeTypeOf('string');
  });
});
