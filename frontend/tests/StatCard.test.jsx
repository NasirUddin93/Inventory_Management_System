import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatCard from '../src/components/StatCard';

describe('StatCard', () => {
  it('renders with title and value', () => {
    render(<StatCard title="Total Orders" value={150} icon="ShoppingCart" />);
    
    expect(screen.getByText('Total Orders')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('renders with proper styling classes', () => {
    const { container } = render(
      <StatCard title="Revenue" value="৳ 50,000" icon="TrendingUp" />
    );
    
    const card = container.querySelector('[class*="Card"]');
    expect(card).toBeInTheDocument();
  });

  it('displays formatted currency values', () => {
    render(<StatCard title="Total Revenue" value="৳ 150,000" icon="AttachMoney" />);
    
    expect(screen.getByText('৳ 150,000')).toBeInTheDocument();
  });

  it('accepts custom className prop', () => {
    const { container } = render(
      <StatCard 
        title="Test Card" 
        value={100} 
        icon="Assessment"
        className="custom-class"
      />
    );
    
    const card = container.querySelector('.custom-class');
    expect(card).toBeInTheDocument();
  });

  it('renders zero value correctly', () => {
    render(<StatCard title="No Orders" value={0} icon="ShoppingCart" />);
    
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('No Orders')).toBeInTheDocument();
  });
});
