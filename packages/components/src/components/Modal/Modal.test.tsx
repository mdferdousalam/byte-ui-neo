import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from './Modal';

describe('Modal', () => {
  it('does not render content when closed', () => {
    render(
      <Modal open={false} title="Hidden">
        <p>Body content</p>
      </Modal>
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText('Body content')).not.toBeInTheDocument();
  });

  it('renders a dialog with aria-modal when open', () => {
    render(
      <Modal open title="My Title">
        <p>Body content</p>
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByText('Body content')).toBeInTheDocument();
  });

  it('associates the title via aria-labelledby', () => {
    render(
      <Modal open title="Accessible Title">
        <p>Content</p>
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = screen.getByRole('heading', { name: 'Accessible Title' });
    expect(heading.id).toBe(labelledBy);
  });

  it('merges a user className onto the dialog', () => {
    render(
      <Modal open title="Styled" className="custom-x">
        <p>Content</p>
      </Modal>
    );
    expect(screen.getByRole('dialog').className).toContain('custom-x');
  });

  it('triggers onClose when Escape is pressed (closeOnEscape default)', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Esc">
        <p>Content</p>
      </Modal>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not trigger onClose on Escape when closeOnEscape is false', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} closeOnEscape={false} title="No Esc">
        <p>Content</p>
      </Modal>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('triggers onClose when the backdrop is clicked (closeOnBackdropClick default)', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Backdrop">
        <p>Content</p>
      </Modal>
    );
    const backdrop = document.querySelector('[aria-hidden="true"]') as HTMLElement;
    expect(backdrop).toBeTruthy();
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not trigger onClose on backdrop click when disabled', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} closeOnBackdropClick={false} title="No Backdrop">
        <p>Content</p>
      </Modal>
    );
    const backdrop = document.querySelector('[aria-hidden="true"]') as HTMLElement;
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('triggers onClose when the close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Closeable">
        <p>Content</p>
      </Modal>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('hides the close button when showCloseButton is false', () => {
    render(
      <Modal open showCloseButton={false} title="No Close">
        <p>Content</p>
      </Modal>
    );
    expect(screen.queryByRole('button', { name: 'Close modal' })).not.toBeInTheDocument();
  });

  it('renders custom header and footer content', () => {
    render(
      <Modal
        open
        title="With Extras"
        header={<span data-testid="hdr">extra header</span>}
        footer={<span data-testid="ftr">extra footer</span>}
      >
        <p>Content</p>
      </Modal>
    );
    expect(screen.getByTestId('hdr')).toBeInTheDocument();
    expect(screen.getByTestId('ftr')).toBeInTheDocument();
  });
});
