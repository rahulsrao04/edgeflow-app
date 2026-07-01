import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { COLORS } from '../constants';

type Props = {
  target: number;
  prefix?: string;
  suffix?: string;
  color?: string;
  fontSize?: number;
  elapsedMs?: number;
  startAt?: number;
  duration?: number;
  label?: string;
};

export default function PercentCounter({
  target,
  prefix = '',
  suffix = '%',
  color = COLORS.green,
  fontSize = 36,
  elapsedMs = 0,
  startAt = 500,
  duration = 2000,
  label,
}: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (elapsedMs < startAt) {
      progress.value = 0;
      return;
    }
    const p = Math.min(1, (elapsedMs - startAt) / duration);
    progress.value = withTiming(p, { duration: 100 });
  }, [elapsedMs, startAt, duration, progress]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.2 + progress.value * 0.5,
    transform: [{ scale: 0.95 + progress.value * 0.05 }],
  }));

  const displayValue = Math.round(
    Math.max(0, Math.min(1, (elapsedMs - startAt) / duration)) * target,
  );
  const sign = target >= 0 ? '+' : '';

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.glow, glowStyle, { backgroundColor: color }]} />
      <Text style={[styles.counter, { color, fontSize }]}>
        {prefix}
        {elapsedMs >= startAt ? `${sign}${displayValue}${suffix}` : `${prefix}0${suffix}`}
      </Text>
      {label && elapsedMs > startAt + duration * 0.5 && (
        <Text style={styles.label}>{label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 8 },
  glow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.2,
  },
  counter: { fontWeight: '700', fontVariant: ['tabular-nums'] },
  label: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 8,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
