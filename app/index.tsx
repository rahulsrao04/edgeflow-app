import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function Splash() {
  const router = useRouter();
  const lineWidth = useSharedValue(0);
  const lineOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const screenOpacity = useSharedValue(1);

  useEffect(() => {
    lineOpacity.value = withTiming(1, { duration: 300 });
    lineWidth.value = withDelay(500, withTiming(180, { duration: 1200, easing: Easing.inOut(Easing.ease) }));
    titleOpacity.value = withDelay(1600, withTiming(1, { duration: 1000 }));
    subtitleOpacity.value = withDelay(2400, withTiming(1, { duration: 800 }));
    screenOpacity.value = withDelay(3800, withTiming(0, { duration: 600 }));
    const timer = setTimeout(() => router.replace('/onboarding/step1'), 4500);
    return () => clearTimeout(timer);
  }, []);

  const lineStyle = useAnimatedStyle(() => ({
    width: lineWidth.value,
    opacity: lineOpacity.value,
  }));
  const titleStyle = useAnimatedStyle(() => ({ opacity: titleOpacity.value }));
  const subtitleStyle = useAnimatedStyle(() => ({ opacity: subtitleOpacity.value }));
  const screenStyle = useAnimatedStyle(() => ({ opacity: screenOpacity.value }));

  return (
    <Animated.View style={[styles.container, screenStyle]}>
      <View style={styles.grid} />
      <View style={styles.glow} />
      <View style={styles.center}>
        <Animated.Text style={[styles.title, titleStyle]}>EdgeFlow</Animated.Text>
        <Animated.View style={[styles.line, lineStyle]} />
        <Animated.Text style={[styles.subtitle, subtitleStyle]}>
          TRADE SMARTER. THINK DEEPER.
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  glow: { position: 'absolute', top: height * 0.2, left: width * 0.1, right: width * 0.1, bottom: height * 0.2, backgroundColor: 'rgba(0,255,136,0.07)', borderRadius: 999 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#FFFFFF', fontSize: 48, fontWeight: '700', letterSpacing: 6, marginBottom: 24, textShadowColor: 'rgba(0,255,136,0.25)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 30 },
  line: { height: 2, backgroundColor: '#00ff88', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 14, elevation: 8, marginBottom: 20 },
  subtitle: { color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: 3 },
});