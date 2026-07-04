import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Container } from '@/components/ui/container';

describe('Container Component', () => {
  it('renders children', () => {
    render(<Container><p>Hello World</p></Container>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies max-w-7xl class', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild).toHaveClass('max-w-7xl');
  });

  it('applies custom className', () => {
    const { container } = render(<Container className="py-10">Content</Container>);
    expect(container.firstChild).toHaveClass('py-10');
  });

  it('has responsive padding', () => {
    const { container } = render(<Container>Content</Container>);
    const el = container.firstChild as HTMLElement;
    expect(el.className).toContain('px-4');
  });
});
