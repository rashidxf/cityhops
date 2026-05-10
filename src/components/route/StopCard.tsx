'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, ArrowDown, Star, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { Stop } from '@/lib/types';
import { STOP_TYPE_COLORS, formatDuration } from '@/lib/utils';

interface StopCardProps {
  stop: Stop;
  index: number;
  isLast: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

const TYPE_LABELS: Record<string, string> = {
  landmark: 'Landmark',
  food: 'Food & Drink',
  hidden_gem: 'Hidden Gem',
  museum: 'Museum',
  park: 'Park',
  cafe: 'Café',
  viewpoint: 'Viewpoint',
  market: 'Market',
  bar: 'Bar',
};

export function StopCard({ stop, index, isLast, isActive, onClick }: StopCardProps) {
  const gradientClass = STOP_TYPE_COLORS[stop.type] ?? 'from-zinc-500 to-zinc-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Timeline connector */}
      {!isLast && (
        <div className="absolute left-[15px] top-[56px] bottom-[-16px] w-px bg-gradient-to-b from-white/10 to-transparent z-0" />
      )}

      {/* Travel time badge */}
      {stop.travelFromPrevious > 0 && (
        <div className="flex items-center gap-2 ml-10 mb-2">
          <ArrowDown className="w-3 h-3 text-[#4a4a6a]" />
          <span className="text-xs text-[#4a4a6a]">
            {formatDuration(stop.travelFromPrevious)} · {stop.travelInstructions}
          </span>
        </div>
      )}

      <button
        onClick={onClick}
        className={`relative w-full text-left rounded-2xl border transition-all duration-200 overflow-hidden ${
          isActive
            ? 'border-orange-500/40 bg-orange-500/5'
            : 'border-white/[0.07] bg-[#18181f] hover:border-white/[0.14] hover:bg-[#1e1e28]'
        }`}
      >
        {/* Hidden gem flag */}
        {stop.isHidden && (
          <div className="absolute top-3 right-3 z-10">
            <div className="flex items-center gap-1 bg-violet-500/20 border border-violet-500/30 text-violet-400 text-xs font-medium px-2 py-0.5 rounded-full">
              <Sparkles className="w-2.5 h-2.5" />
              Hidden gem
            </div>
          </div>
        )}

        <div className="flex gap-3 p-4">
          {/* Number */}
          <div className="flex-shrink-0 pt-0.5 z-10 relative">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
              {index + 1}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-sm font-semibold text-white leading-tight">{stop.name}</h3>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <Badge variant="muted">{TYPE_LABELS[stop.type]}</Badge>
              <div className="flex items-center gap-1 text-[10px] text-amber-400">
                <Star className="w-2.5 h-2.5 fill-amber-400" />
                {stop.rating}
              </div>
            </div>

            <p className="text-xs text-[#8b8ba8] leading-relaxed mb-3 line-clamp-2">{stop.description}</p>

            {/* AI reason */}
            <div className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-2.5 mb-3">
              <div className="flex items-start gap-2">
                <Sparkles className="w-3 h-3 text-orange-400 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#8b8ba8] leading-relaxed">{stop.aiReason}</p>
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-xs text-[#8b8ba8]">
                <Clock className="w-3 h-3" />
                <span>{formatDuration(stop.duration)} here</span>
              </div>
              {stop.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="text-[10px] text-[#4a4a6a]">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Image strip at bottom */}
        {stop.image && (
          <div className="relative h-28 w-full overflow-hidden">
            <Image
              src={stop.image}
              alt={stop.name}
              fill
              className="object-cover opacity-60 hover:opacity-80 transition-opacity"
              sizes="(max-width: 512px) 100vw, 512px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181f] via-[#18181f]/40 to-transparent" />
            <div className="absolute bottom-2 right-3 text-xs text-white/50">{stop.address}</div>
          </div>
        )}
      </button>
    </motion.div>
  );
}
