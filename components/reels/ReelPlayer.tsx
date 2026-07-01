import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from './constants';
import type { ReelConfig, TextLine } from './types';
import HeroVisual from './visuals/HeroVisual';
import ParticleField from './visuals/ParticleField';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_SIZE = 40;

type Props = {
  reel: ReelConfig;
  onSkip?: () => void;
  onComplete?: () => void;
  autoAdvance?: boolean;
};

function GridOverlay() {
  const hLines = Math.ceil(SCREEN_HEIGHT / GRID_SIZE);
  const vLines = Math.ceil(SCREEN_WIDTH / GRID_SIZE);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: hLines }).map((_, i) => (
        <View
          key={`h-${i}`}
          style={[styles.gridLine, { top: i * GRID_SIZE, width: SCREEN_WIDTH, height: 1 }]}
        />
      ))}
      {Array.from({ length: vLines }).map((_, i) => (
        <View
          key={`v-${i}`}
          style={[styles.gridLine, { left: i * GRID_SIZE, height: SCREEN_HEIGHT, width: 1 }]}
        />
      ))}
    </View>
  );
}

function RadialGlow({ isPaused }: { isPaused: boolean }) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isPaused) return;
    scale.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      true,
    );
  }, [isPaused, scale]);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.radialGlow, glowStyle]} pointerEvents="none" />
  );
}

function TextLineView({ line, elapsedMs }: { line: TextLine; elapsedMs: number }) {
  const localElapsed = elapsedMs - line.at;
  if (localElapsed < 0) return null;

  const effect = line.effect ?? 'fade';
  let opacity = 1;
  let displayText = line.text;

  if (effect === 'fade') {
    opacity = Math.min(1, localElapsed / 400);
  } else if (effect === 'typewriter') {
    const chars = Math.min(line.text.length, Math.floor(localElapsed / 40));
    displayText = line.text.slice(0, chars);
    opacity = chars > 0 ? 1 : 0;
  }

  const isKey =
    line.style.fontSize >= 28 ||
    line.style.color === COLORS.green ||
    line.style.fontWeight === 'bold' ||
    line.style.fontWeight === '700';

  return (
    <Text
      style={[
        styles.textLine,
        {
          fontSize: line.style.fontSize,
          color: line.style.color,
          fontWeight: line.style.fontWeight ?? (isKey ? '700' : '400'),
          fontStyle: line.style.fontStyle ?? 'normal',
          letterSpacing: line.style.letterSpacing,
          opacity,
          marginBottom: isKey ? 10 : 6,
        },
      ]}
    >
      {displayText}
    </Text>
  );
}

export default function ReelPlayer({ reel, onSkip, onComplete, autoAdvance = true }: Props) {
  const insets = useSafeAreaInsets();
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [completed, setCompleted] = useState(false);
  const lastTick = useRef(Date.now());
  const completedRef = useRef(false);

  useEffect(() => {
    setElapsedMs(0);
    setCompleted(false);
    completedRef.current = false;
    lastTick.current = Date.now();
  }, [reel.id]);

  useEffect(() => {
    if (isPaused || completed) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick.current;
      lastTick.current = now;

      setElapsedMs((prev) => {
        const next = prev + delta;
        if (next >= reel.duration && !completedRef.current) {
          completedRef.current = true;
          setCompleted(true);
          if (autoAdvance) {
            setTimeout(() => onComplete?.(), 400);
          }
        }
        return Math.min(next, reel.duration);
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isPaused, completed, reel.duration, reel.id, autoAdvance, onComplete]);

  const togglePause = useCallback(() => {
    if (!isPaused) {
      lastTick.current = Date.now();
    }
    setIsPaused((p) => !p);
  }, [isPaused]);

  const progress = Math.min(1, elapsedMs / reel.duration);

  return (
    <Pressable style={styles.container} onPress={togglePause}>
      <View style={StyleSheet.absoluteFill}>
        <ParticleField isPaused={isPaused} />
        <GridOverlay />
        <RadialGlow isPaused={isPaused} />
      </View>

      <View style={[styles.progressBar, { top: insets.top }]}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <View style={[styles.hero, { paddingTop: insets.top + 16 }]}>
        <HeroVisual visual={reel.visual} elapsedMs={elapsedMs} isPaused={isPaused} />
      </View>

      <View style={[styles.textArea, { paddingBottom: insets.bottom + 60 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.textScroll}
        >
          {reel.lines.map((line, i) => (
            <TextLineView key={`${reel.id}-line-${i}`} line={line} elapsedMs={elapsedMs} />
          ))}
        </ScrollView>
      </View>

      {isPaused && (
        <View style={styles.pauseIndicator} pointerEvents="none">
          <View style={styles.pauseBar} />
          <View style={styles.pauseBar} />
        </View>
      )}

      <Pressable
        style={[styles.skipBtn, { bottom: insets.bottom + 16 }]}
        onPress={(e) => {
          e.stopPropagation?.();
          onSkip?.();
        }}
        hitSlop={12}
      >
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>

      <Pressable
        style={[styles.deeperBtn, { bottom: insets.bottom + 16 }]}
        onPress={(e) => {
          e.stopPropagation?.();
          setShowModal(true);
        }}
        hitSlop={12}
      >
        <Text style={styles.deeperText}>Go Deeper</Text>
      </Pressable>

      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{reel.title}</Text>
              <Pressable onPress={() => setShowModal(false)} hitSlop={12}>
                <Text style={styles.modalClose}>✕</Text>
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalBody}>{reel.goDeeper}</Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </Pressable>
  );
}

const HERO_HEIGHT = SCREEN_HEIGHT * 0.45;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: COLORS.grid,
  },
  radialGlow: {
    position: 'absolute',
    top: SCREEN_HEIGHT * 0.2,
    left: SCREEN_WIDTH * 0.1,
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_HEIGHT * 0.4,
    borderRadius: SCREEN_WIDTH * 0.4,
    backgroundColor: COLORS.glow,
  },
  progressBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.08)',
    zIndex: 10,
  },
  progressFill: {
    height: 2,
    backgroundColor: COLORS.green,
  },
  hero: {
    height: HERO_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  textArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  textScroll: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  textLine: {
    lineHeight: undefined,
  },
  pauseIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    flexDirection: 'row',
    gap: 8,
    marginLeft: -20,
    marginTop: -24,
    zIndex: 20,
  },
  pauseBar: {
    width: 6,
    height: 48,
    backgroundColor: COLORS.white,
    borderRadius: 2,
  },
  skipBtn: {
    position: 'absolute',
    left: 24,
    zIndex: 10,
  },
  skipText: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 14,
  },
  deeperBtn: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
    borderWidth: 1,
    borderColor: COLORS.green,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  deeperText: {
    color: COLORS.green,
    fontSize: 13,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0a0a0a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderColor: 'rgba(0,255,136,0.2)',
    maxHeight: SCREEN_HEIGHT * 0.75,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  modalClose: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 20,
    padding: 4,
  },
  modalBody: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    lineHeight: 24,
  },
});
