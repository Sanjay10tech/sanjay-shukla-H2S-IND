'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Gem, MapPin, Navigation, Search, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';
import { CultureMap, type MapMarker } from '@/components/map';

type Place = { id: string; name: string; lat: number; lng: number; distanceKm: number; category: string; description: string; image: string | null; wikipedia: string | null };
const filters = ['All places', 'Heritage', 'Monument', 'Museum & arts', 'Local market', 'Cultural place'];

export default function HiddenGemsPage() {
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('all');
  const { result, isLoading, error, execute, reset } = useAIRequest();
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [nearbyError, setNearbyError] = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [center, setCenter] = useState<[number, number] | null>(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [filter, setFilter] = useState('All places');

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setLocation(query);
  }, []);

  const visiblePlaces = useMemo(
    () => places.filter((place) => filter === 'All places' || place.category === filter),
    [filter, places]
  );
  const recommendations = selectedPlace
    ? places.filter((place) => place.id !== selectedPlace.id && place.category === selectedPlace.category).slice(0, 3)
    : [];

  async function discover(lat: number, lng: number, label: string) {
    setNearbyLoading(true);
    setNearbyError('');
    setPlaces([]);
    setSelectedPlace(null);
    setCenter([lat, lng]);
    setLocationLabel(label);
    try {
      const response = await fetch(`/api/places/nearby?lat=${lat}&lng=${lng}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load nearby places.');
      setPlaces(data.places);
      if (!data.places.length) setNearbyError('No cultural places found nearby. Try another destination or expand the search area.');
    } catch (err) {
      setNearbyError(err instanceof Error ? err.message : 'Could not load nearby places.');
    } finally {
      setNearbyLoading(false);
    }
  }

  function handleGps() {
    setNearbyError('');
    if (!navigator.geolocation) {
      setNearbyError('Location is unavailable in this browser. Search for a destination instead.');
      return;
    }
    setNearbyLoading(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => void discover(coords.latitude, coords.longitude, 'Your location'),
      (geoError) => {
        setNearbyLoading(false);
        setNearbyError(geoError.code === geoError.PERMISSION_DENIED
          ? 'Location permission was denied. You can search for a destination below.'
          : geoError.code === geoError.POSITION_UNAVAILABLE
            ? 'Your location is unavailable right now. Search for a destination below.'
            : 'Location lookup timed out. Please try again or search for a destination.');
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
    );
  }

  async function handleManualSearch(event: React.FormEvent) {
    event.preventDefault();
    if (!location.trim()) return;
    setNearbyLoading(true);
    setNearbyError('');
    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(location.trim())}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Location not found. Try a city or landmark.');
      await discover(data.lat, data.lng, data.display_name.split(',').slice(0, 2).join(','));
    } catch (err) {
      setNearbyLoading(false);
      setNearbyError(err instanceof Error ? err.message : 'Location search failed.');
    }
  }

  function handleAiSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (location.trim()) execute('/api/ai/hidden-gems', { location, category });
  }

  return (
    <section className="page-wrap">
      <Container className="max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <span className="eyebrow">Beyond the familiar</span>
          <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary"><Gem className="h-7 w-7 text-primary" /></div>
          <h1 className="section-title mt-4 text-3xl font-semibold sm:text-5xl">Hidden Gems</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Discover real heritage, markets and cultural places nearby, or ask CultureLens for a destination guide.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-semibold">
            <Link href="/explore" className="rounded-full border border-border bg-white px-4 py-2 hover:text-primary">Explore</Link>
            <Link href="/explore/local-artisans" className="rounded-full border border-primary/20 bg-primary px-4 py-2 text-white hover:bg-primary/90">Meet local artisans <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
          </div>
        </motion.div>

        <div className="surface-panel mx-auto mt-9 max-w-4xl rounded-[26px] p-5 sm:p-7">
          <form onSubmit={handleManualSearch} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <label htmlFor="location" className="block text-sm font-semibold">Location and destination search
              <span className="relative mt-2 block"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" /><input id="location" type="text" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Search a city or landmark" className="h-12 w-full rounded-xl pl-11 pr-4" /></span>
            </label>
            <Button type="submit" size="lg" disabled={nearbyLoading || !location.trim()} className="h-12 rounded-xl px-6"><MapPin className="mr-2 h-4 w-4" />Search places</Button>
          </form>
          <div className="mt-4 flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">GPS access is requested only after you choose the button.</p>
            <Button type="button" variant="outline" disabled={nearbyLoading} onClick={handleGps} className="h-11 rounded-xl border-primary/20 font-bold"><Navigation className="mr-2 h-4 w-4" />Discover Near Me</Button>
          </div>
          {nearbyLoading && <div role="status" className="mt-4 animate-pulse rounded-xl bg-secondary/70 p-4 text-sm font-medium text-primary">Finding real cultural places nearby…</div>}
          {nearbyError && <div role="alert" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">{nearbyError}</div>}
        </div>

        {places.length > 0 && center && <section aria-labelledby="nearby-results" className="mt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><span className="eyebrow">OpenStreetMap places</span><h2 id="nearby-results" className="section-title mt-2 text-2xl font-semibold">Near {locationLabel}</h2><p className="mt-1 text-sm text-muted-foreground">{visiblePlaces.length} of {places.length} places shown</p></div>
            <label className="text-sm font-semibold">Filter category<select value={filter} onChange={(event) => setFilter(event.target.value)} className="ml-2 rounded-xl px-3 py-2">{filters.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
            <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white p-1"><CultureMap center={selectedPlace ? [selectedPlace.lat, selectedPlace.lng] : center} zoom={selectedPlace ? 16 : 14} markers={visiblePlaces.map((place): MapMarker => ({ id: place.id, lat: place.lat, lng: place.lng, title: place.name, description: place.description, type: place.category === 'Heritage' || place.category === 'Monument' ? 'heritage' : 'hidden-gem' }))} height="520px" /></div>
            <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
              {visiblePlaces.map((place) => <article key={place.id} className={`rounded-2xl border bg-white p-4 transition ${selectedPlace?.id === place.id ? 'border-primary shadow-md' : 'border-primary/10 hover:border-primary/25 hover:shadow-sm'}`}>
                <div className="flex items-start justify-between gap-3"><div><span className="text-[10px] font-extrabold uppercase tracking-[.13em] text-primary">{place.category}</span><h3 className="mt-1 font-bold">{place.name}</h3></div><span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-primary">{place.distanceKm < 1 ? `${Math.round(place.distanceKm * 1000)} m` : `${place.distanceKm.toFixed(1)} km`}</span></div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{place.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs font-bold"><button type="button" onClick={() => setSelectedPlace(place)} className="text-primary hover:underline">Show on map</button><a href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Directions <ExternalLink className="h-3 w-3" /></a>{place.image && <a href={place.image.startsWith('File:') ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(place.image.slice(5))}` : place.image} target="_blank" rel="noreferrer" className="text-primary hover:underline">Photo source</a>}</div>
                {selectedPlace?.id === place.id && recommendations.length > 0 && <div className="mt-4 border-t border-border pt-3"><p className="text-xs font-extrabold uppercase tracking-wider text-primary">Similar places nearby</p><div className="mt-2 flex flex-wrap gap-2">{recommendations.map((recommendation) => <button key={recommendation.id} type="button" onClick={() => setSelectedPlace(recommendation)} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white">{recommendation.name}</button>)}</div></div>}
              </article>)}
              {visiblePlaces.length === 0 && <p className="rounded-2xl border border-dashed border-primary/20 bg-white p-8 text-center text-sm text-muted-foreground">No places match this category.</p>}
            </div>
          </div>
        </section>}

        <section className="mx-auto mt-12 max-w-4xl rounded-[26px] border border-primary/10 bg-[#f3f5f0] p-5 sm:p-7" aria-labelledby="ai-gems-heading">
          <div className="flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-primary"><Gem className="h-5 w-5" /></div><div><h2 id="ai-gems-heading" className="font-bold">Build a cultural guide</h2><p className="mt-1 text-sm text-muted-foreground">Ask the existing CultureLens guide to explore a destination by theme.</p></div></div>
          <form onSubmit={handleAiSubmit} className="mt-4 grid gap-3 sm:grid-cols-[1fr_220px_auto]">
            <label className="sr-only" htmlFor="ai-location">Destination</label><input id="ai-location" value={location} onChange={(event) => setLocation(event.target.value)} required placeholder="Destination" className="h-11 rounded-xl px-3" />
            <label className="sr-only" htmlFor="ai-category">Category</label><select id="ai-category" value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-xl px-3"><option value="all">All categories</option><option value="historical sites">Historical sites</option><option value="local markets">Local markets</option><option value="art and museums">Art and museums</option><option value="spiritual places">Spiritual places</option></select>
            <Button type="submit" disabled={isLoading || !location.trim()} className="h-11 rounded-xl"><Send className="mr-2 h-4 w-4" />Discover</Button>
          </form>
          {isLoading && <AILoading message="Uncovering hidden treasures…" />}{error && <AIError message={error} onRetry={reset} />}{result && <AIResult content={result} onReset={reset} />}
        </section>
      </Container>
    </section>
  );
}
