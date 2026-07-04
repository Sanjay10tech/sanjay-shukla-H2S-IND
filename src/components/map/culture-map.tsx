'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import('./map-renderer').then((mod) => mod.MapRenderer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[400px] items-center justify-center rounded-2xl border border-border/60 bg-muted/20">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    ),
  }
);

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  description?: string;
  type: 'destination' | 'hidden-gem' | 'food' | 'heritage';
}

interface CultureMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  className?: string;
  height?: string;
}

export function CultureMap({
  center = [20, 0],
  zoom = 2,
  markers = [],
  className = '',
  height = '500px',
}: CultureMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-border/60 bg-muted/20 ${className}`}
        style={{ height }}
      >
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-border/60 ${className}`} style={{ height }}>
      <MapContainer center={center} zoom={zoom} markers={markers} />
    </div>
  );
}
