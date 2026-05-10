'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RouteView } from '@/components/route/RouteView';
import { SAMPLE_ROUTE } from '@/lib/mock-data';
import type { GeneratedRoute } from '@/lib/types';

export default function RoutePage() {
  const router = useRouter();
  const [route, setRoute] = useState<GeneratedRoute | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('flowroute_route');
    if (raw) {
      try {
        setRoute(JSON.parse(raw));
        return;
      } catch (_) {}
    }
    // Fallback to sample route for direct navigation
    setRoute(SAMPLE_ROUTE);
  }, []);

  if (!route) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return <RouteView route={route} />;
}
