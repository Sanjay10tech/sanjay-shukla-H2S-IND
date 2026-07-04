import { NextRequest, NextResponse } from 'next/server';
import { generateContent, validateInput } from '@/services/gemini.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { location, dietary, preferences } = body;

    const validation = validateInput(location);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const prompt = `You are CultureLens AI, a culinary anthropologist who connects food with culture. Create a cultural food trail.

Location: ${location}
Dietary Preferences: ${dietary || 'no restrictions'}
Interest: ${preferences || 'authentic local cuisine, street food, traditional recipes'}

Create a cultural food trail:

## 🍜 Cultural Food Trail: ${location}

### Culinary Heritage
Brief history of the food culture — what influenced it, key ingredients, and philosophy.

### The Trail (8 Stops)
For each stop:
**Stop 1: [Dish Name]**
- 🍽️ Description: What it is and how it tastes
- 📖 Cultural Story: The history/legend behind this dish
- 📍 Where to find the best version
- 🧑‍🍳 How it's traditionally prepared
- 💰 Price range

### Must-Try Street Food
Top 5 street foods with descriptions and cultural context.

### Food Etiquette
Cultural rules around eating in ${location}.

### Secret Recipes
2 traditional recipes with ingredients and brief instructions.

### Seasonal Specialties
Foods only available during certain festivals or seasons.

Be specific, use real dishes, and connect every food item to its cultural significance.`;

    const result = await generateContent({ prompt });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ result: result.data, meta: result.meta });
  } catch (error) {
    console.error('[Food Trail API Error]:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
