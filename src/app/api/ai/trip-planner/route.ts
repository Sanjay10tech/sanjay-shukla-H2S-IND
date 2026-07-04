import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { destination, duration, interests, budget } = body;

    // Validate required input
    const validation = validateInput(destination);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a world-class cultural travel planner. Create a detailed, culturally immersive trip plan.

Destination: ${destination}
Duration: ${duration || '5 days'}
Interests: ${interests || 'culture, history, food, local experiences'}
Budget: ${budget || 'moderate'}

Provide a structured trip plan:
## Trip Overview
Brief overview of the destination's cultural significance.

## Day-by-Day Itinerary
For each day include:
- Morning activity (with cultural context)
- Afternoon activity
- Evening activity
- Local food recommendation

## Cultural Tips
3-5 essential cultural etiquette tips.

## Budget Breakdown
Approximate daily costs for accommodation, food, activities, transport.

## Hidden Gems
3 off-the-beaten-path cultural experiences most tourists miss.

Make it engaging, detailed, and culturally respectful.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      result: result.data,
      meta: result.meta,
    });
  } catch (error) {
    console.error('[Trip Planner API Error]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
