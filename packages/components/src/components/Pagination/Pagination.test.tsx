import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('renders a navigation landmark labelled Pagination', () => {
    render(<Pagination currentPage={1} totalPages={5} />);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });

  it('renders a button for each page when the range is small', () => {
    render(<Pagination currentPage={1} totalPages={5} showPrevNext={false} />);
    for (const page of [1, 2, 3, 4, 5]) {
      expect(
        screen.getByRole('button', { name: `Go to page ${page}` })
      ).toBeInTheDocument();
    }
  });

  it('fires onPageChange with the page number when a page is clicked', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Go to page 3' }));
    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('does not fire onPageChange when the current page is clicked', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Go to page 2' }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('marks the current page with aria-current="page"', () => {
    render(<Pagination currentPage={3} totalPages={5} showPrevNext={false} />);
    const current = screen.getByRole('button', { name: 'Go to page 3' });
    expect(current).toHaveAttribute('aria-current', 'page');

    const other = screen.getByRole('button', { name: 'Go to page 2' });
    expect(other).not.toHaveAttribute('aria-current');
  });

  it('disables the previous button on the first page', () => {
    render(<Pagination currentPage={1} totalPages={5} />);
    expect(
      screen.getByRole('button', { name: 'Go to previous page' })
    ).toBeDisabled();
  });

  it('disables the next button on the last page', () => {
    render(<Pagination currentPage={5} totalPages={5} />);
    expect(
      screen.getByRole('button', { name: 'Go to next page' })
    ).toBeDisabled();
  });

  it('renders an ellipsis for large page ranges', () => {
    render(<Pagination currentPage={10} totalPages={50} showPrevNext={false} />);
    // Smart ellipsis: first, ..., 9, 10, 11, ..., 50
    expect(screen.getAllByText('...').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: 'Go to page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to page 50' })).toBeInTheDocument();
    // Distant pages are collapsed behind the ellipsis
    expect(
      screen.queryByRole('button', { name: 'Go to page 25' })
    ).not.toBeInTheDocument();
  });

  it('merges a user className onto the nav', () => {
    render(<Pagination currentPage={1} totalPages={3} className="custom-x" />);
    expect(screen.getByRole('navigation').className).toContain('custom-x');
  });

  it('renders results info when totalItems is provided', () => {
    render(
      <Pagination currentPage={2} totalPages={20} totalItems={200} pageSize={10} />
    );
    expect(
      screen.getByText('Showing 11 to 20 of 200 results')
    ).toBeInTheDocument();
  });

  it('renders first/last buttons when showFirstLast is set and fires the right page', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        currentPage={3}
        totalPages={10}
        showFirstLast
        onPageChange={onPageChange}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Go to first page' }));
    expect(onPageChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole('button', { name: 'Go to last page' }));
    expect(onPageChange).toHaveBeenCalledWith(10);
  });

  it('fires onPageSizeChange from the page size selector', () => {
    const onPageSizeChange = vi.fn();
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        pageSize={10}
        pageSizeOptions={[10, 25, 50]}
        showPageSize
        onPageSizeChange={onPageSizeChange}
      />
    );
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '25' } });
    expect(onPageSizeChange).toHaveBeenCalledWith(25);
  });
});
