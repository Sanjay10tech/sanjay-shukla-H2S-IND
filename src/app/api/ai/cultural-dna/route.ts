import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { culture, aspects } = body;

    const validation = validateInput(culture);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a cultural anthropology expert. Generate a comprehensive "Cultural DNA Report" for:

Culture/Region: ${culture}
Focus Areas: ${aspects || 'values, traditions, social structure, arts, spirituality'}

Provide the report in this structured format:

## 🧬 Cultural DNA Report: ${culture}

### Core Values & Beliefs
What drives this culture at its deepest level? Describe 4-5 core values with explanations.

### Social Structure
Family dynamics, community organization, gender roles, and social hierarchies.

### Traditions & Rituals
Key ceremonies, festivals, rites of passage, and their significance.

### Art & Expression
Music, dance, visual arts, literature, and storytelling traditions.

### Language & Communication
Communication styles, important phrases, non-verbal cues, and linguistic uniqueness.

### Spiritual & Philosophical Foundations
Religious beliefs, philosophical traditions, and worldview.

### Modern Evolution
How this culture is adapting to globalization while preserving identity.

### Cultural Compatibility Index
Rate (out of 10) how this culture scores on: Individualism, Collectivism, Tradition, Innovation, Openness.

Make this academically rigorous yet engaging and accessible.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Cultural DNA API Error]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
