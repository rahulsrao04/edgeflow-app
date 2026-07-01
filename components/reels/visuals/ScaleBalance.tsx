import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { COLORS } from '../constants';

type Props = {
  leftLabel: string;
  rightLabel: string;
  leftValue: number;
  rightValue: number;
  leftIcons?: string;
  rightIcons?: string;
  elapsedMs?: number;
  isPaused?: boolean;
};

export default function ScaleBalance({
  leftLabel,
  rightLabel,
  leftValue,
  rightValue,
  leftIcons = '👥',
  rightIcons = '👥',
  elapsedMs = 0,
}: Props) {
  const rotation = useSharedValue(0);
  const diff = rightValue - leftValue;
  const targetAngle = Math.max(-25, Math.min(25, diff * 0.03));

  useEffect(() => {
    const phase = Math.floor(elapsedMs / 2500) % 2;
    const animatedTarget = phase === 0 ? -targetAngle : targetAngle;
    rotation.value = withSpring(animatedTarget, { damping: 12, stiffness: 80 });
  }, [elapsedMs, rotation, targetAngle]);

  const beamStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const leftCount = Math.min(8, Math.floor(leftValue / 150));
  const rightCount = Math.min(8, Math.floor(rightValue / 150));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.beam, beamStyle]}>
        <View style={[styles.pan, styles.leftPan]}>
          <Text style={styles.panLabel}>{leftLabel}</Text>
          <Text style={styles.icons}>{leftIcons.repeat(Math.max(1, leftCount))}</Text>
          <Text style={[styles.count, { color: COLORS.green }]}>{leftValue}</Text>
        </View>
        <View style={styles.pivot} />
        <View style={[styles.pan, styles.rightPan]}>
          <Text style={styles.panLabel}>{rightLabel}</Text>
          <Text style={[styles.icons, { opacity: 0.8 }]}>{rightIcons.repeat(Math.max(1, rightCount))}</Text>
          <Text style={[styles.count, { color: COLORS.red }]}>{rightValue}</Text>
        </View>
      </Animated.View>
      <View style={styles.stand} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', height: 160 },
  beam: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: 260,
    height: 120,
  },
  pan: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  leftPan: { marginBottom: 20 },
  rightPan: { marginBottom: 20 },
  pivot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.gold,
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -6,
    zIndex: 2,
  },
  stand: {
    width: 4,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginTop: -4,
  },
  panLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  icons: { fontSize: 14, marginBottom: 4 },
  count: { fontSize: 11, fontWeight: '700' },
});
