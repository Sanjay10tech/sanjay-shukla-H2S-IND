import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validateInput, generateContent } from '@/services/gemini.service';

// Mock the @google/genai module with a class
vi.mock('@google/genai', () => ({
  GoogleGenAI: class MockGoogleGenAI {
    models = {
      generateContent: vi.fn().mockResolvedValue({
        text: 'Mocked AI response about Jaipur culture and heritage.',
      }),
    };
  },
}));

describe('validateInput', () => {
  it('rejects empty string', () => {
    const result = validateInput('');
    expect(result.valid).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it('rejects null/undefined', () => {
    const result = validateInput(null as unknown as string);
    expect(result.valid).toBe(false);
  });

  it('rejects too short input', () => {
    const result = validateInput('ab');
    expect(result.valid).toBe(false);
    expect(result.error).toContain('3 characters');
  });

  it('rejects too long input', () => {
    const longStr = 'a'.repeat(10001);
    const result = validateInput(longStr);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('maximum length');
  });

  it('accepts valid input', () => {
    const result = validateInput('Jaipur culture');
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  it('trims whitespace before validation', () => {
    const result = validateInput('   ');
    expect(result.valid).toBe(false);
  });
});

describe('generateContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns success for valid prompt', async () => {
    const result = await generateContent({ prompt: 'Tell me about Jaipur' });
    expect(result.success).toBe(true);
    expect(result.data).toContain('Mocked AI response');
    expect(result.error).toBeNull();
    expect(result.meta.model).toBe('gemini-3.5-flash-lite');
    expect(result.meta.durationMs).toBeGreaterThanOrEqual(0);
  });

  it('returns error for invalid input', async () => {
    const result = await generateContent({ prompt: '' });
    expect(result.success).toBe(false);
    expect(result.data).toBeNull();
    expect(result.error).toBeTruthy();
  });

  it('includes retry count in meta', async () => {
    const result = await generateContent({ prompt: 'Valid prompt' });
    expect(result.meta.retries).toBeDefined();
    expect(result.meta.retries).toBe(0);
  });

  it('respects custom options', async () => {
    const result = await generateContent({
      prompt: 'Test prompt',
      maxRetries: 5,
      timeoutMs: 30000,
      temperature: 0.5,
    });
    expect(result.success).toBe(true);
  });
});
