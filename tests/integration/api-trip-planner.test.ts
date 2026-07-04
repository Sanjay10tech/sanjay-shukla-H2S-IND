import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

// Mock the gemini service
vi.mock('@/services/gemini.service', () => ({
  generateContent: vi.fn(),
  validateInput: vi.fn(),
}));

import { POST } from '@/app/api/ai/trip-planner/route';
import { generateContent, validateInput } from '@/services/gemini.service';

const mockGenerateContent = vi.mocked(generateContent);
const mockValidateInput = vi.mocked(validateInput);

function createRequest(body: Record<string, unknown>): NextRequest {
  return new NextRequest('http://localhost:3000/api/ai/trip-planner', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('POST /api/ai/trip-planner', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockValidateInput.mockReturnValue({ valid: true });
  });

  it('returns 400 for missing destination', async () => {
    mockValidateInput.mockReturnValue({ valid: false, error: 'Input is required and must be a string.' });
    const req = createRequest({ destination: '' });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.error).toBeTruthy();
  });

  it('returns 200 with AI response on success', async () => {
    mockGenerateContent.mockResolvedValue({
      success: true,
      data: '## Trip Plan for Jaipur\n\nDay 1: Amber Fort...',
      error: null,
      meta: { model: 'gemini-2.5-flash', retries: 0, durationMs: 1200 },
    });

    const req = createRequest({
      destination: 'Jaipur',
      duration: '3 days',
      interests: 'culture, food',
      budget: 'moderate',
    });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.result).toContain('Jaipur');
    expect(data.meta.model).toBe('gemini-2.5-flash');
  });

  it('returns 500 when AI service fails', async () => {
    mockGenerateContent.mockResolvedValue({
      success: false,
      data: null,
      error: 'AI service is busy. Please try again in a moment.',
      meta: { model: 'gemini-2.5-flash', retries: 3, durationMs: 15000 },
    });

    const req = createRequest({ destination: 'Jaipur' });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(500);
    expect(data.error).toContain('busy');
  });
});
