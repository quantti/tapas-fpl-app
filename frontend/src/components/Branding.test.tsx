import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { Changelog } from '../views/Changelog';

import { Footer } from './Footer';
import { Header } from './Header';

vi.mock('src/config', () => ({
  BRANDING: { leagueName: 'Example League', ownerName: 'Example Owner' },
}));
vi.mock('hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: vi.fn() }),
}));
vi.mock('hooks/useManagerId', () => ({
  useManagerId: () => ({ isLoggedIn: false, clearManagerId: vi.fn() }),
}));

describe('configured display names', () => {
  it('shows the configured owner in the footer', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Example Owner');
  });

  it('shows the configured league in the header', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    expect(screen.getByRole('link', { name: 'Example League' })).toHaveAttribute('href', '/');
  });

  it('shows the configured league on the changelog page', () => {
    render(<Changelog />);
    expect(screen.getByText('Updates and improvements to Example League')).toBeInTheDocument();
  });
});
