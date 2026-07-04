import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/providers/auth-provider';

// Test component that consumes auth
function AuthConsumer() {
  const { user, isLoading, isConfigured } = useAuth();
  if (isLoading) return <div>Loading...</div>;
  if (!isConfigured) return <div>Not configured</div>;
  return <div>{user ? `Logged in as ${user.email}` : 'Not logged in'}</div>;
}

describe('Auth Provider', () => {
  it('renders children', () => {
    render(
      <AuthProvider>
        <div>Child content</div>
      </AuthProvider>
    );
    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('provides auth context values', () => {
    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );
    // Initially shows loading or not configured state
    const el = screen.getByText(/(Loading|Not configured|Not logged in)/);
    expect(el).toBeInTheDocument();
  });

  it('throws when useAuth used outside provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => {
      render(<AuthConsumer />);
    }).toThrow('useAuth must be used within an AuthProvider');
    spy.mockRestore();
  });
});
