import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, render, screen, fireEvent } from '@testing-library/react';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  const advance = (ms: number) => {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  };

  it('renders the trigger child', () => {
    render(
      <Tooltip content="Help">
        <button>Trigger</button>
      </Tooltip>
    );
    expect(screen.getByRole('button', { name: 'Trigger' })).toBeInTheDocument();
  });

  it('is hidden initially', () => {
    render(
      <Tooltip content="Help">
        <button>Trigger</button>
      </Tooltip>
    );
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('appears with role="tooltip" on mouseenter after the show delay', () => {
    render(
      <Tooltip content="Help text" showDelay={200}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.mouseEnter(trigger);
    // Not shown until the delay elapses.
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    advance(200);
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toBeInTheDocument();
    expect(tooltip).toHaveTextContent('Help text');
  });

  it('appears on keyboard focus of the trigger', () => {
    render(
      <Tooltip content="Focus help" showDelay={200}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.focus(trigger);
    advance(200);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('links the trigger to the tooltip via aria-describedby when shown', () => {
    render(
      <Tooltip content="Described" showDelay={200}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');
    expect(trigger).not.toHaveAttribute('aria-describedby');

    fireEvent.focus(trigger);
    advance(200);

    const tooltip = screen.getByRole('tooltip');
    expect(trigger.getAttribute('aria-describedby')).toBe(tooltip.id);
    expect(tooltip.id).toBeTruthy();
  });

  it('hides on mouseleave after the hide delay', () => {
    render(
      <Tooltip content="Help" showDelay={200} hideDelay={100}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.mouseEnter(trigger);
    advance(200);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.mouseLeave(trigger);
    advance(100);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('hides on blur of the trigger', () => {
    render(
      <Tooltip content="Help" showDelay={200} hideDelay={0}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.focus(trigger);
    advance(200);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.blur(trigger);
    advance(0);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('hides on Escape', () => {
    render(
      <Tooltip content="Help" showDelay={200}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.focus(trigger);
    advance(200);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('does not show when disabled', () => {
    render(
      <Tooltip content="Help" showDelay={200} disabled>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');

    fireEvent.mouseEnter(trigger);
    advance(200);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger).not.toHaveAttribute('aria-describedby');
  });

  it('preserves the child\'s own event handlers', () => {
    const onMouseEnter = vi.fn();
    render(
      <Tooltip content="Help" showDelay={200}>
        <button onMouseEnter={onMouseEnter}>Trigger</button>
      </Tooltip>
    );
    fireEvent.mouseEnter(screen.getByRole('button'));
    expect(onMouseEnter).toHaveBeenCalledTimes(1);
    // Flush the pending show timer so the state update stays inside act(...).
    advance(200);
  });

  it('merges a user className onto the tooltip', () => {
    render(
      <Tooltip content="Help" showDelay={0} className="custom-tt">
        <button>Trigger</button>
      </Tooltip>
    );
    fireEvent.focus(screen.getByRole('button'));
    advance(0);
    expect(screen.getByRole('tooltip').className).toContain('custom-tt');
  });

  it('does not leak timers after unmount', () => {
    const { unmount } = render(
      <Tooltip content="Help" showDelay={200}>
        <button>Trigger</button>
      </Tooltip>
    );
    fireEvent.mouseEnter(screen.getByRole('button'));
    // Unmount with a pending show timer — should not throw when it fires.
    unmount();
    expect(() => advance(200)).not.toThrow();
  });
});
