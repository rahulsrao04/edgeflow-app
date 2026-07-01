import { useCallback, useRef, useState } from 'react';
import {
  Dimensions,
  PanResponder,
  StyleSheet,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from './constants';
import ReelPlayer from './ReelPlayer';
import type { ReelConfig } from './types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = 60;

type Props = {
  reels: ReelConfig[];
  initialIndex?: number;
  onAllComplete?: () => void;
  onClose?: () => void;
  onReelComplete?: (reelId: string, index: number) => void;
};

export default function ReelPlayerScreen({
  reels,
  initialIndex = 0,
  onAllComplete,
  onClose,
  onReelComplete,
}: Props) {
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [key, setKey] = useState(0);
  const currentReel = reels[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex < reels.length - 1) {
      setCurrentIndex((i) => i + 1);
      setKey((k) => k + 1);
    } else {
      onAllComplete?.();
    }
  }, [currentIndex, reels.length, onAllComplete]);

  const handleComplete = useCallback(() => {
    onReelComplete?.(currentReel.id, currentIndex);
    goNext();
  }, [currentReel.id, currentIndex, goNext, onReelComplete]);

  const handleSkip = useCallback(() => {
    goNext();
  }, [goNext]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gs) =>
        Math.abs(gs.dx) > 20 && Math.abs(gs.dx) > Math.abs(gs.dy),
      onPanResponderRelease: (_, gs) => {
        if (gs.dx < -SWIPE_THRESHOLD) {
          goNext();
        }
      },
    }),
  ).current;

  if (!currentReel) return null;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <View style={[styles.dots, { top: insets.top + 8 }]}>
        {reels.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentIndex && styles.dotActive,
              i < currentIndex && styles.dotDone,
            ]}
          />
        ))}
      </View>

      <Animated.View
        key={`${currentReel.id}-${key}`}
        entering={FadeIn.duration(300)}
        exiting={FadeOut.duration(300)}
        style={styles.playerWrap}
      >
        <ReelPlayer
          reel={currentReel}
          onSkip={handleSkip}
          onComplete={handleComplete}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  dots: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    zIndex: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dotActive: {
    backgroundColor: COLORS.green,
    width: 18,
  },
  dotDone: {
    backgroundColor: 'rgba(0,255,136,0.4)',
  },
  playerWrap: {
    flex: 1,
  },
});
