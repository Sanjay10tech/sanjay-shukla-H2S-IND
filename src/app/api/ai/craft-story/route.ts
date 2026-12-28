import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

const categories = new Set(['pottery', 'block printing', 'handloom weaving', 'miniature painting']);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const craft = typeof body.craft === 'string' ? body.craft.trim().slice(0, 120) : '';
    const region = typeof body.region === 'string' ? body.region.trim().slice(0, 120) : '';
    const category = typeof body.category === 'string' ? body.category.trim().toLowerCase() : '';
    const validation = validateInput(craft);
    if (!validation.valid) return NextResponse.json({ error: validation.error }, { status: 400 });
    if (!categories.has(category)) return NextResponse.json({ error: 'Choose a supported craft category.' }, { status: 400 });

    const prompt = `You are a careful cultural researcher for CultureLens AI. Explain the craft "${craft}" (${category})${region ? ` associated with ${region}` : ''}.

Use these headings: Craft history, Cultural significance, Traditional techniques, Regional importance.
Describe only well-established context. Avoid inventing named artisans, dates, lineages, workshops, or claims you cannot support. When details vary by community or source, say so. This is an educational overview, not a verified profile of a specific artisan.`;
    const result = await generateContent({ prompt, maxTokens: 1800, maxRetries: 1, timeoutMs: 45000 });
    if (!result.success) return NextResponse.json({ error: result.error }, { status: 502 });
    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Craft Story API Error]', error);
    return NextResponse.json({ error: 'The craft story could not be generated. Please try again.' }, { status: 500 });
  }
}
