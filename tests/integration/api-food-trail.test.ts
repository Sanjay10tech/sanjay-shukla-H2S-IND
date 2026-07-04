import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/services/gemini.service', () => ({
  generateContent: vi.fn(),
  validateInput: vi.fn(),
}));

import { POST } from '@/app/api/ai/food-trail/route';
import { generateContent, validateInput } from '@/services/gemini.service';

const mockGenerateContent = vi.mocked(generateContent);
const mockValidateInput = vi.mocked(validateInput);

describe('POST /api/ai/food-trail', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateInput.mockReturnValue({ valid: true });
  });

  it('returns 400 for missing location', async () => {
    mockValidateInput.mockReturnValue({ valid: false, error: 'Input is required.' });
    const req = new NextRequest('http://localhost/api/ai/food-trail', {
      method: 'POST',
      body: JSON.stringify({ location: '' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('returns food trail on success', async () => {
    mockGenerateContent.mockResolvedValue({
      success: true,
      data: '## Cultural Food Trail: Jaipur\n\n### Culinary Heritage...',
      error: null,
      meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1500 },
    });

    const req = new NextRequest('http://localhost/api/ai/food-trail', {
      method: 'POST',
      body: JSON.stringify({ location: 'Jaipur', dietary: 'vegetarian' }),
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.result).toContain('Jaipur');
  });
});
