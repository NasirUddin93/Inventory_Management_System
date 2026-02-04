import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProtectedRoute from '../src/components/ProtectedRoute';
import { BrowserRouter } from 'react-router-dom';

// Mock useAuthStore
vi.mock('../src/stores/useAuthStore', () => ({
  default: vi.fn((selector) => {
    const state = {
      user: { id: 1, name: 'Test User' },
      token: 'test-token'
    };
    return selector ? selector(state) : state;
  })
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ProtectedRoute', () => {
  it('renders protected component when user is authenticated', () => {
    const ProtectedComponent = () => <div>Protected Content</div>;
    
    render(
      <BrowserRouter>
        <ProtectedRoute>
          <ProtectedComponent />
        </ProtectedRoute>
      </BrowserRouter>
    );
    
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('renders children prop correctly', () => {
    render(
      <BrowserRouter>
        <ProtectedRoute>
          <div>Child Element</div>
        </ProtectedRoute>
      </BrowserRouter>
    );
    
    expect(screen.getByText('Child Element')).toBeInTheDocument();
  });
});
