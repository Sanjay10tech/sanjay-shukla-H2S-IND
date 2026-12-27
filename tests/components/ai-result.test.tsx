import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AIResult } from '@/components/ai/ai-result';

// Mock clipboard API
const writeTextMock = vi.fn().mockResolvedValue(undefined);

describe('AIResult Component', () => {
  const mockContent =
    '## Trip Plan\n\nThis is a test response about Jaipur.\n\n### Day 1\n- Visit Amber Fort';

  beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(navigator, {
      clipboard: { writeText: writeTextMock },
    });
  });

  it('renders AI response content', () => {
    render(<AIResult content={mockContent} />);
    expect(screen.getByText(/CultureLens insight/)).toBeInTheDocument();
  });

  it('renders copy button', () => {
    render(<AIResult content={mockContent} />);
    expect(screen.getByRole('button', { name: /copy to clipboard/i })).toBeInTheDocument();
  });

  it('renders download button', () => {
    render(<AIResult content={mockContent} />);
    expect(screen.getByRole('button', { name: /download/i })).toBeInTheDocument();
  });

  it('copies to clipboard on click', async () => {
    render(<AIResult content={mockContent} />);
    fireEvent.click(screen.getByRole('button', { name: /copy to clipboard/i }));
    expect(writeTextMock).toHaveBeenCalledWith(mockContent);
  });

  it('renders new query button when onReset provided', () => {
    render(<AIResult content={mockContent} onReset={() => {}} />);
    expect(screen.getByRole('button', { name: /start a new query/i })).toBeInTheDocument();
  });

  it('calls onReset when new query clicked', () => {
    const onReset = vi.fn();
    render(<AIResult content={mockContent} onReset={onReset} />);
    fireEvent.click(screen.getByRole('button', { name: /start a new query/i }));
    expect(onReset).toHaveBeenCalledOnce();
  });

  it('renders save button when onSave provided', () => {
    render(<AIResult content={mockContent} onSave={async () => true} />);
    expect(screen.getByRole('button', { name: /save to favorites/i })).toBeInTheDocument();
  });

  it('has region role for accessibility', () => {
    render(<AIResult content={mockContent} />);
    expect(screen.getByRole('region')).toBeInTheDocument();
  });
});
