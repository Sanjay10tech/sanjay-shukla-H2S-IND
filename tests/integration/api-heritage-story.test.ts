import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/services/gemini.service', () => ({
  generateContent: vi.fn(),
  validateInput: vi.fn(),
}));

import { POST } from '@/app/api/ai/heritage-story/route';
import { generateContent, validateInput } from '@/services/gemini.service';

const mockGenerateContent = vi.mocked(generateContent);
const mockValidateInput = vi.mocked(validateInput);

describe('POST /api/ai/heritage-story', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateInput.mockReturnValue({ valid: true });
  });

  it('returns 400 when topic missing', async () => {
    mockValidateInput.mockReturnValue({ valid: false, error: 'Input is required.' });
    const req = new NextRequest('http://localhost/api/ai/heritage-story', {
      method: 'POST',
      body: JSON.stringify({ topic: '' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('returns heritage story on success', async () => {
    mockGenerateContent.mockResolvedValue({
      success: true,
      data: '## Heritage Story: Hawa Mahal\n\nThe wind blows...',
      error: null,
      meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1800 },
    });

    const req = new NextRequest('http://localhost/api/ai/heritage-story', {
      method: 'POST',
      body: JSON.stringify({ topic: 'Hawa Mahal', region: 'Rajasthan' }),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.result).toContain('Hawa Mahal');
  });
});
