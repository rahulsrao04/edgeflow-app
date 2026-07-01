import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '../constants';

type Direction = 'up' | 'down' | 'sideways';

type Props = {
  direction: Direction;
  label?: string;
  elapsedMs?: number;
  isPaused?: boolean;
};

const dirConfig = {
  up: { color: COLORS.green, symbol: '↑', rotate: '-45deg' },
  down: { color: COLORS.red, symbol: '↓', rotate: '45deg' },
  sideways: { color: COLORS.gold, symbol: '→', rotate: '0deg' },
};

export default function TrendArrow({ direction, label, elapsedMs = 0 }: Props) {
  const config = dirConfig[direction];
  const drawProgress = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    const p = Math.min(1, elapsedMs / 1500);
    drawProgress.value = withTiming(p, { duration: 400 });
    if (p >= 1) {
      pulse.value = withRepeat(
        withSequence(withTiming(1.08, { duration: 800 }), withTiming(1, { duration: 800 })),
        -1,
        true,
      );
    }
  }, [elapsedMs, drawProgress, pulse]);

  const arrowStyle = useAnimatedStyle(() => ({
    opacity: drawProgress.value,
    transform: [{ scale: pulse.value }, { rotate: config.rotate }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    width: `${drawProgress.value * 100}%` as `${number}%`,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.lineTrack]}>
        <Animated.View style={[styles.line, lineStyle, { backgroundColor: config.color }]} />
      </Animated.View>
      <Animated.View style={[styles.arrowWrap, arrowStyle]}>
        <Text style={[styles.arrow, { color: config.color }]}>{config.symbol}</Text>
      </Animated.View>
      {label && drawProgress.value > 0.5 && (
        <Text style={[styles.label, { color: config.color }]}>{label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', height: 100 },
  lineTrack: {
    width: 120,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  line: { height: 3, borderRadius: 2 },
  arrowWrap: { marginBottom: 8 },
  arrow: { fontSize: 48, fontWeight: '700' },
  label: { fontSize: 14, fontWeight: '700', letterSpacing: 1 },
});
