import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function Welcome() {
  const router = useRouter();
  const line1 = useSharedValue(0);
  const line2 = useSharedValue(0);
  const line3 = useSharedValue(0);
  const btnOpacity = useSharedValue(0);

  useEffect(() => {
    line1.value = withDelay(500, withTiming(1, { duration: 800 }));
    line2.value = withDelay(2500, withTiming(1, { duration: 800 }));
    line3.value = withDelay(4500, withTiming(1, { duration: 800 }));
    btnOpacity.value = withDelay(6800, withTiming(1, { duration: 600 }));
  }, []);

  const s1 = useAnimatedStyle(() => ({ opacity: line1.value }));
  const s2 = useAnimatedStyle(() => ({ opacity: line2.value }));
  const s3 = useAnimatedStyle(() => ({ opacity: line3.value }));
  const sBtn = useAnimatedStyle(() => ({ opacity: btnOpacity.value }));

  return (
    <View style={styles.container}>
      <View style={styles.grid} />
      <View style={styles.glow} />

      <View style={styles.center}>
        <Animated.Text style={[styles.line1, s1]}>Welcome to EdgeFlow.</Animated.Text>
        <Animated.Text style={[styles.line2, s2]}>This isn't a course.</Animated.Text>
        <Animated.Text style={[styles.line3, s3]}>This is an experience.</Animated.Text>
      </View>

      <Animated.View style={[styles.btnWrap, sBtn]}>
        <TouchableOpacity style={styles.btn} onPress={() => router.push('/auth/signup')}>
          <Text style={styles.btnText}>Let's begin →</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  glow: { position: 'absolute', top: height * 0.15, left: width * 0.05, right: width * 0.05, bottom: height * 0.15, backgroundColor: 'rgba(0,255,136,0.08)', borderRadius: 999 },
  center: { flex: 1, justifyContent: 'center', paddingHorizontal: 40 },
  line1: { color: '#FFFFFF', fontSize: 24, fontWeight: '600', letterSpacing: 0.5, marginBottom: 20 },
  line2: { color: 'rgba(255,255,255,0.65)', fontSize: 20, fontWeight: '400', marginBottom: 20 },
  line3: { color: '#00ff88', fontSize: 26, fontWeight: '700', letterSpacing: 1, textShadowColor: 'rgba(0,255,136,0.5)', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 20 },
  btnWrap: { position: 'absolute', bottom: 64, left: 0, right: 0, alignItems: 'center' },
  btn: { borderWidth: 1, borderColor: 'rgba(0,255,136,0.4)', borderRadius: 100, paddingHorizontal: 32, paddingVertical: 14, shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.1, shadowRadius: 16 },
  btnText: { color: '#00ff88', fontSize: 14, fontWeight: '600', letterSpacing: 1 },
});