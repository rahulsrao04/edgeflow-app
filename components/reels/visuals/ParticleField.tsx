import { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const PARTICLE_COUNT = 10;

type Particle = {
  id: number;
  x: number;
  startY: number;
  duration: number;
  delay: number;
};

const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: Math.random() * width,
  startY: Math.random() * height,
  duration: 4000 + Math.random() * 4000,
  delay: Math.random() * 2000,
}));

type Props = { isPaused?: boolean };

function Particle({ particle, isPaused }: { particle: Particle; isPaused?: boolean }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isPaused) return;
    progress.value = 0;
    progress.value = withRepeat(
      withSequence(
        withTiming(0, { duration: particle.delay }),
        withTiming(1, { duration: particle.duration, easing: Easing.linear }),
      ),
      -1,
      false,
    );
  }, [isPaused, particle.delay, particle.duration, progress]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: -progress.value * (height * 0.6) }],
    opacity: 0.15 * (1 - progress.value * 0.8),
  }));

  return (
    <Animated.View
      style={[
        styles.particle,
        { left: particle.x, top: particle.startY },
        style,
      ]}
    />
  );
}

export default function ParticleField({ isPaused }: Props) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map((p) => (
        <Particle key={p.id} particle={p} isPaused={isPaused} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: 'rgba(0,255,136,0.12)',
  },
});
