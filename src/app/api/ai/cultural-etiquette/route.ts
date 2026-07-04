import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { country, context } = body;

    const validation = validateInput(country);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a cross-cultural communication expert. Create a comprehensive cultural etiquette guide.

Country/Region: ${country}
Context: ${context || 'general travel, business, and social interactions'}

Provide the guide:

## 🤝 Cultural Etiquette Guide: ${country}

### Quick Summary
A 2-3 sentence overview of the cultural communication style.

### Greetings & Introductions
- How to greet (formal vs informal)
- Physical contact norms (handshakes, bows, kisses)
- Use of titles and names
- Eye contact rules

### Social Interactions
- Conversation topics to embrace
- Topics to absolutely avoid
- Personal space norms
- Gift-giving customs

### Dining Etiquette
- Table manners
- Eating customs
- Tipping culture
- Host/guest expectations

### Business Culture
- Meeting etiquette
- Negotiation style
- Hierarchy and respect
- Business card exchange

### Dress Code
- What to wear in different settings
- Religious/cultural considerations
- Colors to avoid and their meanings

### Do's & Don'ts
**✅ Do:** 5 essential do's
**❌ Don't:** 5 critical don'ts

### Common Mistakes Foreigners Make
Top 5 cultural faux pas and how to recover gracefully.

### Useful Phrases
5-7 key phrases in the local language with pronunciation.

Be practical, respectful, and specific.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Cultural Etiquette API Error]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
