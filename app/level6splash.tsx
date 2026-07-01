import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, withRepeat, Easing } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function Level6Splash() {
  const router = useRouter();
  const complete = useSharedValue(1);
  const levelNum = useSharedValue(0);
  const levelTitle = useSharedValue(0);
  const tagline = useSharedValue(0);
  const blueLine = useSharedValue(0);
  const glow = useSharedValue(0.12);

  useEffect(() => {
    complete.value = withDelay(1000, withTiming(0, { duration: 600 }));
    levelNum.value = withDelay(1000, withTiming(1, { duration: 900 }));
    levelTitle.value = withDelay(1400, withTiming(1, { duration: 900 }));
    tagline.value = withDelay(1900, withTiming(1, { duration: 800 }));
    blueLine.value = withDelay(1200, withTiming(1, { duration: 1200 }));
    glow.value = withRepeat(withTiming(0.22, { duration: 2000, easing: Easing.inOut(Easing.sine) }), -1, true);
    const timer = setTimeout(() => router.push('/level6learn'), 3800);
    return () => clearTimeout(timer);
  }, []);

  const completeStyle = useAnimatedStyle(() => ({ opacity: complete.value }));
  const levelNumStyle = useAnimatedStyle(() => ({ opacity: levelNum.value }));
  const levelTitleStyle = useAnimatedStyle(() => ({ opacity: levelTitle.value }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: tagline.value }));
  const blueLineStyle = useAnimatedStyle(() => ({ opacity: blueLine.value }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={styles.container}>
      <View style={styles.grid} />
      <Animated.View style={[styles.glow, glowStyle]} />
      <Animated.Text style={[styles.complete, completeStyle]}>LEVEL 5 COMPLETE</Animated.Text>
      <View style={styles.center}>
        <Animated.Text style={[styles.levelNum, levelNumStyle]}>LEVEL 6</Animated.Text>
        <Animated.View style={[styles.blueLine, blueLineStyle]} />
        <Animated.Text style={[styles.levelTitle, levelTitleStyle]}>STRATEGY</Animated.Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>A system beats instinct every time.</Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.12)' },
  glow: { position: 'absolute', width: width * 1.2, height: width * 1.2, borderRadius: width * 0.6, backgroundColor: '#00ff88' },
  complete: { position: 'absolute', top: 60, color: 'rgba(0,255,136,0.4)', fontSize: 11, letterSpacing: 3 },
  center: { alignItems: 'center' },
  levelNum: { color: '#FFFFFF', fontSize: 52, fontWeight: '700', letterSpacing: 6, marginBottom: 12 },
  blueLine: { width: 40, height: 1, backgroundColor: 'rgba(0,136,255,0.5)', marginBottom: 12 },
  levelTitle: { color: '#00ff88', fontSize: 14, letterSpacing: 12, marginBottom: 24 },
  tagline: { color: 'rgba(255,255,255,0.5)', fontSize: 16, fontStyle: 'italic', textAlign: 'center', paddingHorizontal: 32 },
});