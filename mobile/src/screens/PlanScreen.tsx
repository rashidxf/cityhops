import { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView,
  Animated, Dimensions, Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Logo } from '@/components/Logo';
import { colors } from '@/constants/colors';
import type { RootStackParamList, TripConfig, TravelMode, Budget } from '@/lib/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Plan'>;

const STEPS = ['location', 'time', 'interests', 'preferences', 'review'] as const;
type Step = (typeof STEPS)[number];

const INTERESTS = [
  { id: 'history', label: 'History', emoji: '🏛️' },
  { id: 'food', label: 'Food', emoji: '🍜' },
  { id: 'architecture', label: 'Architecture', emoji: '🏗️' },
  { id: 'nightlife', label: 'Nightlife', emoji: '🍸' },
  { id: 'photography', label: 'Photography', emoji: '📸' },
  { id: 'hidden_gems', label: 'Hidden Gems', emoji: '💎' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'museums', label: 'Museums', emoji: '🖼️' },
  { id: 'cafes', label: 'Cafés', emoji: '☕' },
  { id: 'art', label: 'Street Art', emoji: '🎨' },
  { id: 'local', label: 'Local Life', emoji: '🏘️' },
];
const TRAVEL_MODES: { id: TravelMode; label: string; emoji: string; desc: string }[] = [
  { id: 'walking', label: 'Walking', emoji: '🚶', desc: 'Slow & immersive' },
  { id: 'bike', label: 'Bike', emoji: '🚲', desc: 'Breezy & fast' },
  { id: 'transit', label: 'Transit', emoji: '🚇', desc: 'Cover more ground' },
  { id: 'car', label: 'Car', emoji: '🚗', desc: 'Maximum range' },
];
const DURATION_OPTIONS = [1, 2, 3, 4, 6, 8];
const BUDGETS: { id: Budget; label: string; emoji: string }[] = [
  { id: 'free', label: 'Free', emoji: '🆓' },
  { id: 'budget', label: 'Budget', emoji: '💰' },
  { id: 'moderate', label: 'Moderate', emoji: '✨' },
  { id: 'splurge', label: 'Splurge', emoji: '🎩' },
];
const CITIES = ['Berlin, Germany', 'Paris, France', 'Tokyo, Japan', 'New York, USA', 'Barcelona, Spain'];
const { width } = Dimensions.get('window');

export function PlanScreen({ navigation }: Props) {
  const [step, setStep] = useState<Step>('location');
  const [config, setConfig] = useState<Partial<TripConfig>>({
    duration: 3,
    travelMode: 'walking',
    interests: [],
    budget: 'moderate',
    includeFoodStops: true,
    returnHome: false,
    coordinates: [52.52, 13.405],
  });

  const slideAnim = useRef(new Animated.Value(0)).current;

  const stepIndex = STEPS.indexOf(step);

  const animateNext = () => {
    slideAnim.setValue(width);
    Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 12, useNativeDriver: true }).start();
  };
  const animatePrev = () => {
    slideAnim.setValue(-width * 0.5);
    Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 12, useNativeDriver: true }).start();
  };

  const update = (patch: Partial<TripConfig>) => setConfig((c) => ({ ...c, ...patch }));

  const toggleInterest = (id: string) => {
    Haptics.selectionAsync();
    const cur = config.interests ?? [];
    update({ interests: cur.includes(id) ? cur.filter((i) => i !== id) : [...cur, id] });
  };

  const canContinue = () => {
    if (step === 'location') return (config.location?.trim().length ?? 0) > 0;
    if (step === 'interests') return (config.interests?.length ?? 0) > 0;
    return true;
  };

  const next = () => {
    if (!canContinue()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (stepIndex < STEPS.length - 1) {
      animateNext();
      setStep(STEPS[stepIndex + 1]);
    } else {
      navigation.navigate('Generating', { config: config as TripConfig });
    }
  };

  const back = () => {
    if (stepIndex === 0) { navigation.goBack(); return; }
    animatePrev();
    setStep(STEPS[stepIndex - 1]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={back} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Logo size="sm" />
        <Text style={styles.stepCount}>{stepIndex + 1} / {STEPS.length}</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressRow}>
        {STEPS.map((s, i) => (
          <View key={s} style={styles.progressSegWrap}>
            {i <= stepIndex
              ? <LinearGradient colors={['#ff6b35', '#f7b733']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.progressSeg} />
              : <View style={[styles.progressSeg, styles.progressSegInactive]} />
            }
          </View>
        ))}
      </View>

      {/* Content */}
      <Animated.View style={[styles.content, { transform: [{ translateX: slideAnim }] }]}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {step === 'location' && <LocationStep config={config} update={update} cities={CITIES} />}
          {step === 'time' && <TimeStep config={config} update={update} />}
          {step === 'interests' && <InterestsStep config={config} toggleInterest={toggleInterest} />}
          {step === 'preferences' && <PreferencesStep config={config} update={update} />}
          {step === 'review' && <ReviewStep config={config} />}
        </ScrollView>
      </Animated.View>

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={next}
          disabled={!canContinue()}
          activeOpacity={0.85}
          style={{ opacity: canContinue() ? 1 : 0.4 }}
        >
          <LinearGradient
            colors={['#ff6b35', '#f7b733']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.footerBtn}
          >
            <Text style={styles.footerBtnText}>
              {step === 'review' ? 'Generate My Route  🚀' : 'Continue  →'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─── Step components ──────────────────────────────────────────

function StepHeader({ emoji, title, sub }: { emoji: string; title: string; sub: string }) {
  return (
    <View style={sh.header}>
      <LinearGradient colors={['#ff6b35', '#f7b733']} style={sh.icon}>
        <Text style={{ fontSize: 22 }}>{emoji}</Text>
      </LinearGradient>
      <Text style={sh.title}>{title}</Text>
      <Text style={sh.sub}>{sub}</Text>
    </View>
  );
}

function LocationStep({ config, update, cities }: any) {
  return (
    <View>
      <StepHeader emoji="📍" title="Where are you?" sub="Enter your current city or a city you're visiting." />
      <TextInput
        value={config.location ?? ''}
        onChangeText={(t) => update({ location: t })}
        placeholder="e.g. Berlin, Germany"
        placeholderTextColor={colors.textFaint}
        style={styles.input}
        autoFocus
      />
      <View style={styles.suggestions}>
        {cities.map((c: string) => (
          <TouchableOpacity
            key={c}
            onPress={() => update({ location: c })}
            style={[styles.chip, config.location === c && styles.chipActive]}
          >
            <Text style={[styles.chipText, config.location === c && styles.chipTextActive]}>
              {c.split(',')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function TimeStep({ config, update }: any) {
  return (
    <View>
      <StepHeader emoji="⏱️" title="How much time?" sub="We'll fit everything perfectly — no rushing." />
      <View style={styles.grid3}>
        {DURATION_OPTIONS.map((h) => (
          <TouchableOpacity
            key={h}
            onPress={() => { Haptics.selectionAsync(); update({ duration: h }); }}
            style={[styles.timeCard, config.duration === h && styles.timeCardActive]}
          >
            <Text style={[styles.timeNum, config.duration === h && { color: '#ff6b35' }]}>{h}</Text>
            <Text style={styles.timeLabel}>{h === 1 ? 'hour' : 'hrs'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionLabel}>Travel mode</Text>
      <View style={styles.grid2}>
        {TRAVEL_MODES.map((m) => (
          <TouchableOpacity
            key={m.id}
            onPress={() => { Haptics.selectionAsync(); update({ travelMode: m.id }); }}
            style={[styles.modeCard, config.travelMode === m.id && styles.modeCardActive]}
          >
            <Text style={styles.modeEmoji}>{m.emoji}</Text>
            <Text style={[styles.modeLabel, config.travelMode === m.id && { color: '#ff6b35' }]}>{m.label}</Text>
            <Text style={styles.modeDesc}>{m.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function InterestsStep({ config, toggleInterest }: any) {
  const selected: string[] = config.interests ?? [];
  return (
    <View>
      <StepHeader emoji="🧭" title="What excites you?" sub="Pick at least one — AI will blend your vibe." />
      <View style={styles.interestGrid}>
        {INTERESTS.map((i) => {
          const active = selected.includes(i.id);
          return (
            <TouchableOpacity
              key={i.id}
              onPress={() => toggleInterest(i.id)}
              style={[styles.interestChip, active && styles.interestChipActive]}
            >
              <Text style={styles.interestEmoji}>{i.emoji}</Text>
              <Text style={[styles.interestLabel, active && { color: '#ff6b35' }]}>{i.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {selected.length > 0 && (
        <Text style={styles.selectedHint}>{selected.length} selected</Text>
      )}
    </View>
  );
}

function PreferencesStep({ config, update }: any) {
  return (
    <View>
      <StepHeader emoji="💎" title="Final details" sub="Last touches to make this route truly yours." />
      <Text style={styles.sectionLabel}>Budget</Text>
      <View style={styles.grid2}>
        {BUDGETS.map((b) => (
          <TouchableOpacity
            key={b.id}
            onPress={() => { Haptics.selectionAsync(); update({ budget: b.id }); }}
            style={[styles.budgetCard, config.budget === b.id && styles.budgetCardActive]}
          >
            <Text style={styles.budgetEmoji}>{b.emoji}</Text>
            <Text style={[styles.budgetLabel, config.budget === b.id && { color: '#ff6b35' }]}>{b.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.toggleRow}>
        <View>
          <Text style={styles.toggleLabel}>Include food stops</Text>
          <Text style={styles.toggleSub}>Cafés, restaurants & markets</Text>
        </View>
        <Switch
          value={config.includeFoodStops ?? true}
          onValueChange={(v) => update({ includeFoodStops: v })}
          trackColor={{ false: colors.border, true: colors.brand }}
          thumbColor="#fff"
        />
      </View>
      <View style={styles.toggleRow}>
        <View>
          <Text style={styles.toggleLabel}>Plan return route</Text>
          <Text style={styles.toggleSub}>Add directions back home</Text>
        </View>
        <Switch
          value={config.returnHome ?? false}
          onValueChange={(v) => update({ returnHome: v })}
          trackColor={{ false: colors.border, true: colors.brand }}
          thumbColor="#fff"
        />
      </View>
    </View>
  );
}

function ReviewStep({ config }: any) {
  const modeLabel = TRAVEL_MODES.find((m) => m.id === config.travelMode)?.label;
  const budgetLabel = BUDGETS.find((b) => b.id === config.budget)?.label;
  const interests = INTERESTS.filter((i) => (config.interests ?? []).includes(i.id));
  return (
    <View>
      <StepHeader emoji="🚀" title="Ready to go?" sub="Your AI adventure is one tap away." />
      <View style={styles.reviewCard}>
        {[
          ['City', config.location],
          ['Duration', `${config.duration} ${config.duration === 1 ? 'hour' : 'hours'}`],
          ['Mode', modeLabel],
          ['Budget', budgetLabel],
          ['Food stops', config.includeFoodStops ? 'Yes' : 'No'],
        ].map(([label, value]) => (
          <View key={label} style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>{label}</Text>
            <Text style={styles.reviewValue}>{value}</Text>
          </View>
        ))}
      </View>
      <View style={styles.interestGrid}>
        {interests.map((i) => (
          <View key={i.id} style={styles.interestChipActive}>
            <Text style={styles.interestEmoji}>{i.emoji}</Text>
            <Text style={[styles.interestLabel, { color: '#ff6b35' }]}>{i.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const sh = StyleSheet.create({
  header: { marginBottom: 24 },
  icon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginBottom: 6, letterSpacing: -0.5 },
  sub: { fontSize: 14, color: colors.textMuted, lineHeight: 20 },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 12,
  },
  backBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  backIcon: { color: colors.text, fontSize: 18 },
  stepCount: { fontSize: 12, color: colors.textFaint },
  progressRow: { flexDirection: 'row', gap: 4, paddingHorizontal: 20, marginBottom: 20 },
  progressSegWrap: { flex: 1 },
  progressSeg: { height: 3, borderRadius: 2 },
  progressSegInactive: { backgroundColor: colors.border },
  content: { flex: 1, paddingHorizontal: 20 },
  footer: { padding: 20 },
  footerBtn: {
    height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center',
  },
  footerBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  input: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 16, color: colors.text, marginBottom: 14,
  },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
  },
  chipActive: { borderColor: 'rgba(255,107,53,0.4)', backgroundColor: 'rgba(255,107,53,0.1)' },
  chipText: { fontSize: 13, color: colors.textMuted },
  chipTextActive: { color: '#ff6b35' },
  sectionLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10, marginTop: 20 },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeCard: {
    flex: 1, minWidth: (width - 60) / 3 - 4, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, borderRadius: 16,
    alignItems: 'center', paddingVertical: 16,
  },
  timeCardActive: { borderColor: 'rgba(255,107,53,0.4)', backgroundColor: 'rgba(255,107,53,0.08)' },
  timeNum: { fontSize: 26, fontWeight: '800', color: colors.text },
  timeLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  modeCard: {
    width: (width - 50) / 2,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, padding: 14,
  },
  modeCardActive: { borderColor: 'rgba(255,107,53,0.4)', backgroundColor: 'rgba(255,107,53,0.08)' },
  modeEmoji: { fontSize: 24, marginBottom: 6 },
  modeLabel: { fontSize: 14, fontWeight: '700', color: colors.text },
  modeDesc: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  interestGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  interestChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 12,
  },
  interestChipActive: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: 'rgba(255,107,53,0.1)', borderWidth: 1, borderColor: 'rgba(255,107,53,0.3)',
    borderRadius: 12,
  },
  interestEmoji: { fontSize: 15 },
  interestLabel: { fontSize: 13, fontWeight: '600', color: colors.textMuted },
  selectedHint: { fontSize: 12, color: colors.textMuted, marginTop: 12 },
  budgetCard: {
    width: (width - 50) / 2, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, borderRadius: 16,
    padding: 16, alignItems: 'center', gap: 6,
  },
  budgetCardActive: { borderColor: 'rgba(255,107,53,0.4)', backgroundColor: 'rgba(255,107,53,0.08)' },
  budgetEmoji: { fontSize: 24 },
  budgetLabel: { fontSize: 14, fontWeight: '700', color: colors.text },
  toggleRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, padding: 16, marginTop: 10,
  },
  toggleLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  toggleSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  reviewCard: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 18, padding: 16, marginBottom: 16,
  },
  reviewRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  reviewLabel: { fontSize: 13, color: colors.textMuted },
  reviewValue: { fontSize: 13, fontWeight: '600', color: colors.text },
});
