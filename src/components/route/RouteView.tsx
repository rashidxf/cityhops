'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StopCard } from './StopCard';
import type { GeneratedRoute } from '@/lib/types';
import { formatDuration, TRAVEL_MODE_ICONS } from '@/lib/utils';
import { ArrowLeft, RefreshCw, Share2, Clock, MapPin, Footprints, ChevronDown } from 'lucide-react';

const RouteMap = dynamic(() => import('./RouteMap'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-[#1a1a2e] rounded-2xl animate-pulse" />,
});

interface RouteViewProps {
  route: GeneratedRoute;
}

export function RouteView({ route }: RouteViewProps) {
  const router = useRouter();
  const [activeStop, setActiveStop] = useState<string | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const timeConsumed = route.stops.reduce((sum, s) => sum + s.duration + s.travelFromPrevious, 0);
  const progress = Math.min((timeConsumed / (route.config.duration * 60)) * 100, 100);
  const modeIcon = TRAVEL_MODE_ICONS[route.config.travelMode] ?? '🚶';

  const handleShare = async () => {
    const text = `🗺️ My FlowRoute in ${route.city}: ${route.stops.map((s) => s.name).join(' → ')} (${formatDuration(route.totalDuration)})`;
    if (navigator.share) {
      await navigator.share({ title: 'My FlowRoute', text }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(text).catch(() => {});
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  const handleRegenerate = () => {
    router.push('/generating');
  };

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto relative">
      {/* Share toast */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#18181f] border border-white/[0.1] text-white text-sm px-4 py-2.5 rounded-2xl shadow-xl"
          >
            Route copied to clipboard ✓
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map section */}
      <div
        className={`relative transition-all duration-500 ${mapExpanded ? 'h-[60vh]' : 'h-[42vh]'}`}
      >
        <RouteMap route={route} activeStop={activeStop} onStopClick={setActiveStop} />

        {/* Map overlay - top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
          <button
            onClick={() => router.push('/')}
            className="w-9 h-9 bg-[#0d0d14]/80 backdrop-blur-md rounded-xl border border-white/[0.1] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>
          <Logo size="sm" />
          <div className="flex gap-2">
            <button
              onClick={() => setMapExpanded((e) => !e)}
              className="w-9 h-9 bg-[#0d0d14]/80 backdrop-blur-md rounded-xl border border-white/[0.1] flex items-center justify-center"
            >
              <ChevronDown className={`w-4 h-4 text-white transition-transform ${mapExpanded ? 'rotate-180' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="w-9 h-9 bg-[#0d0d14]/80 backdrop-blur-md rounded-xl border border-white/[0.1] flex items-center justify-center"
            >
              <Share2 className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Bottom gradient on map */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none" />
      </div>

      {/* Route summary header */}
      <div className="px-5 pt-3 pb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-xl font-bold text-white">{route.city}</h1>
              <p className="text-xs text-[#8b8ba8] mt-0.5">{route.summary}</p>
            </div>
            <Badge variant="brand">{route.mood}</Badge>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-3 flex-wrap mb-4">
            <StatPill icon={Clock} label={formatDuration(route.totalDuration)} />
            <StatPill icon={MapPin} label={`${route.stops.length} stops`} />
            <StatPill icon={Footprints} label={`${modeIcon} ${route.totalDistance}`} />
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-[10px] text-[#4a4a6a] mb-1.5">
              <span>Time used</span>
              <span>{formatDuration(timeConsumed)} / {formatDuration(route.config.duration * 60)}</span>
            </div>
            <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #ff6b35, #f7b733)' }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stops list */}
      <div ref={listRef} className="flex-1 px-5 pb-32 space-y-4 overflow-y-auto">
        {route.stops.map((stop, i) => (
          <StopCard
            key={stop.id}
            stop={stop}
            index={i}
            isLast={i === route.stops.length - 1}
            isActive={activeStop === stop.id}
            onClick={() => setActiveStop(activeStop === stop.id ? null : stop.id)}
          />
        ))}

        {/* End of route */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: route.stops.length * 0.08 + 0.2 }}
          className="flex flex-col items-center pt-4 pb-2 text-center"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2">
            <span className="text-lg">🏁</span>
          </div>
          <div className="text-sm font-medium text-white mb-1">Route complete</div>
          <div className="text-xs text-[#8b8ba8]">
            {route.config.returnHome ? 'Return route included below' : 'You made it!'}
          </div>
        </motion.div>
      </div>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-gradient-to-t from-[#09090b] via-[#09090b]/95 to-transparent max-w-lg mx-auto">
        <div className="flex gap-3">
          <Button variant="secondary" size="md" className="flex-1" onClick={handleRegenerate}>
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </Button>
          <Button variant="brand" size="md" className="flex-1" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            Share Route
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatPill({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.06] rounded-xl px-2.5 py-1.5">
      <Icon className="w-3 h-3 text-[#8b8ba8]" />
      <span className="text-xs font-medium text-white">{label}</span>
    </div>
  );
}
