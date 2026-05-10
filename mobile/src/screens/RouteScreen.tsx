import { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Share, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Logo } from '@/components/Logo';
import { colors, stopColors } from '@/constants/colors';
import type { RootStackParamList, Stop } from '@/lib/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Route'>;
const { width, height } = Dimensions.get('window');

function formatDur(min: number) {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60), m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

const TYPE_LABELS: Record<string, string> = {
  landmark: 'Landmark', food: 'Food & Drink', hidden_gem: 'Hidden Gem',
  museum: 'Museum', park: 'Park', cafe: 'Café', viewpoint: 'Viewpoint',
  market: 'Market', bar: 'Bar',
};

export function RouteScreen({ navigation, route }: Props) {
  const { route: generatedRoute } = route.params;
  const [activeStop, setActiveStop] = useState<string | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);
  const mapRef = useRef<MapView>(null);
  const scrollRef = useRef<ScrollView>(null);

  const totalTime = generatedRoute.stops.reduce((s, st) => s + st.duration + st.travelFromPrevious, 0);
  const progress = Math.min(totalTime / (generatedRoute.config.duration * 60), 1);

  const modeEmoji: Record<string, string> = { walking: '🚶', bike: '🚲', transit: '🚇', car: '🚗' };

  const coordinates = generatedRoute.stops.map((s) => ({
    latitude: s.coordinates[0],
    longitude: s.coordinates[1],
  }));

  const region = {
    latitude: generatedRoute.stops[0]?.coordinates[0] ?? 52.52,
    longitude: generatedRoute.stops[0]?.coordinates[1] ?? 13.405,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
  };

  const focusStop = (stop: Stop, i: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const id = activeStop === stop.id ? null : stop.id;
    setActiveStop(id);
    if (id) {
      mapRef.current?.animateToRegion({
        latitude: stop.coordinates[0],
        longitude: stop.coordinates[1],
        latitudeDelta: 0.008,
        longitudeDelta: 0.008,
      }, 500);
    }
  };

  const handleShare = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await Share.share({
      message: `🗺️ My FlowRoute in ${generatedRoute.city}:\n${generatedRoute.stops.map((s, i) => `${i + 1}. ${s.name}`).join('\n')}\n\nTotal: ${formatDur(totalTime)} · ${generatedRoute.totalDistance}`,
    });
  };

  return (
    <View style={styles.root}>
      {/* Map */}
      <View style={[styles.mapWrap, mapExpanded && { height: height * 0.55 }]}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          provider={PROVIDER_DEFAULT}
          initialRegion={region}
          userInterfaceStyle="dark"
          showsUserLocation
          showsCompass={false}
          showsScale={false}
        >
          <Polyline
            coordinates={coordinates}
            strokeColor="#ff6b35"
            strokeWidth={3}
            lineDashPattern={[8, 6]}
          />
          {generatedRoute.stops.map((stop, i) => {
            const [c1, c2] = stopColors[stop.type] ?? ['#ff6b35', '#f7b733'];
            const isActive = activeStop === stop.id;
            return (
              <Marker
                key={stop.id}
                coordinate={{ latitude: stop.coordinates[0], longitude: stop.coordinates[1] }}
                onPress={() => focusStop(stop, i)}
              >
                <View style={[styles.markerWrap, isActive && styles.markerWrapActive]}>
                  <LinearGradient colors={[c1, c2]} style={styles.marker}>
                    <Text style={styles.markerText}>{i + 1}</Text>
                  </LinearGradient>
                </View>
              </Marker>
            );
          })}
        </MapView>

        {/* Map top overlay */}
        <SafeAreaView edges={['top']} style={styles.mapOverlayTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.mapBtn}>
            <Text style={styles.mapBtnText}>←</Text>
          </TouchableOpacity>
          <Logo size="sm" />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity onPress={() => setMapExpanded((e) => !e)} style={styles.mapBtn}>
              <Text style={styles.mapBtnText}>{mapExpanded ? '⌃' : '⌄'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={styles.mapBtn}>
              <Text style={styles.mapBtnText}>↑</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Bottom fade */}
        <LinearGradient colors={['transparent', colors.bg]} style={styles.mapFade} pointerEvents="none" />
      </View>

      {/* Route info + stops */}
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary header */}
        <View style={styles.summaryHeader}>
          <View>
            <Text style={styles.cityName}>{generatedRoute.city}</Text>
            <Text style={styles.summaryText} numberOfLines={2}>{generatedRoute.summary}</Text>
          </View>
          <View style={styles.moodBadge}>
            <Text style={styles.moodText}>{generatedRoute.mood}</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatPill icon="⏱️" label={formatDur(totalTime)} />
          <StatPill icon="📍" label={`${generatedRoute.stops.length} stops`} />
          <StatPill icon={modeEmoji[generatedRoute.config.travelMode] ?? '🚶'} label={generatedRoute.totalDistance} />
        </View>

        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabelText}>Time used</Text>
            <Text style={styles.progressLabelText}>{formatDur(totalTime)} / {formatDur(generatedRoute.config.duration * 60)}</Text>
          </View>
          <View style={styles.progressTrack}>
            <LinearGradient
              colors={['#ff6b35', '#f7b733']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>

        {/* Stops */}
        {generatedRoute.stops.map((stop, i) => (
          <StopCard
            key={stop.id}
            stop={stop}
            index={i}
            isLast={i === generatedRoute.stops.length - 1}
            isActive={activeStop === stop.id}
            onPress={() => focusStop(stop, i)}
          />
        ))}

        {/* End marker */}
        <View style={styles.endMarker}>
          <View style={styles.endCircle}><Text style={{ fontSize: 20 }}>🏁</Text></View>
          <Text style={styles.endText}>Route complete</Text>
          <Text style={styles.endSub}>
            {generatedRoute.config.returnHome ? 'Return route included' : 'You made it!'}
          </Text>
        </View>

        {/* Bottom buttons */}
        <View style={styles.bottomRow}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Plan')}
            style={styles.secondaryBtn}
          >
            <Text style={styles.secondaryBtnText}>↺  Regenerate</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare} activeOpacity={0.85} style={{ flex: 1 }}>
            <LinearGradient colors={['#ff6b35', '#f7b733']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>↑  Share Route</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

function StatPill({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function StopCard({ stop, index, isLast, isActive, onPress }: {
  stop: Stop; index: number; isLast: boolean; isActive: boolean; onPress: () => void;
}) {
  const [c1, c2] = stopColors[stop.type] ?? ['#ff6b35', '#f7b733'];

  return (
    <View style={sc.wrap}>
      {/* Connector */}
      {!isLast && <View style={sc.connector} />}

      {/* Travel info */}
      {stop.travelFromPrevious > 0 && (
        <View style={sc.travelRow}>
          <Text style={sc.travelText}>↓  {formatDur(stop.travelFromPrevious)} · {stop.travelInstructions}</Text>
        </View>
      )}

      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[sc.card, isActive && sc.cardActive]}
      >
        <View style={sc.row}>
          {/* Number badge */}
          <LinearGradient colors={[c1, c2]} style={sc.num}>
            <Text style={sc.numText}>{index + 1}</Text>
          </LinearGradient>

          <View style={sc.body}>
            <View style={sc.topRow}>
              <Text style={sc.name} numberOfLines={1}>{stop.name}</Text>
            </View>
            <View style={sc.tagRow}>
              <View style={sc.typePill}>
                <Text style={sc.typeText}>{TYPE_LABELS[stop.type] ?? stop.type}</Text>
              </View>
              <Text style={sc.rating}>⭐ {stop.rating}</Text>
              {stop.isHidden && (
                <View style={sc.hiddenPill}>
                  <Text style={sc.hiddenText}>💎 Hidden</Text>
                </View>
              )}
            </View>
            <Text style={sc.desc} numberOfLines={2}>{stop.description}</Text>

            {/* AI reason */}
            <View style={sc.aiBox}>
              <Text style={sc.aiText}>✨ {stop.aiReason}</Text>
            </View>

            {/* Duration */}
            <Text style={sc.duration}>⏱ {formatDur(stop.duration)} here · {stop.address}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  mapWrap: { height: height * 0.4, position: 'relative' },
  mapOverlayTop: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 14, paddingBottom: 8,
  },
  mapBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(13,13,20,0.8)', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  mapBtnText: { color: colors.text, fontSize: 16 },
  mapFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 48 },
  markerWrap: { borderRadius: 20 },
  markerWrapActive: {
    shadowColor: '#ff6b35', shadowOpacity: 0.7, shadowRadius: 8, shadowOffset: { width: 0, height: 0 },
  },
  marker: {
    width: 30, height: 30, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.8)',
  },
  markerText: { fontSize: 12, fontWeight: '800', color: '#fff' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12 },
  summaryHeader: {
    flexDirection: 'row', alignItems: 'flex-start',
    justifyContent: 'space-between', marginBottom: 12, gap: 8,
  },
  cityName: { fontSize: 22, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  summaryText: { fontSize: 12, color: colors.textMuted, marginTop: 2, flex: 1, lineHeight: 17 },
  moodBadge: {
    backgroundColor: 'rgba(255,107,53,0.1)', borderWidth: 1, borderColor: 'rgba(255,107,53,0.25)',
    borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5,
  },
  moodText: { fontSize: 11, color: colors.brand, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  statPill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6,
  },
  statIcon: { fontSize: 12 },
  statLabel: { fontSize: 12, fontWeight: '600', color: colors.text },
  progressSection: { marginBottom: 16 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  progressLabelText: { fontSize: 11, color: colors.textFaint },
  progressTrack: { height: 5, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  endMarker: { alignItems: 'center', paddingVertical: 24 },
  endCircle: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: colors.successMuted, borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  endText: { fontSize: 14, fontWeight: '600', color: colors.text },
  endSub: { fontSize: 12, color: colors.textMuted, marginTop: 3 },
  bottomRow: { flexDirection: 'row', gap: 10 },
  secondaryBtn: {
    flex: 1, height: 52, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  secondaryBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  primaryBtn: {
    height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});

const sc = StyleSheet.create({
  wrap: { position: 'relative', marginBottom: 12 },
  connector: {
    position: 'absolute', left: 15, top: 42, bottom: -12,
    width: 1, backgroundColor: 'rgba(255,255,255,0.07)',
  },
  travelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginLeft: 36, marginBottom: 6 },
  travelText: { fontSize: 11, color: colors.textFaint },
  card: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: 18, padding: 14,
  },
  cardActive: { borderColor: 'rgba(255,107,53,0.35)', backgroundColor: 'rgba(255,107,53,0.04)' },
  row: { flexDirection: 'row', gap: 12 },
  num: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 },
  numText: { fontSize: 13, fontWeight: '800', color: '#fff' },
  body: { flex: 1 },
  topRow: { marginBottom: 4 },
  name: { fontSize: 15, fontWeight: '700', color: colors.text },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  typePill: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8,
    paddingHorizontal: 7, paddingVertical: 2,
  },
  typeText: { fontSize: 11, color: colors.textMuted },
  rating: { fontSize: 11, color: '#f59e0b' },
  hiddenPill: {
    backgroundColor: colors.violetMuted, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 2,
  },
  hiddenText: { fontSize: 11, color: colors.violet },
  desc: { fontSize: 12, color: colors.textMuted, lineHeight: 17, marginBottom: 8 },
  aiBox: {
    backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10, padding: 8, marginBottom: 8,
  },
  aiText: { fontSize: 11, color: colors.textMuted, lineHeight: 16 },
  duration: { fontSize: 11, color: colors.textFaint },
});
