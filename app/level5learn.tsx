import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'What is risk in trading?',
    duration: '~45 sec',
    deep: 'Risk in trading means the possibility of losing money on a trade. Every single trade you make carries risk. There is no such thing as a guaranteed trade. Even the most obvious setups fail sometimes. Professional traders do not try to eliminate risk — that is impossible. Instead they manage it. They decide in advance how much they are willing to lose on any single trade. They never let a single loss destroy their entire account. This is called risk management and it is the most important skill a trader can develop. Without risk management even a trader with a good strategy will eventually blow up their account on one bad trade.',
  },
  {
    id: 2,
    title: 'Position sizing — how much to risk',
    duration: '~45 sec',
    deep: 'Position sizing means deciding how much of your money to put into a single trade. Most professional traders risk no more than 1-2% of their total account on any single trade. This sounds small. It is small. That is the point. If you have $10,000 and you risk 2% per trade you are only risking $200. Even if you lose 10 trades in a row you still have $8,000 left. You are still in the game. Beginners often risk 20-50% of their account on a single trade because they are confident or greedy. One loss wipes them out. The math of survival in trading is about staying alive long enough to be right.',
  },
  {
    id: 3,
    title: 'Stop losses — your safety net',
    duration: '~45 sec',
    deep: 'A stop loss is a price level where you automatically exit a trade to limit your loss. You decide before entering a trade: if this goes wrong and price falls to X level I will exit. No matter what. No hoping it comes back. No averaging down. Just exit. Stop losses protect you from catastrophic losses. Without a stop loss a small loss can turn into a medium loss can turn into a large loss can turn into account destruction. With a stop loss you know exactly how much you can lose before you enter. This gives you control. It removes emotion from the exit decision.',
  },
  {
    id: 4,
    title: 'Risk vs Reward ratio',
    duration: '~45 sec',
    deep: 'Before every trade you should calculate the risk to reward ratio. This means: how much can I lose vs how much can I gain? If you risk $100 to make $100 your ratio is 1:1. Break even over time at best. Professional traders look for at minimum a 1:2 ratio — risk $100 to potentially make $200. Many look for 1:3 or better. Why does this matter? Because even if you are wrong 50% of the time with a 1:2 ratio you are still profitable. Lose 5 trades at -$100 each: -$500. Win 5 trades at +$200 each: +$1000. Net profit: +$500 despite being right only half the time.',
  },
  {
    id: 5,
    title: 'The psychology of loss',
    duration: '~45 sec',
    deep: 'Losing money feels terrible. This is not a weakness — it is human psychology. Studies show that the pain of losing $100 is psychologically twice as powerful as the pleasure of gaining $100. This means traders feel losses more intensely than wins. This causes bad decisions. Holding losing trades too long hoping they come back. Exiting winning trades too early because you fear giving back profits. Revenge trading after a loss — making impulsive trades to recover lost money quickly. Understanding this psychology is as important as understanding charts. When you feel the urge to hold a loser or revenge trade — recognize it as emotional decision making and stop.',
  },
];

export default function Level5Learn() {
  const router = useRouter();
  const [completed, setCompleted] = useState<number[]>([]);
  const [openDeep, setOpenDeep] = useState<number | null>(null);

  const toggleComplete = (id: number) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerLevel}>LEVEL 5</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>Risk</Text>
      <Text style={styles.sub}>One bad trade can cost everything.</Text>
      <View style={styles.divider} />

      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
        <Text style={styles.progressLabel}>{completed.length} / {reels.length} complete</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${(completed.length / reels.length) * 100}%` }]} />
      </View>

      {reels.map((reel) => {
        const isDone = completed.includes(reel.id);
        const isOpen = openDeep === reel.id;
        return (
          <View key={reel.id} style={[styles.card, isDone && styles.cardDone]}>
            <View style={styles.cardRow}>
              <TouchableOpacity style={[styles.playBtn, isDone && styles.playBtnDone]} onPress={() => toggleComplete(reel.id)}>
                <Text style={styles.playIcon}>{isDone ? '✓' : '▶'}</Text>
              </TouchableOpacity>
              <View style={styles.cardContent}>
                <Text style={styles.reelTitle}>{reel.title}</Text>
                <Text style={styles.duration}>{reel.duration}</Text>
                <TouchableOpacity onPress={() => setOpenDeep(isOpen ? null : reel.id)}>
                  <Text style={styles.goDeeper}>{isOpen ? 'Close ↑' : 'Go Deeper →'}</Text>
                </TouchableOpacity>
              </View>
            </View>
            {isOpen && (
              <View style={styles.deepBox}>
                <Text style={styles.deepText}>{reel.deep}</Text>
              </View>
            )}
          </View>
        );
      })}

      <View style={styles.quizSection}>
        <Text style={styles.quizHeader}>Optional: Test Yourself</Text>
        <TouchableOpacity style={styles.quizCard}>
          <Text style={styles.quizIcon}>📝</Text>
          <View style={styles.quizContent}>
            <Text style={styles.quizTitle}>Risk Management Quiz</Text>
            <Text style={styles.quizSub}>5 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cta} onPress={() => router.push('/level5sim')}>
        <Text style={styles.ctaText}>Enter Simulation →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { padding: 24, paddingTop: 52, paddingBottom: 48 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerLevel: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 3 },
  title: { color: '#FFFFFF', fontSize: 32, fontWeight: '700', marginBottom: 8 },
  sub: { color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 20 },
  divider: { height: 1, backgroundColor: 'rgba(0,255,136,0.2)', marginBottom: 20 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 2 },
  progressBarBg: { height: 2, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 1, marginBottom: 24 },
  progressBarFill: { height: 2, backgroundColor: '#00ff88', borderRadius: 1 },
  card: { backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(0,255,136,0.1)', borderRadius: 12, padding: 18, marginBottom: 12 },
  cardDone: { borderColor: 'rgba(0,255,136,0.6)', backgroundColor: 'rgba(0,255,136,0.04)' },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  playBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(0,255,136,0.4)', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  playBtnDone: { borderColor: 'rgba(0,255,136,0.8)', backgroundColor: 'rgba(0,255,136,0.1)' },
  playIcon: { color: '#00ff88', fontSize: 14 },
  cardContent: { flex: 1 },
  reelTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', marginBottom: 4 },
  duration: { color: 'rgba(255,255,255,0.35)', fontSize: 12, marginBottom: 8 },
  goDeeper: { color: '#00ff88', fontSize: 11, fontWeight: '500' },
  deepBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  deepText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 22 },
  quizSection: { marginTop: 8, marginBottom: 24 },
  quizHeader: { color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: '600', marginBottom: 12 },
  quizCard: { backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(0,255,136,0.1)', borderRadius: 12, padding: 18, flexDirection: 'row', alignItems: 'center' },
  quizIcon: { fontSize: 20, marginRight: 14 },
  quizContent: { flex: 1 },
  quizTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  quizSub: { color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 },
  quizStart: { color: '#00ff88', fontSize: 13, fontWeight: '600' },
  cta: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 8 },
  ctaText: { color: '#000000', fontWeight: '700', fontSize: 16 },
});
