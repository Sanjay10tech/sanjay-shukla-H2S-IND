'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';

interface UseAIRequestReturn {
  result: string | null;
  isLoading: boolean;
  error: string | null;
  execute: (endpoint: string, payload: Record<string, unknown>) => Promise<void>;
  reset: () => void;
  saveToFavorites: (featureType: string, title: string, queryParams: Record<string, unknown>) => Promise<boolean>;
}

export function useAIRequest(): UseAIRequestReturn {
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (endpoint: string, payload: Record<string, unknown>) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      setResult(data.result);
      toast.success('Response generated successfully');

      // Save to history if user is logged in (fire and forget)
      const featureType = endpoint.split('/api/ai/')[1];
      if (featureType) {
        fetch('/api/user/history', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            feature_type: featureType,
            query_params: payload,
            ai_response: data.result,
          }),
        }).catch(() => {});
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
      toast.error('Generation failed', { description: message });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveToFavorites = useCallback(async (
    featureType: string,
    title: string,
    queryParams: Record<string, unknown>
  ): Promise<boolean> => {
    if (!result) return false;

    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        toast.error('Please sign in to save favorites');
        return false;
      }

      const response = await fetch('/api/user/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature_type: featureType,
          title,
          query_params: queryParams,
          ai_response: result,
        }),
      });

      if (response.ok) {
        toast.success('Saved to favorites!');
        return true;
      }
      toast.error('Failed to save');
      return false;
    } catch {
      toast.error('Failed to save favorite');
      return false;
    }
  }, [result]);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return { result, isLoading, error, execute, reset, saveToFavorites };
}
