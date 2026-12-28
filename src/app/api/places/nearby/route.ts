import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type OverpassElement = {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

const categoryFor = (tags: Record<string, string>) => {
  if (tags.historic || tags.heritage || tags.amenity === 'place_of_worship') return 'Heritage';
  if (tags.tourism === 'museum' || tags.tourism === 'gallery') return 'Museum & arts';
  if (tags.amenity === 'marketplace' || tags.shop === 'marketplace') return 'Local market';
  if (tags.tourism) return 'Cultural place';
  return 'Monument';
};

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const lat = Number(params.get('lat'));
  const lng = Number(params.get('lng'));
  const radius = Math.min(Math.max(Number(params.get('radius') || 5000), 500), 20000);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return NextResponse.json({ error: 'A valid latitude and longitude are required.' }, { status: 400 });
  }

  const query = `[out:json][timeout:25];(node(around:${radius},${lat},${lng})[historic];way(around:${radius},${lat},${lng})[historic];relation(around:${radius},${lat},${lng})[historic];node(around:${radius},${lat},${lng})[heritage];way(around:${radius},${lat},${lng})[heritage];node(around:${radius},${lat},${lng})[tourism~"^(museum|gallery|attraction)$"];way(around:${radius},${lat},${lng})[tourism~"^(museum|gallery|attraction)$"];node(around:${radius},${lat},${lng})[amenity=marketplace];way(around:${radius},${lat},${lng})[amenity=marketplace];node(around:${radius},${lat},${lng})[amenity=place_of_worship];way(around:${radius},${lat},${lng})[amenity=place_of_worship];);out center tags;`;

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'CultureLensAI/1.0' },
      body: `data=${encodeURIComponent(query)}`,
      signal: AbortSignal.timeout(30000),
      next: { revalidate: 300 },
    });
    if (!response.ok) throw new Error(`Overpass returned ${response.status}`);
    const data = (await response.json()) as { elements: OverpassElement[] };
    const places = data.elements.flatMap((item) => {
      const placeLat = item.lat ?? item.center?.lat;
      const placeLng = item.lon ?? item.center?.lon;
      const tags = item.tags ?? {};
      if (!placeLat || !placeLng || !tags.name) return [];
      const distanceKm = haversine(lat, lng, placeLat, placeLng);
      const category = categoryFor(tags);
      const description = tags.description || tags['description:en'] || `${category} listed in OpenStreetMap${tags['cuisine'] ? `, known for ${tags['cuisine']}` : ''}.`;
      return [{ id: `${item.type}-${item.id}`, name: tags.name, lat: placeLat, lng: placeLng, distanceKm, category, description, image: tags.image || tags.wikimedia_commons || null, wikipedia: tags.wikipedia || null }];
    }).sort((a, b) => a.distanceKm - b.distanceKm);
    return NextResponse.json({ places, source: 'OpenStreetMap contributors', count: places.length });
  } catch (error) {
    console.error('[Nearby Places Error]', error);
    return NextResponse.json({ error: 'Nearby places are temporarily unavailable. Please try again.' }, { status: 502 });
  }
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = (value: number) => (value * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
