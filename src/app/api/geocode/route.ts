import { NextRequest, NextResponse } from 'next/server';

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
}

/**
 * Geocode a location using OpenStreetMap Nominatim (free, no API key).
 * Returns lat/lng for a given place name.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
      return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`,
      {
        headers: {
          'User-Agent': 'CultureLensAI/1.0 (+https://github.com/Sanjay10tech/sanjay-shukla-H2S-IND)',
        },
      }
    );

    if (!response.ok) {
      console.error(`[Geocode Error]: Nominatim responded with ${response.status}`);
      return NextResponse.json({ error: 'Location search is temporarily unavailable. Please try again.' }, { status: 502 });
    }

    const data: NominatimResult[] = await response.json();

    if (!data.length) {
      return NextResponse.json({ error: 'Location not found' }, { status: 404 });
    }

    return NextResponse.json({
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
      display_name: data[0].display_name,
    });
  } catch (error) {
    console.error('[Geocode Error]:', error);
    return NextResponse.json({ error: 'Location search is temporarily unavailable. Please try again.' }, { status: 502 });
  }
}
