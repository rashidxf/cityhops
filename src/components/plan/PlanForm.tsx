'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { INTERESTS, type TripConfig, type Interest, type TravelMode, type Budget } from '@/lib/types';
import { formatHours } from '@/lib/utils';
import { ArrowLeft, ArrowRight, MapPin, Clock, Compass, Wallet, Utensils, Home } from 'lucide-react';

const DURATION_OPTIONS = [1, 2, 3, 4, 6, 8];
const TRAVEL_MODES: { id: TravelMode; label: string; emoji: string; desc: string }[] = [
  { id: 'walking', label: 'Walking', emoji: '🚶', desc: 'Slow & immersive' },
  { id: 'bike', label: 'Bike', emoji: '🚲', desc: 'Breezy & fast' },
  { id: 'transit', label: 'Transit', emoji: '🚇', desc: 'Cover more ground' },
  { id: 'car', label: 'Car', emoji: '🚗', desc: 'Maximum range' },
];
const BUDGET_OPTIONS: { id: Budget; label: string; desc: string; emoji: string }[] = [
  { id: 'free', label: 'Free', desc: 'Parks, views & streets', emoji: '🆓' },
  { id: 'budget', label: 'Budget', desc: 'Under €10 per stop', emoji: '💰' },
  { id: 'moderate', label: 'Moderate', desc: 'The sweet spot', emoji: '✨' },
  { id: 'splurge', label: 'Splurge', desc: 'No compromises', emoji: '🎩' },
];

const STEPS = ['location', 'time', 'style', 'preferences', 'review'] as const;
type Step = (typeof STEPS)[number];

const SLIDE = {
  initial: (dir: number) => ({ x: dir * 40, opacity: 0, filter: 'blur(4px)' }),
  animate: { x: 0, opacity: 1, filter: 'blur(0px)' },
  exit: (dir: number) => ({ x: -dir * 40, opacity: 0, filter: 'blur(4px)' }),
};

export function PlanForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('location');
  const [dir, setDir] = useState(1);
  const [config, setConfig] = useState<Partial<TripConfig>>({
    duration: 3,
    travelMode: 'walking',
    interests: [],
    budget: 'moderate',
    includeFoodStops: true,
    returnHome: false,
    coordinates: [52.52, 13.405],
  });

  const stepIndex = STEPS.indexOf(step);

  const go = (next: Step, d = 1) => {
    setDir(d);
    setTimeout(() => setStep(next), 10);
  };

  const update = (patch: Partial<TripConfig>) =>
    setConfig((c) => ({ ...c, ...patch }));

  const toggleInterest = (id: Interest) => {
    const cur = config.interests ?? [];
    update({ interests: cur.includes(id) ? cur.filter((i) => i !== id) : [...cur, id] });
  };

  const canNext = () => {
    if (step === 'location') return (config.location?.trim().length ?? 0) > 0;
    if (step === 'style') return (config.interests?.length ?? 0) > 0;
    return true;
  };

  const handleSubmit = async () => {
    const full = config as TripConfig;
    sessionStorage.setItem('flowroute_config', JSON.stringify(full));
    router.push('/generating');
  };

  const nextStep = () => {
    const i = stepIndex;
    if (i < STEPS.length - 1) go(STEPS[i + 1]);
  };
  const prevStep = () => {
    if (stepIndex > 0) go(STEPS[stepIndex - 1], -1);
    else router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto px-6">
      {/* Nav */}
      <div className="flex items-center justify-between py-5">
        <button onClick={prevStep} className="p-2 -ml-2 text-[#8b8ba8] hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Logo size="sm" />
        <div className="text-xs text-[#4a4a6a]">
          {stepIndex + 1} / {STEPS.length}
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-1.5 mb-8">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className="h-1 flex-1 rounded-full transition-all duration-500"
            style={{
              background: i <= stepIndex ? 'linear-gradient(90deg, #ff6b35, #f7b733)' : 'rgba(255,255,255,0.07)',
            }}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex-1">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={SLIDE}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 'location' && <LocationStep config={config} update={update} />}
            {step === 'time' && <TimeStep config={config} update={update} />}
            {step === 'style' && <StyleStep config={config} toggleInterest={toggleInterest} update={update} />}
            {step === 'preferences' && <PreferencesStep config={config} update={update} />}
            {step === 'review' && <ReviewStep config={config} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer CTA */}
      <div className="py-6">
        {step === 'review' ? (
          <Button size="lg" className="w-full" onClick={handleSubmit}>
            <span>Generate My Route</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
        ) : (
          <Button size="lg" className="w-full" onClick={nextStep} disabled={!canNext()}>
            Continue
            <ArrowRight className="w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}

function StepHeader({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <div className="w-12 h-12 rounded-2xl brand-gradient flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h2 className="text-2xl font-bold mb-1.5">{title}</h2>
      <p className="text-[#8b8ba8] text-sm">{subtitle}</p>
    </div>
  );
}

function LocationStep({ config, update }: { config: Partial<TripConfig>; update: (p: Partial<TripConfig>) => void }) {
  const SUGGESTIONS = ['Berlin, Germany', 'Paris, France', 'Tokyo, Japan', 'New York, USA', 'Barcelona, Spain'];
  return (
    <div>
      <StepHeader icon={MapPin} title="Where are you?" subtitle="Enter your current city or the city you're visiting." />
      <div className="relative mb-4">
        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b8ba8]" />
        <input
          type="text"
          value={config.location ?? ''}
          onChange={(e) => update({ location: e.target.value })}
          placeholder="e.g. Berlin, Germany"
          className="w-full bg-[#18181f] border border-white/[0.07] rounded-2xl pl-10 pr-4 py-4 text-base text-white placeholder:text-[#4a4a6a] focus:outline-none focus:border-orange-500/50 focus:bg-[#1e1e28] transition-all"
          autoFocus
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => update({ location: s })}
            className={`text-sm px-3 py-1.5 rounded-xl border transition-all ${
              config.location === s
                ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                : 'bg-white/[0.04] border-white/[0.07] text-[#8b8ba8] hover:border-white/[0.15] hover:text-white'
            }`}
          >
            {s.split(',')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}

function TimeStep({ config, update }: { config: Partial<TripConfig>; update: (p: Partial<TripConfig>) => void }) {
  return (
    <div>
      <StepHeader icon={Clock} title="How much time?" subtitle="We'll pack it perfectly — no rushed moments, no wasted minutes." />
      <div className="grid grid-cols-3 gap-3 mb-8">
        {DURATION_OPTIONS.map((h) => (
          <button
            key={h}
            onClick={() => update({ duration: h })}
            className={`relative flex flex-col items-center justify-center py-5 rounded-2xl border transition-all ${
              config.duration === h
                ? 'border-orange-500/50 bg-orange-500/10'
                : 'border-white/[0.07] bg-[#18181f] hover:border-white/[0.15]'
            }`}
          >
            <span className={`text-2xl font-bold ${config.duration === h ? 'text-orange-400' : 'text-white'}`}>
              {h}
            </span>
            <span className="text-xs text-[#8b8ba8] mt-0.5">{h === 1 ? 'hour' : 'hours'}</span>
            {config.duration === h && (
              <motion.div
                layoutId="time-sel"
                className="absolute inset-0 rounded-2xl border border-orange-500/50 bg-orange-500/5 pointer-events-none"
              />
            )}
          </button>
        ))}
      </div>

      <div className="mb-3 text-sm font-medium text-[#8b8ba8] uppercase tracking-wider">Travel mode</div>
      <div className="grid grid-cols-2 gap-3">
        {TRAVEL_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => update({ travelMode: m.id })}
            className={`flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
              config.travelMode === m.id
                ? 'border-orange-500/50 bg-orange-500/10'
                : 'border-white/[0.07] bg-[#18181f] hover:border-white/[0.15]'
            }`}
          >
            <span className="text-2xl">{m.emoji}</span>
            <div>
              <div className={`text-sm font-semibold ${config.travelMode === m.id ? 'text-orange-400' : 'text-white'}`}>
                {m.label}
              </div>
              <div className="text-xs text-[#8b8ba8]">{m.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StyleStep({
  config,
  toggleInterest,
  update,
}: {
  config: Partial<TripConfig>;
  toggleInterest: (id: Interest) => void;
  update: (p: Partial<TripConfig>) => void;
}) {
  const selected = config.interests ?? [];
  return (
    <div>
      <StepHeader icon={Compass} title="What excites you?" subtitle="Pick at least one. The AI will balance your vibe." />
      <div className="flex flex-wrap gap-2.5">
        {INTERESTS.map((interest) => {
          const active = selected.includes(interest.id);
          return (
            <button
              key={interest.id}
              onClick={() => toggleInterest(interest.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-medium transition-all ${
                active
                  ? 'border-orange-500/50 bg-orange-500/10 text-orange-400'
                  : 'border-white/[0.07] bg-[#18181f] text-[#8b8ba8] hover:border-white/[0.2] hover:text-white'
              }`}
            >
              <span>{interest.emoji}</span>
              <span>{interest.label}</span>
            </button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-xs text-[#8b8ba8]"
        >
          {selected.length} selected · AI will blend these into a balanced route
        </motion.p>
      )}
    </div>
  );
}

function PreferencesStep({
  config,
  update,
}: {
  config: Partial<TripConfig>;
  update: (p: Partial<TripConfig>) => void;
}) {
  return (
    <div>
      <StepHeader icon={Wallet} title="Final details" subtitle="Last few touches to make this route truly yours." />

      {/* Budget */}
      <div className="mb-6">
        <div className="text-sm font-medium mb-3 text-[#8b8ba8] uppercase tracking-wider">Budget level</div>
        <div className="grid grid-cols-2 gap-3">
          {BUDGET_OPTIONS.map((b) => (
            <button
              key={b.id}
              onClick={() => update({ budget: b.id })}
              className={`flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
                config.budget === b.id
                  ? 'border-orange-500/50 bg-orange-500/10'
                  : 'border-white/[0.07] bg-[#18181f] hover:border-white/[0.15]'
              }`}
            >
              <span className="text-xl">{b.emoji}</span>
              <div>
                <div className={`text-sm font-semibold ${config.budget === b.id ? 'text-orange-400' : 'text-white'}`}>
                  {b.label}
                </div>
                <div className="text-xs text-[#8b8ba8]">{b.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <ToggleRow
          icon={Utensils}
          label="Include food stops"
          desc="AI adds cafés, restaurants and local markets"
          value={config.includeFoodStops ?? true}
          onChange={(v) => update({ includeFoodStops: v })}
        />
        <ToggleRow
          icon={Home}
          label="Plan return route"
          desc="Add directions back to your starting point"
          value={config.returnHome ?? false}
          onChange={(v) => update({ returnHome: v })}
        />
      </div>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  desc,
  value,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  desc: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center gap-4 p-4 rounded-2xl border border-white/[0.07] bg-[#18181f] hover:border-white/[0.12] transition-all text-left"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${value ? 'bg-orange-500/15' : 'bg-white/[0.04]'}`}>
        <Icon className={`w-4.5 h-4.5 ${value ? 'text-orange-400' : 'text-[#8b8ba8]'}`} size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-xs text-[#8b8ba8]">{desc}</div>
      </div>
      <div
        className={`w-11 h-6 rounded-full transition-all flex-shrink-0 relative ${value ? 'bg-orange-500' : 'bg-white/[0.1]'}`}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${value ? 'left-[22px]' : 'left-0.5'}`}
        />
      </div>
    </button>
  );
}

function ReviewStep({ config }: { config: Partial<TripConfig> }) {
  const items = [
    { label: 'City', value: config.location ?? '—' },
    { label: 'Duration', value: formatHours(config.duration ?? 3) },
    {
      label: 'Mode',
      value: TRAVEL_MODES.find((m) => m.id === config.travelMode)?.label ?? '—',
    },
    {
      label: 'Budget',
      value: BUDGET_OPTIONS.find((b) => b.id === config.budget)?.label ?? '—',
    },
    { label: 'Food stops', value: config.includeFoodStops ? 'Yes' : 'No' },
    { label: 'Return route', value: config.returnHome ? 'Yes' : 'No' },
  ];

  return (
    <div>
      <StepHeader icon={ArrowRight} title="Ready to go?" subtitle="Your AI adventure is one tap away." />

      <div className="surface rounded-2xl p-5 mb-5">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-between text-sm">
              <span className="text-[#8b8ba8]">{item.label}</span>
              <span className="font-medium text-white">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {(config.interests?.length ?? 0) > 0 && (
        <div>
          <div className="text-xs text-[#8b8ba8] mb-3 uppercase tracking-wider">Your interests</div>
          <div className="flex flex-wrap gap-2">
            {(config.interests ?? []).map((id) => {
              const interest = INTERESTS.find((i) => i.id === id);
              return interest ? (
                <Badge key={id} variant="brand">
                  {interest.emoji} {interest.label}
                </Badge>
              ) : null;
            })}
          </div>
        </div>
      )}

      <div className="mt-6 p-4 rounded-2xl bg-orange-500/5 border border-orange-500/10">
        <p className="text-xs text-[#8b8ba8] leading-relaxed">
          <span className="text-orange-400 font-medium">AI is ready</span> — it will optimize for minimum
          travel time, create emotionally satisfying pacing, and balance famous landmarks with hidden gems.
        </p>
      </div>
    </div>
  );
}
