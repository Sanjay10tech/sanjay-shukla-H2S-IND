import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/services/gemini.service', () => ({
  generateContent: vi.fn(),
  validateInput: vi.fn(),
}));

import { POST } from '@/app/api/ai/cultural-dna/route';
import { generateContent, validateInput } from '@/services/gemini.service';

const mockGenerateContent = vi.mocked(generateContent);
const mockValidateInput = vi.mocked(validateInput);

function createRequest(body: Record<string, unknown>): NextRequest {
  return new NextRequest('http://localhost:3000/api/ai/cultural-dna', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('POST /api/ai/cultural-dna', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateInput.mockReturnValue({ valid: true });
  });

  it('returns 400 for missing culture', async () => {
    mockValidateInput.mockReturnValue({ valid: false, error: 'Input is required.' });
    const req = createRequest({ culture: '' });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('returns cultural DNA report on success', async () => {
    mockGenerateContent.mockResolvedValue({
      success: true,
      data: '## Cultural DNA Report: Rajasthani\n\n### Core Values...',
      error: null,
      meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 2000 },
    });

    const req = createRequest({ culture: 'Rajasthani', aspects: 'art, food' });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.result).toContain('Rajasthani');
  });

  it('handles service errors gracefully', async () => {
    mockGenerateContent.mockResolvedValue({
      success: false,
      data: null,
      error: 'Request took too long.',
      meta: { model: 'gemini-2.5-flash', retries: 3, durationMs: 60000 },
    });

    const req = createRequest({ culture: 'Japanese' });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(500);
    expect(data.error).toBeTruthy();
  });
});
