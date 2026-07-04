import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/services/gemini.service', () => ({
  generateContent: vi.fn(),
  validateInput: vi.fn(),
}));

import { POST } from '@/app/api/ai/cultural-etiquette/route';
import { generateContent, validateInput } from '@/services/gemini.service';

const mockGenerateContent = vi.mocked(generateContent);
const mockValidateInput = vi.mocked(validateInput);

describe('POST /api/ai/cultural-etiquette', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateInput.mockReturnValue({ valid: true });
  });

  it('returns 400 for missing country', async () => {
    mockValidateInput.mockReturnValue({ valid: false, error: 'Input is required.' });
    const req = new NextRequest('http://localhost/api/ai/cultural-etiquette', {
      method: 'POST',
      body: JSON.stringify({ country: '' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('returns etiquette guide on success', async () => {
    mockGenerateContent.mockResolvedValue({
      success: true,
      data: '## Cultural Etiquette Guide: India\n\n### Greetings...',
      error: null,
      meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1100 },
    });

    const req = new NextRequest('http://localhost/api/ai/cultural-etiquette', {
      method: 'POST',
      body: JSON.stringify({ country: 'India', context: 'general' }),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.result).toContain('India');
  });
});
