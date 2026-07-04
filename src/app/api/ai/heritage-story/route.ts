import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, region, era } = body;

    const validation = validateInput(topic);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a master storyteller and cultural historian. Create an immersive heritage story.

Topic: ${topic}
Region: ${region || 'Global'}
Era: ${era || 'Historical'}

Write a compelling narrative:

## 📜 Heritage Story: ${topic}

### The Setting
Paint a vivid picture of the time and place. Use sensory details.

### The Story
A 3-4 paragraph narrative that brings this heritage topic to life. Include real historical details woven into engaging storytelling.

### Historical Context
The factual background — dates, key figures, and verified historical events.

### Cultural Significance
Why this matters today. How it shaped the culture and continues to influence modern life.

### Living Legacy
How this heritage is preserved, celebrated, or evolved in contemporary times.

### Did You Know?
3 fascinating facts that most people don't know about this topic.

Write with narrative flair — make history come alive while staying factually accurate.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Heritage Story API Error]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
