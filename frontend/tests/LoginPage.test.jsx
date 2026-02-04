import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import LoginPage from '../src/pages/LoginPage';

// Mock useNavigate
vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ state: null }),
}));

// Mock auth service
vi.mock('../src/services/authService', () => ({
  default: {
    login: vi.fn(),
  }
}));

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders login form', () => {
    render(<LoginPage />);
    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });

  it('renders email input', () => {
    render(<LoginPage />);
    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput).toBeInTheDocument();
  });

  it('renders password input', () => {
    render(<LoginPage />);
    const passwordInput = screen.getByLabelText(/password/i);
    expect(passwordInput).toBeInTheDocument();
  });

  it('renders submit button', () => {
    render(<LoginPage />);
    const submitButton = screen.getByRole('button', { name: /sign in|login/i });
    expect(submitButton).toBeInTheDocument();
  });

  it('has proper form structure', () => {
    render(<LoginPage />);
    const form = screen.getByRole('form', { hidden: true }) || document.querySelector('form');
    expect(form).toBeInTheDocument();
  });
});
