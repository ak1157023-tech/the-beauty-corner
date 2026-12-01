import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header.jsx';

const categories = [
  { id: 1, slug: 'women', name: 'Women', children: [{ id: 11, slug: 'dresses', name: 'Dresses' }] },
];

const renderHeader = (props = {}) =>
  render(
    <MemoryRouter>
      <Header categories={categories} {...props} />
    </MemoryRouter>,
  );

describe('Header', () => {
  it('shows the main navigation links', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: 'New Arrivals' })).toHaveAttribute('href', '/new-arrivals');
    expect(screen.getByRole('link', { name: 'Women' })).toHaveAttribute('href', '/women');
    expect(screen.getByRole('link', { name: 'Dresses' })).toHaveAttribute('href', '/women/dresses');
  });

  it('shows the live bag count only when the bag has items', () => {
    const { unmount } = renderHeader({ itemCount: 0 });
    expect(screen.queryByText('3')).not.toBeInTheDocument();
    unmount();
    renderHeader({ itemCount: 3 });
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    renderHeader();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(screen.getByRole('dialog', { name: 'Menu' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
