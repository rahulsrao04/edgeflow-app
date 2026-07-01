import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function Level1Splash() {
  const router = useRouter();
  const levelNum = useSharedValue(0);
  const levelTitle = useSharedValue(0);
  const tagline = useSharedValue(0);
  const screen = useSharedValue(1);
  const glow = useSharedValue(0.05);

  useEffect(() => {
    levelNum.value = withDelay(600, withTiming(1, { duration: 1000 }));
    levelTitle.value = withDelay(1400, withTiming(1, { duration: 800 }));
    tagline.value = withDelay(2200, withTiming(1, { duration: 800 }));
    screen.value = withDelay(3700, withTiming(0, { duration: 300 }));
    glow.value = withRepeat(withTiming(0.10, { duration: 2500, easing: Easing.inOut(Easing.sine) }), -1, true);
    const timer = setTimeout(() => router.push('/level1learn'), 4000);
    return () => clearTimeout(timer);
  }, []);

  const levelNumStyle = useAnimatedStyle(() => ({ opacity: levelNum.value }));
  const levelTitleStyle = useAnimatedStyle(() => ({ opacity: levelTitle.value }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: tagline.value }));
  const screenStyle = useAnimatedStyle(() => ({ opacity: screen.value }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <Animated.View style={[styles.container, screenStyle]}>
      <View style={styles.grid} />
      <Animated.View style={[styles.glow, glowStyle]} />
      <View style={styles.center}>
        <Animated.Text style={[styles.levelNum, levelNumStyle]}>LEVEL 1</Animated.Text>
        <Animated.Text style={[styles.levelTitle, levelTitleStyle]}>FOUNDATIONS</Animated.Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>Patience makes money.</Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  glow: { position: 'absolute', width: width * 1.2, height: width * 1.2, borderRadius: width * 0.6, backgroundColor: '#00ff88' },
  center: { alignItems: 'center' },
  levelNum: { color: '#FFFFFF', fontSize: 52, fontWeight: '700', letterSpacing: 8, marginBottom: 12, textShadowColor: 'rgba(0,255,136,0.15)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 40 },
  levelTitle: { color: '#00ff88', fontSize: 13, letterSpacing: 12, marginBottom: 20 },
  tagline: { color: 'rgba(255,255,255,0.45)', fontSize: 16, fontStyle: 'italic' },
});