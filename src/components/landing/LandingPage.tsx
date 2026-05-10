'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Clock, MapPin, Zap } from 'lucide-react';

const ROTATING_WORDS = ['Berlin', 'Paris', 'Tokyo', 'New York', 'Barcelona', 'Rome', 'Amsterdam'];

const FEATURES = [
  { icon: Clock, label: 'Time-aware', desc: 'Routes that fit your schedule, not the other way around' },
  { icon: Sparkles, label: 'AI-curated', desc: 'Handpicked by AI trained on thousands of city experiences' },
  { icon: Zap, label: 'Zero waste', desc: 'Optimized routes — no backtracking, no missed gems' },
];

const SAMPLE_STOPS = [
  { name: 'Brandenburg Gate', time: '20 min', type: '🏛️ Landmark', delay: 0 },
  { name: 'Bonanza Coffee', time: '25 min', type: '☕ Café', delay: 0.1 },
  { name: 'Museum Island', time: '25 min', type: '📸 Viewpoint', delay: 0.2 },
];

export function LandingPage() {
  const router = useRouter();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/[0.06] blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-violet-500/[0.04] blur-[80px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-lg mx-auto w-full">
        <Logo size="md" />
        <button
          onClick={() => router.push('/plan')}
          className="text-sm text-[#8b8ba8] hover:text-white transition-colors"
        >
          Start planning
        </button>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-lg mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-xs font-medium text-orange-400">AI-powered city adventures</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] mb-4 tracking-tight">
            Explore{' '}
            <span className="relative inline-block">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="brand-text inline-block"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            on your terms.
          </h1>

          <p className="text-[#8b8ba8] text-lg leading-relaxed mb-10">
            Tell us your time budget and interests.
            <br />
            AI creates the perfect city adventure — no planning needed.
          </p>

          {/* CTA */}
          <Button
            size="lg"
            className="w-full mb-4 rounded-2xl text-base"
            onClick={() => router.push('/plan')}
          >
            Plan My Route
            <ArrowRight className="w-5 h-5" />
          </Button>

          <p className="text-xs text-[#4a4a6a]">
            Free to use · No account needed · Takes 30 seconds
          </p>
        </motion.div>

        {/* Sample Route Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 w-full"
        >
          <div className="surface rounded-3xl p-5">
            {/* Card header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl brand-gradient flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Berlin · 4 hours</div>
                  <div className="text-xs text-[#8b8ba8]">History + Cafés · Walking</div>
                </div>
              </div>
              <div className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-2.5 py-1 font-medium">
                AI Generated
              </div>
            </div>

            {/* Stops preview */}
            <div className="space-y-3">
              {SAMPLE_STOPS.map((stop, i) => (
                <motion.div
                  key={stop.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + stop.delay, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full brand-gradient flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{stop.name}</div>
                    <div className="text-xs text-[#8b8ba8]">{stop.type}</div>
                  </div>
                  <div className="text-xs text-[#8b8ba8] bg-white/[0.04] px-2 py-1 rounded-lg flex-shrink-0">
                    {stop.time}
                  </div>
                </motion.div>
              ))}

              <div className="pt-2 border-t border-white/[0.06] text-xs text-[#4a4a6a] flex items-center gap-1.5">
                <span>+ 3 more stops</span>
                <span>·</span>
                <span>2.1 km total</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 grid grid-cols-3 gap-3 w-full"
        >
          {FEATURES.map((f) => (
            <div key={f.label} className="text-center">
              <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mx-auto mb-2">
                <f.icon className="w-4.5 h-4.5 text-orange-400" size={18} />
              </div>
              <div className="text-xs font-semibold text-white mb-0.5">{f.label}</div>
              <div className="text-[10px] text-[#4a4a6a] leading-tight">{f.desc}</div>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-[#4a4a6a]">
        Made with <span className="text-orange-500">♥</span> for curious travellers
      </footer>
    </div>
  );
}
