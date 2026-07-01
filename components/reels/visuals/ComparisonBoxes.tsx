import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { COLORS } from '../constants';

type BoxConfig = {
  label: string;
  from: string;
  to: string;
  percent: number;
  color: 'green' | 'red' | 'gold';
  icon?: string;
};

type Props = {
  left: BoxConfig;
  right: BoxConfig;
  ticker?: string;
  subtitle?: string;
  invested?: string;
  elapsedMs?: number;
  isPaused?: boolean;
};

const colorMap = {
  green: { border: COLORS.green, bg: 'rgba(0,255,136,0.06)', text: COLORS.green },
  red: { border: COLORS.red, bg: 'rgba(255,80,80,0.06)', text: COLORS.red },
  gold: { border: COLORS.gold, bg: 'rgba(255,215,0,0.06)', text: COLORS.gold },
};

function AnimatedBox({
  config,
  elapsedMs,
  side,
}: {
  config: BoxConfig;
  elapsedMs: number;
  side: 'left' | 'right';
}) {
  const colors = colorMap[config.color];
  const counterProgress = useSharedValue(0);

  useEffect(() => {
    const target = Math.min(1, Math.max(0, (elapsedMs - 800) / 2000));
    counterProgress.value = withTiming(target, { duration: 300 });
  }, [elapsedMs, counterProgress]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + counterProgress.value * 0.4,
  }));

  const displayPercent =
    config.percent >= 0
      ? `+${Math.round(counterProgress.value * config.percent)}%`
      : `${Math.round(counterProgress.value * config.percent)}%`;

  return (
    <View
      style={[
        styles.box,
        {
          borderColor: colors.border,
          backgroundColor: colors.bg,
          marginRight: side === 'left' ? 6 : 0,
          marginLeft: side === 'right' ? 6 : 0,
        },
      ]}
    >
      <Animated.View style={[styles.glow, glowStyle, { backgroundColor: colors.border }]} />
      <Text style={[styles.boxLabel, { color: colors.text }]}>{config.label}</Text>
      <Text style={styles.boxValues}>
        {config.from} → {config.to}
      </Text>
      <Text style={[styles.percent, { color: colors.text }]}>{displayPercent}</Text>
      {config.icon && (
        <Text style={[styles.icon, { color: colors.text }]}>{config.icon}</Text>
      )}
    </View>
  );
}

export default function ComparisonBoxes({
  left,
  right,
  ticker,
  subtitle,
  invested,
  elapsedMs = 0,
}: Props) {
  return (
    <View style={styles.container}>
      {ticker && <Text style={styles.ticker}>{ticker}</Text>}
      <View style={styles.row}>
        <AnimatedBox config={left} elapsedMs={elapsedMs} side="left" />
        <AnimatedBox config={right} elapsedMs={elapsedMs} side="right" />
      </View>
      {subtitle && elapsedMs > 1500 && (
        <Text style={styles.subtitle}>{subtitle}</Text>
      )}
      {invested && elapsedMs > 2500 && (
        <Text style={styles.invested}>{invested}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', paddingHorizontal: 8 },
  ticker: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 2,
  },
  row: { flexDirection: 'row' },
  box: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  boxLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 6 },
  boxValues: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 8 },
  percent: { fontSize: 28, fontWeight: '700' },
  icon: { fontSize: 20, marginTop: 4 },
  subtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  invested: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },
});
