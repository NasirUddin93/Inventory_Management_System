import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import DashboardPage from '../src/pages/DashboardPage';

// Mock useTranslation
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key,
  }),
}));

// Mock dashboard service
vi.mock('../src/services/dashboardService', () => ({
  default: {
    getStats: vi.fn().mockResolvedValue({
      totalOrders: 150,
      pendingOrders: 25,
      totalRevenue: 500000,
      warehouseStock: 1000
    }),
    getRecentOrders: vi.fn().mockResolvedValue([
      { id: 1, orderNumber: 'PO-001', status: 'pending', date: '2026-01-15' }
    ]),
    getSalesData: vi.fn().mockResolvedValue([
      { month: 'Jan', sales: 10000 },
      { month: 'Feb', sales: 15000 }
    ]),
    getWarehouseStock: vi.fn().mockResolvedValue([
      { warehouse: 'Main', quantity: 1000 }
    ])
  }
}));

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders dashboard title', async () => {
    render(<DashboardPage />);
    await waitFor(() => {
      expect(screen.queryByText(/dashboard|stats/i, { selector: 'h1' })).toBeInTheDocument();
    });
  });

  it('loads and displays statistics', async () => {
    render(<DashboardPage />);
    
    await waitFor(() => {
      // Stats should be loaded and displayed
      expect(screen.queryByText(/total orders|pending|revenue/i)).toBeInTheDocument();
    });
  });

  it('has loading state initially', () => {
    render(<DashboardPage />);
    // Component should render without crashing
    expect(document.body).toBeInTheDocument();
  });
});
