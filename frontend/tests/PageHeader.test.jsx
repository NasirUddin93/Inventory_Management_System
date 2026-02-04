import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PageHeader from '../src/components/PageHeader';

describe('PageHeader', () => {
  it('renders title', () => {
    render(<PageHeader title="Dashboard" />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('renders breadcrumbs when provided', () => {
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      { label: 'Purchase Orders', href: '/purchase-orders' }
    ];
    
    render(<PageHeader title="Create PO" breadcrumbs={breadcrumbs} />);
    
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Purchase Orders')).toBeInTheDocument();
  });

  it('renders action buttons', () => {
    const actions = [
      { label: 'Add New', onClick: () => {} }
    ];
    
    render(<PageHeader title="Orders" actions={actions} />);
    expect(screen.getByText('Add New')).toBeInTheDocument();
  });

  it('renders without optional props', () => {
    const { container } = render(<PageHeader title="Simple Header" />);
    expect(container).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<PageHeader title="Accessible Header" />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });
});
