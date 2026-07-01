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

const { width } = Dimensions.get('window');

export default function Level3Splash() {
  const router = useRouter();

  const complete = useSharedValue(1);
  const levelNum = useSharedValue(0);
  const levelTitle = useSharedValue(0);
  const tagline = useSharedValue(0);
  const glow = useSharedValue(0.08);

  useEffect(() => {
    complete.value = withDelay(1000, withTiming(0, { duration: 600 }));
    levelNum.value = withDelay(1000, withTiming(1, { duration: 1000 }));
    levelTitle.value = withDelay(1500, withTiming(1, { duration: 1000 }));
    tagline.value = withDelay(2000, withTiming(1, { duration: 800 }));
    glow.value = withRepeat(
      withTiming(0.16, { duration: 2500, easing: Easing.inOut(Easing.sine) }),
      -1,
      true
    );
    const timer = setTimeout(() => router.push('/level3learn'), 3800);
    return () => clearTimeout(timer);
  }, []);

  const completeStyle = useAnimatedStyle(() => ({ opacity: complete.value }));
  const levelNumStyle = useAnimatedStyle(() => ({ opacity: levelNum.value }));
  const levelTitleStyle = useAnimatedStyle(() => ({ opacity: levelTitle.value }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: tagline.value }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={styles.container}>
      <View style={styles.grid} />
      <Animated.View style={[styles.glow, glowStyle]} />

      <Animated.Text style={[styles.complete, completeStyle]}>
        LEVEL 2 COMPLETE
      </Animated.Text>

      <View style={styles.center}>
        <Animated.Text style={[styles.levelNum, levelNumStyle]}>
          LEVEL 3
        </Animated.Text>
        <Animated.Text style={[styles.levelTitle, levelTitleStyle]}>
          DISCIPLINE
        </Animated.Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>
          Don't enter late.
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.09)' },
  glow: { position: 'absolute', width: width * 1.2, height: width * 1.2, borderRadius: width * 0.6, backgroundColor: '#00ff88', opacity: 0.08 },
  complete: { position: 'absolute', top: 60, color: 'rgba(0,255,136,0.4)', fontSize: 11, letterSpacing: 3 },
  center: { alignItems: 'center' },
  levelNum: { color: '#FFFFFF', fontSize: 52, fontWeight: '700', letterSpacing: 6, marginBottom: 8 },
  levelTitle: { color: '#00ff88', fontSize: 14, letterSpacing: 12, marginBottom: 24 },
  tagline: { color: 'rgba(255,255,255,0.5)', fontSize: 16, fontStyle: 'italic' },
});