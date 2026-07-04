import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAIRequest } from '@/hooks/use-ai-request';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('useAIRequest hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes with default state', () => {
    const { result } = renderHook(() => useAIRequest());
    expect(result.current.result).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('sets loading state during request', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: 'AI Response' }),
    });

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    // After completion, loading should be false and result set
    expect(result.current.isLoading).toBe(false);
    expect(result.current.result).toBe('AI Response');
  });

  it('handles successful response', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: '## Trip Plan for Jaipur' }),
    });

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    expect(result.current.result).toBe('## Trip Plan for Jaipur');
    expect(result.current.error).toBeNull();
  });

  it('handles error response', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'AI service failed' }),
    });

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    expect(result.current.result).toBeNull();
    expect(result.current.error).toBe('AI service failed');
  });

  it('handles network error', async () => {
    mockFetch.mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    expect(result.current.result).toBeNull();
    expect(result.current.error).toBe('Network error');
  });

  it('resets state', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: 'Response' }),
    });

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    expect(result.current.result).toBe('Response');

    act(() => {
      result.current.reset();
    });

    expect(result.current.result).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it('saves to history on success', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ result: 'Response' }),
    });

    const { result } = renderHook(() => useAIRequest());

    await act(async () => {
      await result.current.execute('/api/ai/trip-planner', { destination: 'Jaipur' });
    });

    // Should have called fetch twice: once for AI, once for history save
    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(mockFetch).toHaveBeenLastCalledWith(
      '/api/user/history',
      expect.objectContaining({ method: 'POST' })
    );
  });
});
