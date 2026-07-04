import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, category } = body;

    const validation = validateInput(location);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a cultural explorer who specializes in finding hidden cultural gems that tourists rarely discover.

Location: ${location}
Category: ${category || 'all (historical sites, local experiences, nature, art, markets)'}

Discover and present hidden gems:

## 💎 Hidden Gems of ${location}

### Overview
A brief paragraph about why ${location} has so much undiscovered cultural richness.

### Top 7 Hidden Gems
For each gem provide:
**1. [Name of Place/Experience]**
- 📍 Location details
- 🏛️ What it is and why it's special
- 🕐 Best time to visit
- 💡 Insider tip
- ⭐ Cultural significance rating (1-5)

### Local Secrets
3 things only locals know about experiencing the true culture of ${location}.

### Best Kept Secret
One extraordinary cultural experience that even well-traveled visitors miss.

### Getting There
Brief logistical tips for reaching these hidden spots.

Be specific with real locations and experiences.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Hidden Gems API Error]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
