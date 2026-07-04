import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Skeleton, CardSkeleton, StatSkeleton, ListItemSkeleton, FormSkeleton } from '@/components/ui/skeleton';

describe('Skeleton Components', () => {
  it('renders base Skeleton', () => {
    const { container } = render(<Skeleton className="h-4 w-20" />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveClass('animate-pulse');
    expect(el).toHaveClass('h-4');
    expect(el).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders CardSkeleton', () => {
    const { container } = render(<CardSkeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders StatSkeleton', () => {
    const { container } = render(<StatSkeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders ListItemSkeleton', () => {
    const { container } = render(<ListItemSkeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders FormSkeleton', () => {
    const { container } = render(<FormSkeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
