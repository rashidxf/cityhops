import { View, Text, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Circle, Path, Rect } from 'react-native-svg';
import { colors } from '@/constants/colors';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const SIZES = { sm: 28, md: 36, lg: 52 };

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const s = SIZES[size];
  const fontSize = size === 'sm' ? 16 : size === 'md' ? 20 : 28;

  return (
    <View style={styles.row}>
      <Svg width={s} height={s} viewBox="0 0 48 48">
        <Defs>
          <LinearGradient id="lg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#ff6b35" />
            <Stop offset="100%" stopColor="#f7b733" />
          </LinearGradient>
        </Defs>
        <Rect width="48" height="48" rx="14" fill="url(#lg)" />
        <Path
          d="M14 16 C14 16 22 14 26 20 C30 26 22 32 28 36 C34 40 38 36 38 36"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <Circle cx="14" cy="16" r="3" fill="white" />
        <Circle cx="38" cy="36" r="3" fill="white" />
        <Circle cx="28" cy="26" r="2" fill="white" fillOpacity="0.6" />
      </Svg>
      {showText && (
        <Text style={[styles.text, { fontSize }]}>
          Flow<Text style={styles.brand}>Route</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { color: colors.text, fontWeight: '700', letterSpacing: -0.5 },
  brand: { color: colors.brand },
});
