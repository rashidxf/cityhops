'use client';

import { useEffect, useRef } from 'react';
import type { GeneratedRoute, Stop } from '@/lib/types';
import { STOP_TYPE_COLORS } from '@/lib/utils';

interface RouteMapProps {
  route: GeneratedRoute;
  activeStop?: string | null;
  onStopClick?: (id: string) => void;
}

const STOP_TYPE_HEX: Record<string, string> = {
  landmark: '#f59e0b',
  food: '#f43f5e',
  hidden_gem: '#8b5cf6',
  museum: '#3b82f6',
  park: '#10b981',
  cafe: '#d97706',
  viewpoint: '#0ea5e9',
  market: '#f97316',
  bar: '#7c3aed',
};

export default function RouteMap({ route, activeStop, onStopClick }: RouteMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylineRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return;

    import('leaflet').then((L) => {
      if (mapInstanceRef.current) return;

      const center: [number, number] = route.stops[0]?.coordinates ?? [52.52, 13.405];

      const map = L.map(mapRef.current!, {
        center,
        zoom: 14,
        zoomControl: false,
        attributionControl: false,
      });

      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        { maxZoom: 19 }
      ).addTo(map);

      L.control.attribution({ prefix: false }).addTo(map);

      mapInstanceRef.current = map;

      // Route polyline
      const coords = route.stops.map((s) => s.coordinates as [number, number]);
      polylineRef.current = L.polyline(coords, {
        color: '#ff6b35',
        weight: 3,
        opacity: 0.8,
        dashArray: '6 6',
      }).addTo(map);

      // Markers
      route.stops.forEach((stop, i) => {
        const color = STOP_TYPE_HEX[stop.type] ?? '#ff6b35';
        const isActive = activeStop === stop.id;

        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              width: 32px; height: 32px; border-radius: 50%;
              background: linear-gradient(135deg, ${color}dd, ${color}99);
              border: 2px solid ${color};
              display: flex; align-items: center; justify-content: center;
              font-size: 12px; font-weight: 700; color: white;
              box-shadow: 0 4px 12px ${color}44, 0 0 0 4px ${color}22;
              cursor: pointer;
              transform: ${isActive ? 'scale(1.2)' : 'scale(1)'};
              transition: transform 0.2s;
            ">${i + 1}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        });

        const marker = L.marker(stop.coordinates as [number, number], { icon });

        marker.on('click', () => onStopClick?.(stop.id));

        const popup = L.popup({ className: 'custom-route-popup', closeButton: false }).setContent(`
          <div style="padding: 4px 0;">
            <div style="font-size: 13px; font-weight: 600; color: #f4f4f8; margin-bottom: 2px;">${stop.name}</div>
            <div style="font-size: 11px; color: #8b8ba8;">${stop.duration} min · ${stop.address}</div>
          </div>
        `);

        marker.bindPopup(popup);
        marker.addTo(map);
        markersRef.current.push(marker);
      });

      // Fit bounds
      if (coords.length > 1) {
        map.fitBounds(L.latLngBounds(coords), { padding: [32, 32] });
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
      }
    };
  }, [route]);

  // Update active marker appearance
  useEffect(() => {
    if (!mapInstanceRef.current || !activeStop) return;
    const stop = route.stops.find((s) => s.id === activeStop);
    if (stop) {
      mapInstanceRef.current.panTo(stop.coordinates, { animate: true, duration: 0.5 });
    }
  }, [activeStop, route.stops]);

  return (
    <div ref={mapRef} className="w-full h-full rounded-2xl overflow-hidden" style={{ background: '#1a1a2e' }} />
  );
}
