import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const levels = [
  { tag: 'TUTORIAL', title: 'Initiation', sub: 'Learn the language of the market.', free: true, unlocked: true, route: '/learn', icon: '📖' },
  { tag: 'LEVEL 1', title: 'Foundations', sub: 'Patience makes money.', free: true, unlocked: true, route: '/level1splash', icon: '🎯' },
  { tag: 'LEVEL 2', title: 'Pattern Recognition', sub: "Don't fight the trend.", free: false, unlocked: false, route: '/paywall', icon: '📊' },
  { tag: 'LEVEL 3', title: 'Discipline', sub: "Don't enter late.", free: false, unlocked: false, route: '/paywall', icon: '🔒' },
  { tag: 'LEVEL 4', title: 'Decision', sub: 'Your choices define outcomes.', free: false, unlocked: false, route: '/paywall', icon: '🔒' },
  { tag: 'LEVEL 5', title: 'Risk', sub: 'One bad trade can cost everything.', free: false, unlocked: false, route: '/paywall', icon: '🔒' },
  { tag: 'LEVEL 6', title: 'Strategy', sub: 'A system beats instinct.', free: false, unlocked: false, route: '/paywall', icon: '🔒' },
  { tag: 'LEVEL 7', title: 'Market Reality', sub: 'This is the real thing.', free: false, unlocked: false, route: '/paywall', icon: '🔒' },
];

export default function Home() {
  const router = useRouter();
  const pulse = useSharedValue(0.15);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(0.4, { duration: 2500, easing: Easing.inOut(Easing.sine) }),
      -1, true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    shadowOpacity: pulse.value,
    borderColor: `rgba(0,255,136,${pulse.value})`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.grid} />

      <View style={styles.topBar}>
        <Text style={styles.logo}>EdgeFlow</Text>
        <Text style={styles.streak}>🔥 Day 1</Text>
      </View>

      <Text style={styles.journeyLabel}>YOUR JOURNEY</Text>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {levels.map((level, i) => {
          const isFirst = i === 0;
          const opacity = level.unlocked ? 1 : Math.max(0.25, 1 - (i - 1) * 0.12);

          return (
            <View key={i}>
              <TouchableOpacity
                style={{ opacity }}
                onPress={() => router.push(level.route as any)}
                activeOpacity={0.8}
              >
                <Animated.View style={[
                  styles.card,
                  level.unlocked ? styles.cardUnlocked : styles.cardLocked,
                  isFirst && pulseStyle,
                ]}>
                  <View style={[styles.iconBox, level.unlocked ? styles.iconBoxUnlocked : styles.iconBoxLocked]}>
                    <Text style={styles.iconText}>{level.icon}</Text>
                  </View>

                  <View style={styles.cardCenter}>
                    <Text style={[styles.cardTag, level.unlocked ? styles.cardTagUnlocked : styles.cardTagLocked]}>
                      {level.tag}
                    </Text>
                    <Text style={[styles.cardTitle, !level.unlocked && styles.cardTitleLocked]}>
                      {level.title}
                    </Text>
                    <Text style={[styles.cardSub, !level.unlocked && styles.cardSubLocked]}>
                      {level.sub}
                    </Text>
                  </View>

                  <View style={styles.cardRight}>
                    {level.free ? (
                      <View style={styles.freeBadge}>
                        <Text style={styles.freeBadgeText}>FREE</Text>
                      </View>
                    ) : (
                      <View style={styles.proBadge}>
                        <Text style={styles.proBadgeText}>PRO</Text>
                      </View>
                    )}
                    <Text style={[styles.chevron, !level.unlocked && styles.chevronLocked]}>›</Text>
                  </View>
                </Animated.View>
              </TouchableOpacity>

              {i < levels.length - 1 && (
                <View style={[styles.connector, { opacity: Math.max(0.15, 0.3 - i * 0.04) }]} />
              )}
            </View>
          );
        })}
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.tabBar}>
        {[
          { label: 'HOME', icon: '⊞', active: true, route: '/home' },
          { label: 'SIMULATE', icon: '◈', active: false, route: '/simulate' },
          { label: 'ANALYTICS', icon: '▦', active: false, route: '/home' },
          { label: 'PROFILE', icon: '◎', active: false, route: '/home' },
        ].map((tab, i) => (
          <TouchableOpacity key={i} style={styles.tab} onPress={() => router.push(tab.route as any)}>
            <Text style={[styles.tabIcon, tab.active && styles.tabIconActive]}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, tab.active && styles.tabLabelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 56, paddingBottom: 8 },
  logo: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 2 },
  streak: { color: '#FFD700', fontSize: 13, fontWeight: '600' },
  journeyLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: '500', letterSpacing: 4, paddingHorizontal: 24, marginBottom: 16 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 20, marginBottom: 0, shadowOffset: { width: 0, height: 8 }, shadowRadius: 32, elevation: 4 },
  cardUnlocked: { backgroundColor: 'rgba(0,255,136,0.04)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.15)', shadowColor: '#00ff88', shadowOpacity: 0.08 },
  cardLocked: { backgroundColor: 'rgba(255,255,255,0.02)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', shadowColor: '#000', shadowOpacity: 0 },
  iconBox: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconBoxUnlocked: { backgroundColor: 'rgba(0,255,136,0.1)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)' },
  iconBoxLocked: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  iconText: { fontSize: 20 },
  cardCenter: { flex: 1, marginLeft: 16 },
  cardTag: { fontSize: 11, fontWeight: '600', letterSpacing: 3, marginBottom: 3 },
  cardTagUnlocked: { color: 'rgba(0,255,136,0.7)' },
  cardTagLocked: { color: 'rgba(255,255,255,0.25)' },
  cardTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  cardTitleLocked: { color: 'rgba(255,255,255,0.4)' },
  cardSub: { color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 4 },
  cardSubLocked: { color: 'rgba(255,255,255,0.2)' },
  cardRight: { alignItems: 'center', gap: 6 },
  freeBadge: { backgroundColor: 'rgba(0,255,136,0.15)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4 },
  freeBadgeText: { color: '#00ff88', fontSize: 10, fontWeight: '600', letterSpacing: 1 },
  proBadge: { backgroundColor: 'rgba(255,215,0,0.08)', borderWidth: 1, borderColor: 'rgba(255,215,0,0.2)', borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4 },
  proBadgeText: { color: 'rgba(255,215,0,0.7)', fontSize: 10, fontWeight: '600', letterSpacing: 1 },
  chevron: { color: 'rgba(255,255,255,0.4)', fontSize: 20 },
  chevronLocked: { color: 'rgba(255,255,255,0.15)' },
  connector: { width: 1, height: 28, backgroundColor: '#00ff88', alignSelf: 'center', marginVertical: 2 },
  tabBar: { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.95)', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)', height: 72, paddingBottom: 12 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 },
  tabIcon: { fontSize: 22, color: 'rgba(255,255,255,0.3)' },
  tabIconActive: { color: '#00ff88' },
  tabLabel: { fontSize: 10, color: 'rgba(255,255,255,0.25)', fontWeight: '500' },
  tabLabelActive: { color: '#00ff88' },
});