import { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Logo } from '@/components/Logo';
import { colors } from '@/constants/colors';
import type { RootStackParamList } from '@/lib/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Landing'>;

const CITIES = ['Berlin', 'Paris', 'Tokyo', 'New York', 'Barcelona', 'Rome'];
const SAMPLE_STOPS = [
  { name: 'Brandenburg Gate', type: '🏛️ Landmark', time: '20 min' },
  { name: 'Bonanza Coffee', type: '☕ Café', time: '25 min' },
  { name: 'Museum Island', type: '📸 Viewpoint', time: '25 min' },
];
const { width } = Dimensions.get('window');

export function LandingScreen({ navigation }: Props) {
  const [cityIdx, setCityIdx] = useState(0);
  const cityAnim = useRef(new Animated.Value(0)).current;
  const heroAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(cardAnim, { toValue: 0, tension: 60, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      Animated.sequence([
        Animated.timing(cityAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(cityAnim, { toValue: 1, duration: 350, useNativeDriver: true }),
      ]).start();
      setCityIdx((i) => (i + 1) % CITIES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const handlePlan = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Plan');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Glow */}
        <View style={styles.glowContainer} pointerEvents="none">
          <View style={styles.glow} />
        </View>

        {/* Nav */}
        <View style={styles.nav}>
          <Logo size="md" />
        </View>

        {/* Hero */}
        <Animated.View style={[styles.hero, { opacity: heroAnim }]}>
          {/* Eyebrow pill */}
          <View style={styles.pill}>
            <Text style={styles.pillText}>✨  AI-powered city adventures</Text>
          </View>

          <Text style={styles.h1}>
            Explore{' '}
            <Animated.Text style={[styles.brand, { opacity: cityAnim }]}>
              {CITIES[cityIdx]}
            </Animated.Text>
            {'\n'}on your terms.
          </Text>

          <Text style={styles.sub}>
            Tell us your time budget and interests.{'\n'}
            AI creates the perfect city adventure.
          </Text>

          {/* CTA */}
          <TouchableOpacity onPress={handlePlan} activeOpacity={0.85} style={styles.ctaWrap}>
            <LinearGradient
              colors={['#ff6b35', '#f7b733']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Text style={styles.ctaText}>Plan My Route  →</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.ctaHint}>Free · No account needed · 30 seconds</Text>
        </Animated.View>

        {/* Sample route card */}
        <Animated.View style={[styles.card, { transform: [{ translateY: cardAnim }] }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <LinearGradient colors={['#ff6b35', '#f7b733']} style={styles.cardIcon}>
                <Text style={{ fontSize: 14 }}>📍</Text>
              </LinearGradient>
              <View>
                <Text style={styles.cardTitle}>Berlin · 4 hours</Text>
                <Text style={styles.cardSub}>History + Cafés · Walking</Text>
              </View>
            </View>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>AI Generated</Text>
            </View>
          </View>

          {SAMPLE_STOPS.map((stop, i) => (
            <View key={stop.name} style={styles.stopRow}>
              <LinearGradient colors={['#ff6b35', '#f7b733']} style={styles.stopNum}>
                <Text style={styles.stopNumText}>{i + 1}</Text>
              </LinearGradient>
              <View style={styles.stopInfo}>
                <Text style={styles.stopName}>{stop.name}</Text>
                <Text style={styles.stopType}>{stop.type}</Text>
              </View>
              <View style={styles.timePill}>
                <Text style={styles.timePillText}>{stop.time}</Text>
              </View>
            </View>
          ))}

          <Text style={styles.moreStops}>+ 3 more stops · 2.1 km total</Text>
        </Animated.View>

        {/* Feature row */}
        <View style={styles.featureRow}>
          {[
            { icon: '⏱️', label: 'Time-aware' },
            { icon: '✨', label: 'AI-curated' },
            { icon: '⚡', label: 'Zero waste' },
          ].map((f) => (
            <View key={f.label} style={styles.feature}>
              <Text style={styles.featureIcon}>{f.icon}</Text>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  glowContainer: { position: 'absolute', top: -80, alignSelf: 'center' },
  glow: {
    width: 320, height: 320, borderRadius: 160,
    backgroundColor: 'rgba(255,107,53,0.07)',
  },
  nav: { paddingVertical: 16, flexDirection: 'row', alignItems: 'center' },
  hero: { alignItems: 'center', paddingTop: 24, paddingBottom: 32 },
  pill: {
    backgroundColor: 'rgba(255,107,53,0.1)',
    borderWidth: 1, borderColor: 'rgba(255,107,53,0.2)',
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginBottom: 20,
  },
  pillText: { color: '#ff6b35', fontSize: 12, fontWeight: '600' },
  h1: {
    fontSize: 38, fontWeight: '800', color: colors.text,
    textAlign: 'center', lineHeight: 44, letterSpacing: -1, marginBottom: 14,
  },
  brand: { color: '#ff6b35' },
  sub: {
    fontSize: 16, color: colors.textMuted, textAlign: 'center',
    lineHeight: 24, marginBottom: 32,
  },
  ctaWrap: { width: '100%', borderRadius: 18, overflow: 'hidden', marginBottom: 12 },
  cta: { height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  ctaHint: { fontSize: 12, color: colors.textFaint },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 20, padding: 16, marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 16,
  },
  cardHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardIcon: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  cardTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  cardSub: { fontSize: 12, color: colors.textMuted, marginTop: 1 },
  aiBadge: {
    backgroundColor: colors.successMuted,
    borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)',
    borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4,
  },
  aiBadgeText: { fontSize: 11, color: colors.success, fontWeight: '600' },
  stopRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10,
  },
  stopNum: {
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  stopNumText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  stopInfo: { flex: 1 },
  stopName: { fontSize: 13, fontWeight: '600', color: colors.text },
  stopType: { fontSize: 11, color: colors.textMuted },
  timePill: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  timePillText: { fontSize: 11, color: colors.textMuted },
  moreStops: {
    fontSize: 11, color: colors.textFaint,
    borderTopWidth: 1, borderTopColor: colors.border,
    paddingTop: 10, marginTop: 2,
  },
  featureRow: { flexDirection: 'row', gap: 12 },
  feature: {
    flex: 1, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, padding: 14, alignItems: 'center', gap: 6,
  },
  featureIcon: { fontSize: 22 },
  featureLabel: { fontSize: 12, fontWeight: '600', color: colors.text },
});
