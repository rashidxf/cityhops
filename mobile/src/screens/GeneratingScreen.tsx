import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Defs, LinearGradient as SvgGrad, Stop } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Logo } from '@/components/Logo';
import { colors } from '@/constants/colors';
import { generateRoute } from '@/lib/api';
import { LOADING_PHRASES } from '@/lib/mock-data';
import type { RootStackParamList } from '@/lib/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Generating'>;

const STEPS_LABELS = [
  'Analyzing your interests',
  'Checking local conditions',
  'Selecting the best spots',
  'Optimizing the route',
  'Adding finishing touches',
];

export function GeneratingScreen({ navigation, route }: Props) {
  const { config } = route.params;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);

  const spinAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const phraseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Spinner
    Animated.loop(
      Animated.timing(spinAnim, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: true })
    ).start();

    // Pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    ).start();

    // Phrase rotation
    const phraseId = setInterval(() => {
      Animated.sequence([
        Animated.timing(phraseAnim, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(phraseAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
      setPhraseIndex((i) => (i + 1) % LOADING_PHRASES.length);
    }, 1800);

    // Progress steps
    STEPS_LABELS.forEach((_, i) => {
      setTimeout(() => {
        setDoneSteps((d) => [...d, i]);
        const pct = ((i + 1) / STEPS_LABELS.length) * 90;
        Animated.timing(progressAnim, { toValue: pct, duration: 400, useNativeDriver: false }).start();
        setProgress(Math.round(pct));
      }, i * 900 + 400);
    });

    // Actually call API
    generateRoute(config).then((generatedRoute) => {
      Animated.timing(progressAnim, { toValue: 100, duration: 400, useNativeDriver: false }).start();
      setProgress(100);
      setTimeout(() => {
        navigation.replace('Route', { route: generatedRoute });
      }, 600);
    });

    return () => clearInterval(phraseId);
  }, []);

  const spin = spinAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Glow */}
      <Animated.View style={[styles.glow, { transform: [{ scale: pulseAnim }] }]} />

      <View style={styles.logoWrap}>
        <Logo size="sm" />
      </View>

      <View style={styles.center}>
        {/* Spinning ring + logo */}
        <View style={styles.orbWrap}>
          <Animated.View style={[styles.ring, { transform: [{ rotate: spin }] }]}>
            <LinearGradient
              colors={['transparent', '#ff6b35', 'transparent']}
              start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
              style={styles.ringGrad}
            />
          </Animated.View>

          <Animated.View style={[styles.orbInner, { transform: [{ scale: pulseAnim }] }]}>
            <Svg width="40" height="40" viewBox="0 0 48 48">
              <Defs>
                <SvgGrad id="g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <Stop offset="0%" stopColor="#ff6b35" />
                  <Stop offset="100%" stopColor="#f7b733" />
                </SvgGrad>
              </Defs>
              <Path
                d="M10 16 C10 16 18 12 24 20 C30 28 22 34 30 38 C38 42 42 36 42 36"
                stroke="url(#g)" strokeWidth="4" strokeLinecap="round" fill="none"
              />
              <Circle cx="10" cy="16" r="4" fill="#ff6b35" />
              <Circle cx="42" cy="36" r="4" fill="#f7b733" />
            </Svg>
          </Animated.View>
        </View>

        {/* Phrase */}
        <Animated.Text style={[styles.phrase, { opacity: phraseAnim }]}>
          {LOADING_PHRASES[phraseIndex]}
        </Animated.Text>
        <Text style={styles.subPhrase}>Building your perfect adventure…</Text>

        {/* Progress bar */}
        <View style={styles.progressWrap}>
          <Animated.View
            style={[
              styles.progressBar,
              { width: progressAnim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }) },
            ]}
          >
            <LinearGradient colors={['#ff6b35', '#f7b733']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ flex: 1 }} />
          </Animated.View>
        </View>
        <Text style={styles.pct}>{progress}%</Text>
      </View>

      {/* Checklist */}
      <View style={styles.checklist}>
        {STEPS_LABELS.map((label, i) => {
          const done = doneSteps.includes(i);
          return (
            <View key={label} style={styles.checkRow}>
              <View style={[styles.checkCircle, done && styles.checkCircleDone]}>
                {done && <Text style={styles.checkTick}>✓</Text>}
              </View>
              <Text style={[styles.checkLabel, done && { color: colors.text }]}>{label}</Text>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  glow: {
    position: 'absolute', width: 400, height: 400, borderRadius: 200,
    backgroundColor: 'rgba(255,107,53,0.06)', alignSelf: 'center', top: '15%',
  },
  logoWrap: { paddingHorizontal: 20, paddingTop: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  orbWrap: { width: 100, height: 100, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  ring: {
    position: 'absolute', width: 100, height: 100, borderRadius: 50,
    borderWidth: 2, borderColor: 'transparent', overflow: 'hidden',
  },
  ringGrad: { flex: 1 },
  orbInner: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: colors.bg, borderWidth: 1, borderColor: 'rgba(255,107,53,0.3)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#ff6b35', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 0 },
  },
  phrase: { fontSize: 20, fontWeight: '700', color: colors.text, textAlign: 'center' },
  subPhrase: { fontSize: 14, color: colors.textMuted },
  progressWrap: {
    width: 240, height: 6, backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 3, overflow: 'hidden',
  },
  progressBar: { height: '100%', borderRadius: 3, overflow: 'hidden' },
  pct: { fontSize: 12, color: colors.textFaint },
  checklist: { paddingHorizontal: 32, paddingBottom: 48, gap: 8 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  checkCircle: {
    width: 18, height: 18, borderRadius: 9,
    borderWidth: 1.5, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  checkCircleDone: { backgroundColor: colors.brand, borderColor: colors.brand },
  checkTick: { fontSize: 10, color: '#fff', fontWeight: '700' },
  checkLabel: { fontSize: 13, color: colors.textFaint },
});
