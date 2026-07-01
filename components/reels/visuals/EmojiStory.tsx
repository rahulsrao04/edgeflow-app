import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { COLORS } from '../constants';

type Step = {
  at: number;
  emoji: string;
  size?: number;
  label?: string;
  x?: number;
  y?: number;
};

type Props = {
  steps: Step[];
  elapsedMs?: number;
  highlightLabel?: string;
};

export default function EmojiStory({ steps, elapsedMs = 0, highlightLabel }: Props) {
  const bounce = useSharedValue(0);

  useEffect(() => {
    if (elapsedMs < 1500) {
      bounce.value = withSpring(1, { damping: 8 });
    }
  }, [elapsedMs, bounce]);

  const mainStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bounce.value }],
  }));

  const visibleSteps = steps.filter((s) => elapsedMs >= s.at);
  const showSplit = elapsedMs >= 1500;

  return (
    <View style={styles.container}>
      {!showSplit && (
        <Animated.Text style={[styles.mainEmoji, mainStyle]}>🏢</Animated.Text>
      )}

      {showSplit &&
        Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 60 + (elapsedMs > 2000 ? 20 : 0);
          const isHero = i === 3;
          return (
            <View
              key={i}
              style={[
                styles.miniBuilding,
                {
                  left: 140 + Math.cos(angle) * radius - (isHero ? 16 : 8),
                  top: 60 + Math.sin(angle) * radius * 0.5 - (isHero ? 16 : 8),
                  transform: [{ scale: isHero ? 2 : 0.6 }],
                  zIndex: isHero ? 10 : 1,
                },
              ]}
            >
              <Text style={{ fontSize: isHero ? 28 : 14 }}>🏢</Text>
              {isHero && highlightLabel && (
                <Text style={styles.heroLabel}>{highlightLabel}</Text>
              )}
            </View>
          );
        })}

      {visibleSteps
        .filter((s) => s.at >= 1500)
        .map((s, i) => (
          <View
            key={i}
            style={[
              styles.stepEmoji,
              { left: s.x ?? 120, top: s.y ?? 20 },
            ]}
          >
            <Text style={{ fontSize: s.size ?? 32 }}>{s.emoji}</Text>
            {s.label && <Text style={styles.stepLabel}>{s.label}</Text>}
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 160,
    position: 'relative',
    alignSelf: 'center',
  },
  mainEmoji: { fontSize: 80, textAlign: 'center', marginTop: 30 },
  miniBuilding: { position: 'absolute', alignItems: 'center' },
  heroLabel: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 2,
  },
  stepEmoji: { position: 'absolute', alignItems: 'center' },
  stepLabel: {
    color: COLORS.white,
    fontSize: 10,
    marginTop: 2,
  },
});
