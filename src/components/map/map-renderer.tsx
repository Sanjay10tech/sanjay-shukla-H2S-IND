'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import type { MapMarker } from './culture-map';

// Fix Leaflet default marker icons in Next.js
const createIcon = (type: MapMarker['type']) => {
  const colors: Record<MapMarker['type'], string> = {
    destination: '#6366f1', // indigo
    'hidden-gem': '#10b981', // emerald
    food: '#f43f5e', // rose
    heritage: '#f59e0b', // amber
  };

  const color = colors[type] || '#6366f1';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

// Component to handle map center changes
function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [map, center, zoom]);

  return null;
}

interface MapRendererProps {
  center: [number, number];
  zoom: number;
  markers: MapMarker[];
}

export function MapRenderer({ center, zoom, markers }: MapRendererProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapUpdater center={center} zoom={zoom} />

      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={[marker.lat, marker.lng]}
          icon={createIcon(marker.type)}
        >
          <Popup>
            <div className="min-w-[180px] p-1">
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
                <strong className="text-sm font-semibold">{marker.title}</strong>
              </div>
              {marker.description && (
                <p className="mt-1 text-xs text-gray-600">{marker.description}</p>
              )}
              <span className="mt-1 inline-block rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium capitalize text-gray-500">
                {marker.type.replace('-', ' ')}
              </span>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
