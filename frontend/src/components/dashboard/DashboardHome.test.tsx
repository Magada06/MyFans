import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DashboardHome } from './DashboardHome';

vi.mock('@/lib/dashboard', () => ({
  fetchDashboardData: vi.fn().mockResolvedValue({
    metrics: {
      totalSubscribers: 100,
      totalSubscribersChangePercent: 5,
      mrr: 500,
      mrrChangePercent: 2,
      activeSubscriptions: 80,
      activeSubscriptionsChangePercent: 1,
    },
    recentActivity: [],
  }),
}));

describe('DashboardHome responsive grid', () => {
  it('metric cards grid has single-column on mobile and 2-col on tablet classes', async () => {
    render(<DashboardHome />);

    await waitFor(() => {
      expect(screen.getByText('Total subscribers')).toBeInTheDocument();
    });

    // The grid container wrapping the three metric cards
    const grid = screen
      .getByText('Total subscribers')
      .closest('.grid');

    expect(grid).not.toBeNull();
    expect(grid?.className).toContain('grid-cols-1');
    expect(grid?.className).toContain('md:grid-cols-2');
    expect(grid?.className).toContain('lg:grid-cols-3');
  });

  it('renders all three metric cards', async () => {
    render(<DashboardHome />);

    await waitFor(() => {
      expect(screen.getByText('Total subscribers')).toBeInTheDocument();
      expect(screen.getByText('MRR')).toBeInTheDocument();
      expect(screen.getByText('Active subscriptions')).toBeInTheDocument();
    });
  });
});
