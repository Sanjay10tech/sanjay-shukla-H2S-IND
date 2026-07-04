import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AILoading } from '@/components/ai/ai-loading';

describe('AILoading Component', () => {
  it('renders default loading message', () => {
    render(<AILoading />);
    expect(screen.getByText('CultureLens AI is thinking...')).toBeInTheDocument();
  });

  it('renders custom message', () => {
    render(<AILoading message="Generating trip plan..." />);
    expect(screen.getByText('Generating trip plan...')).toBeInTheDocument();
  });

  it('has role=status for accessibility', () => {
    render(<AILoading />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('has aria-live for screen readers', () => {
    render(<AILoading />);
    const el = screen.getByRole('status');
    expect(el).toHaveAttribute('aria-live', 'polite');
  });
});
