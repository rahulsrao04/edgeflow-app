import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  Easing,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function Level2Splash() {
  const router = useRouter();

  const complete = useSharedValue(1);
  const levelNum = useSharedValue(0);
  const levelTitle = useSharedValue(0);
  const tagline = useSharedValue(0);
  const glow = useSharedValue(0.06);

  useEffect(() => {
    // fade out LEVEL 1 COMPLETE after 1 second
    complete.value = withDelay(1000, withTiming(0, { duration: 600 }));

    // fade in main content
    levelNum.value = withDelay(600, withTiming(1, { duration: 1000 }));
    levelTitle.value = withDelay(1000, withTiming(1, { duration: 1000 }));
    tagline.value = withDelay(1600, withTiming(1, { duration: 800 }));

    // pulsing glow - more intense than level 1
    glow.value = withRepeat(
      withTiming(0.14, { duration: 2500, easing: Easing.inOut(Easing.sine) }),
      -1,
      true
    );

    // auto advance after 3 seconds
    const timer = setTimeout(() => router.push('/level2learn'), 3800);
    return () => clearTimeout(timer);
  }, []);

  const completeStyle = useAnimatedStyle(() => ({ opacity: complete.value }));
  const levelNumStyle = useAnimatedStyle(() => ({ opacity: levelNum.value }));
  const levelTitleStyle = useAnimatedStyle(() => ({ opacity: levelTitle.value }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: tagline.value }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={styles.container}>

      {/* GRID */}
      <View style={styles.grid} />

      {/* GLOW — more intense than level 1 */}
      <Animated.View style={[styles.glow, glowStyle]} />

      {/* LEVEL 1 COMPLETE — fades out */}
      <Animated.Text style={[styles.complete, completeStyle]}>
        LEVEL 1 COMPLETE
      </Animated.Text>

      {/* MAIN CONTENT */}
      <View style={styles.center}>
        <Animated.Text style={[styles.levelNum, levelNumStyle]}>
          LEVEL 2
        </Animated.Text>
        <Animated.Text style={[styles.levelTitle, levelTitleStyle]}>
          PATTERN RECOGNITION
        </Animated.Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>
          Don't fight the trend.
        </Animated.Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    borderWidth: 0.5,
    borderColor: 'rgba(0,255,136,0.08)',
  },
  glow: {
    position: 'absolute',
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: width * 0.6,
    backgroundColor: '#00ff88',
    opacity: 0.06,
  },
  complete: {
    position: 'absolute',
    top: 60,
    color: 'rgba(0,255,136,0.4)',
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '400',
  },
  center: {
    alignItems: 'center',
  },
  levelNum: {
    color: '#FFFFFF',
    fontSize: 52,
    fontWeight: '700',
    letterSpacing: 8,
    marginBottom: 8,
  },
  levelTitle: {
    color: '#00ff88',
    fontSize: 14,
    letterSpacing: 10,
    fontWeight: '400',
    marginBottom: 24,
  },
  tagline: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 16,
    fontStyle: 'italic',
  },
});