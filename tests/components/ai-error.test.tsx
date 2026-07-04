import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AIError } from '@/components/ai/ai-error';

describe('AIError Component', () => {
  it('renders error message', () => {
    render(<AIError message="Something went wrong" />);
    expect(screen.getAllByText('Something went wrong').length).toBeGreaterThanOrEqual(1);
  });

  it('shows heading', () => {
    render(<AIError message="Test error message" />);
    expect(screen.getByText('Test error message')).toBeInTheDocument();
  });

  it('renders retry button when onRetry provided', () => {
    render(<AIError message="Error" onRetry={() => {}} />);
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
  });

  it('does not render retry button when onRetry not provided', () => {
    render(<AIError message="Error" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onRetry when button clicked', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<AIError message="Error" onRetry={onRetry} />);
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
