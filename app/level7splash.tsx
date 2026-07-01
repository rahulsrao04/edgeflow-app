import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, withRepeat, Easing } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function Level7Splash() {
  const router = useRouter();
  const complete = useSharedValue(1);
  const levelNum = useSharedValue(0);
  const greenLine = useSharedValue(0);
  const blueLine = useSharedValue(0);
  const levelTitle = useSharedValue(0);
  const pause = useSharedValue(0);
  const tagline = useSharedValue(0);
  const glow = useSharedValue(0.14);

  useEffect(() => {
    complete.value = withDelay(1000, withTiming(0, { duration: 600 }));
    levelNum.value = withDelay(1800, withTiming(1, { duration: 1000 }));
    greenLine.value = withDelay(2000, withTiming(1, { duration: 800 }));
    blueLine.value = withDelay(2000, withTiming(1, { duration: 800 }));
    levelTitle.value = withDelay(2600, withTiming(1, { duration: 900 }));
    tagline.value = withDelay(3400, withTiming(1, { duration: 800 }));
    glow.value = withRepeat(withTiming(0.25, { duration: 1800, easing: Easing.inOut(Easing.sine) }), -1, true);
    const timer = setTimeout(() => router.push('/level7learn'), 5000);
    return () => clearTimeout(timer);
  }, []);

  const completeStyle = useAnimatedStyle(() => ({ opacity: complete.value }));
  const levelNumStyle = useAnimatedStyle(() => ({ opacity: levelNum.value }));
  const greenLineStyle = useAnimatedStyle(() => ({ opacity: greenLine.value, width: greenLine.value * 120 }));
  const blueLineStyle = useAnimatedStyle(() => ({ opacity: blueLine.value, width: blueLine.value * 120 }));
  const levelTitleStyle = useAnimatedStyle(() => ({ opacity: levelTitle.value }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: tagline.value }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

  return (
    <View style={styles.container}>
      <View style={styles.grid} />
      <View style={styles.redCornerBL} />
      <View style={styles.redCornerBR} />
      <Animated.View style={[styles.glow, glowStyle]} />
      <Animated.Text style={[styles.complete, completeStyle]}>LEVEL 6 COMPLETE</Animated.Text>
      <View style={styles.center}>
        <Animated.View style={[styles.greenLine, greenLineStyle]} />
        <Animated.Text style={[styles.levelNum, levelNumStyle]}>LEVEL 7</Animated.Text>
        <Animated.View style={[styles.blueLine, blueLineStyle]} />
        <Animated.Text style={[styles.levelTitle, levelTitleStyle]}>MARKET REALITY</Animated.Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>This is the real thing.</Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.13)' },
  glow: { position: 'absolute', width: width * 1.2, height: width * 1.2, borderRadius: width * 0.6, backgroundColor: '#00ff88' },
  redCornerBL: { position: 'absolute', bottom: 0, left: 0, width: 220, height: 220, backgroundColor: 'rgba(255,40,40,0.06)', borderRadius: 220 },
  redCornerBR: { position: 'absolute', bottom: 0, right: 0, width: 220, height: 220, backgroundColor: 'rgba(255,40,40,0.06)', borderRadius: 220 },
  complete: { position: 'absolute', top: 60, color: 'rgba(0,255,136,0.4)', fontSize: 11, letterSpacing: 3 },
  center: { alignItems: 'center' },
  greenLine: { height: 1, backgroundColor: '#00ff88', opacity: 0.4, marginBottom: 16 },
  levelNum: { color: '#FFFFFF', fontSize: 56, fontWeight: '700', letterSpacing: 4, marginBottom: 16 },
  blueLine: { height: 1, backgroundColor: '#0088FF', opacity: 0.3, marginBottom: 16 },
  levelTitle: { color: '#00ff88', fontSize: 13, letterSpacing: 14, marginBottom: 28 },
  tagline: { color: 'rgba(255,255,255,0.7)', fontSize: 18, fontWeight: '600', textAlign: 'center', paddingHorizontal: 32 },
});