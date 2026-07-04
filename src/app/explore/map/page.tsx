'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Loader2, Gem, UtensilsCrossed, Landmark, Plus } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { CultureMap, type MapMarker } from '@/components/map';

const sampleMarkers: MapMarker[] = [
  {
    id: 'taj-mahal',
    lat: 27.1751,
    lng: 78.0421,
    title: 'Taj Mahal',
    description: 'A stunning ivory-white marble mausoleum — a masterpiece of Mughal architecture.',
    type: 'heritage',
  },
  {
    id: 'chandni-chowk',
    lat: 28.6506,
    lng: 77.2303,
    title: 'Chandni Chowk Street Food',
    description: 'One of the oldest and busiest markets in Old Delhi, famous for street food.',
    type: 'food',
  },
  {
    id: 'hampi',
    lat: 15.335,
    lng: 76.46,
    title: 'Hampi Ruins',
    description: 'Hidden gem — ancient Vijayanagara Empire ruins most tourists miss.',
    type: 'hidden-gem',
  },
  {
    id: 'varanasi',
    lat: 25.3176,
    lng: 83.0068,
    title: 'Varanasi Ghats',
    description: 'One of the oldest continuously inhabited cities, spiritual heart of India.',
    type: 'destination',
  },
  {
    id: 'jaipur',
    lat: 26.9124,
    lng: 75.7873,
    title: 'Jaipur — Pink City',
    description: 'The Pink City — rich Rajasthani culture, palaces, and artisan markets.',
    type: 'destination',
  },
];

export default function MapExplorePage() {
  const [markers, setMarkers] = useState<MapMarker[]>(sampleMarkers);
  const [center, setCenter] = useState<[number, number]>([22.5, 78.9]);
  const [zoom, setZoom] = useState(5);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [newMarkerTitle, setNewMarkerTitle] = useState('');
  const [newMarkerType, setNewMarkerType] = useState<MapMarker['type']>('hidden-gem');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleSearch = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);

    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();

      if (response.ok) {
        setCenter([data.lat, data.lng]);
        setZoom(12);

        // Add destination marker
        const newMarker: MapMarker = {
          id: `search-${Date.now()}`,
          lat: data.lat,
          lng: data.lng,
          title: searchQuery,
          description: data.display_name,
          type: 'destination',
        };
        setMarkers((prev) => [...prev.filter((m) => !m.id.startsWith('search-')), newMarker]);
      }
    } catch {
      // Silently fail
    } finally {
      setIsSearching(false);
    }
  }, [searchQuery]);

  const handleAddMarker = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMarkerTitle.trim()) return;
    setIsSearching(true);

    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(newMarkerTitle)}`);
      const data = await response.json();

      if (response.ok) {
        const newMarker: MapMarker = {
          id: `custom-${Date.now()}`,
          lat: data.lat,
          lng: data.lng,
          title: newMarkerTitle,
          description: `Custom ${newMarkerType.replace('-', ' ')} marker`,
          type: newMarkerType,
        };
        setMarkers((prev) => [...prev, newMarker]);
        setNewMarkerTitle('');
        setShowAddForm(false);
      }
    } catch {
      // Silently fail
    } finally {
      setIsSearching(false);
    }
  }, [newMarkerTitle, newMarkerType]);

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Cultural Map Explorer
              </h1>
              <p className="mt-1 text-muted-foreground">
                Discover destinations, hidden gems, food spots, and heritage sites on the map.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-xl"
              onClick={() => setShowAddForm(!showAddForm)}
            >
              <Plus className="h-4 w-4" />
              Add Marker
            </Button>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mt-6">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a destination... (e.g., Paris, Tokyo, Cairo)"
                  className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  aria-label="Search destination"
                />
              </div>
              <Button type="submit" className="rounded-xl px-5" disabled={isSearching}>
                {isSearching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </Button>
            </div>
          </form>

          {/* Add Marker Form */}
          {showAddForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddMarker}
              className="mt-4 flex flex-col gap-3 rounded-xl border border-border/60 bg-card p-4 sm:flex-row sm:items-end"
            >
              <div className="flex-1">
                <label className="block text-xs font-medium text-muted-foreground">Place Name</label>
                <input
                  type="text"
                  value={newMarkerTitle}
                  onChange={(e) => setNewMarkerTitle(e.target.value)}
                  placeholder="e.g., Red Fort, Delhi"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground">Type</label>
                <select
                  value={newMarkerType}
                  onChange={(e) => setNewMarkerType(e.target.value as MapMarker['type'])}
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none sm:w-40"
                >
                  <option value="destination">Destination</option>
                  <option value="hidden-gem">Hidden Gem</option>
                  <option value="food">Food Spot</option>
                  <option value="heritage">Heritage</option>
                </select>
              </div>
              <Button type="submit" size="sm" className="rounded-lg" disabled={isSearching}>
                Add
              </Button>
            </motion.form>
          )}

          {/* Map */}
          <div className="mt-6">
            <CultureMap
              center={center}
              zoom={zoom}
              markers={markers}
              height="500px"
            />
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-border/60 bg-card px-5 py-3">
            <span className="text-xs font-medium text-muted-foreground">Legend:</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-indigo-500" />
              <span className="text-xs text-muted-foreground">Destination</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gem className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs text-muted-foreground">Hidden Gem</span>
            </div>
            <div className="flex items-center gap-1.5">
              <UtensilsCrossed className="h-3.5 w-3.5 text-rose-500" />
              <span className="text-xs text-muted-foreground">Food Spot</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Landmark className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs text-muted-foreground">Heritage</span>
            </div>
          </div>

          {/* Markers List */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-foreground">Pinned Locations ({markers.length})</h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {markers.map((marker) => (
                <div
                  key={marker.id}
                  className="cursor-pointer rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/30 hover:shadow-sm"
                  onClick={() => {
                    setCenter([marker.lat, marker.lng]);
                    setZoom(14);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{
                        background:
                          marker.type === 'destination'
                            ? '#6366f1'
                            : marker.type === 'hidden-gem'
                            ? '#10b981'
                            : marker.type === 'food'
                            ? '#f43f5e'
                            : '#f59e0b',
                      }}
                    />
                    <h3 className="text-sm font-semibold text-foreground">{marker.title}</h3>
                  </div>
                  {marker.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {marker.description}
                    </p>
                  )}
                  <span className="mt-2 inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium capitalize text-muted-foreground">
                    {marker.type.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
