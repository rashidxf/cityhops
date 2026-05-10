'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { LOADING_PHRASES, generateMockRoute } from '@/lib/mock-data';
import type { TripConfig } from '@/lib/types';

const STEPS_TIMING = [0, 800, 1600, 2400, 3200, 4000];

export function GeneratingView() {
  const router = useRouter();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % LOADING_PHRASES.length);
    }, 1800);

    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 95) return p;
        return p + Math.random() * 4 + 1;
      });
    }, 120);

    const dotInterval = setInterval(() => {
      setDots((d) => (d % 3) + 1);
    }, 500);

    const timer = setTimeout(() => {
      setProgress(100);
      const raw = sessionStorage.getItem('flowroute_config');
      if (raw) {
        try {
          const config: TripConfig = JSON.parse(raw);
          const route = generateMockRoute(config);
          sessionStorage.setItem('flowroute_route', JSON.stringify(route));
        } catch (_) {}
      }
      setTimeout(() => router.push('/route'), 400);
    }, 5000);

    return () => {
      clearInterval(phraseInterval);
      clearInterval(progressInterval);
      clearInterval(dotInterval);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 max-w-lg mx-auto relative overflow-hidden">
      {/* Background pulse */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, #ff6b35 0%, transparent 70%)' }}
        />
      </div>

      {/* Logo */}
      <div className="absolute top-6 left-6">
        <Logo size="sm" />
      </div>

      {/* Main animation */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Animated route orb */}
        <div className="relative mb-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="w-24 h-24 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, #ff6b35 50%, transparent 100%)',
              padding: '3px',
            }}
          >
            <div className="w-full h-full rounded-full bg-[#09090b] flex items-center justify-center">
              <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
                <defs>
                  <linearGradient id="gen-logo" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ff6b35" />
                    <stop offset="1" stopColor="#f7b733" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 16 C10 16 18 12 24 20 C30 28 22 34 30 38 C38 42 42 36 42 36"
                  stroke="url(#gen-logo)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="10" cy="16" r="4" fill="#ff6b35" />
                <motion.circle
                  cx="10"
                  cy="16"
                  r="4"
                  fill="none"
                  stroke="#ff6b35"
                  strokeWidth="1.5"
                  animate={{ r: [4, 10, 4], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <circle cx="42" cy="36" r="4" fill="#f7b733" />
              </svg>
            </div>
          </motion.div>

          {/* Orbiting dots */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-orange-500"
              animate={{ rotate: 360 + i * 120 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
              style={{
                top: '50%',
                left: '50%',
                transformOrigin: '0 -44px',
                marginTop: '-4px',
                marginLeft: '-4px',
                opacity: 0.5 + i * 0.15,
              }}
            />
          ))}
        </div>

        {/* Phrase */}
        <div className="h-8 flex items-center mb-2">
          <AnimatePresence mode="wait">
            <motion.h2
              key={phraseIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-xl font-semibold text-white"
            >
              {LOADING_PHRASES[phraseIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <p className="text-[#8b8ba8] text-sm mb-10">
          Building your perfect adventure{'.'
            .repeat(dots)
            .padEnd(3, ' ')}
        </p>

        {/* Progress bar */}
        <div className="w-64 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #ff6b35, #f7b733)' }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        <p className="text-xs text-[#4a4a6a] mt-3">{Math.round(Math.min(progress, 100))}% complete</p>
      </div>

      {/* Step checklist */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-12 w-full px-6 space-y-2"
      >
        {[
          'Analyzing your interests',
          'Checking local conditions',
          'Selecting the best spots',
          'Optimizing the route',
          'Adding finishing touches',
        ].map((label, i) => {
          const done = progress > STEPS_TIMING[i + 1] / 50;
          return (
            <div key={label} className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center ${
                  done ? 'border-orange-500 bg-orange-500' : 'border-white/10'
                }`}
              >
                {done && (
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className={`text-xs transition-colors ${done ? 'text-white' : 'text-[#4a4a6a]'}`}>{label}</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
