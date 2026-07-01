import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'The market is unpredictable — and that\'s okay',
    duration: '~45 sec',
    deep: 'After six levels of learning patterns, strategies, and rules — here is the truth: the market does not always follow patterns. No strategy wins 100% of the time. No analysis is perfect. Even professional traders with decades of experience are wrong regularly. The best traders in the world might be right 55-60% of the time. That\'s it. The secret is not being right more often. The secret is managing your losses so your winners outweigh your losers over time. Market reality means accepting uncertainty. You will never know for certain what a market will do next. What you can control is how much you risk, how disciplined you are, and how consistently you follow your strategy.',
  },
  {
    id: 2,
    title: 'Volatility is normal — and useful',
    duration: '~45 sec',
    deep: 'Most beginner traders hate volatility — the wild price swings that make charts look chaotic. Professional traders understand that volatility is actually opportunity. Volatility creates the pullbacks that give you entry points. Volatility creates the price movements that generate profits. A completely stable market that never moves cannot be traded profitably. The problem is not volatility itself. The problem is entering trades without proper risk management during volatile conditions. With a stop loss and proper position sizing volatility is manageable. Without them volatility will destroy your account.',
  },
  {
    id: 3,
    title: 'Adapting your strategy to market conditions',
    duration: '~45 sec',
    deep: 'Your strategy is a set of rules. But markets change. A strategy that works perfectly in a trending market may need adjustment in a choppy sideways market. This does not mean abandoning your strategy. It means having rules for different conditions. In a strong trend: trade pullbacks aggressively with clear direction. In a choppy market: reduce position size, widen stop losses, or simply stay out. In high volatility: tighter position sizing, accept that stop losses may trigger more frequently. Adapting is not breaking your rules. Adapting is applying your rules intelligently to the current environment.',
  },
  {
    id: 4,
    title: 'Emotional control under pressure',
    duration: '~45 sec',
    deep: 'Everything you\'ve learned technically is useless if you cannot control your emotions under pressure. When your portfolio is down 8% and falling — your brain wants to exit. When you\'ve had 3 losing trades in a row — your brain wants to make back the losses with a big trade. When a trade is up 15% and you see it might go to 20% — your brain says hold it even though your target was 15%. These emotional impulses are your biggest opponent. They are stronger than any chart pattern. The antidote is your strategy. When emotions hit — stop. Do not touch anything. Look at your rules. What does your strategy say? Follow the rules. Not your feelings.',
  },
  {
    id: 5,
    title: 'You are now a trader',
    duration: '~45 sec',
    deep: 'When you started EdgeFlow you didn\'t know what a stock was. Now you understand trends, entry timing, discipline, decision making, risk management, and strategy. You have simulated real market conditions across seven levels using real historical data. You have felt the pressure of falling markets, the temptation of overtrading, the cost of poor risk management, and the satisfaction of executing a strategy correctly. This knowledge does not guarantee you will profit in real markets. Nothing does. But you now have a framework that most retail traders never develop. You know what you are doing. You know why you are doing it. And you know what to do when things go wrong. That is the edge. That is EdgeFlow.',
  },
];

export default function Level7Learn() {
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
        <Text style={styles.headerLevel}>LEVEL 7</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>Market Reality</Text>
      <Text style={styles.sub}>This is the real thing.</Text>
      <View style={styles.divider} />

      {/* GOLD ACHIEVEMENT CARD */}
      <View style={styles.goldCard}>
        <Text style={styles.goldIcon}>⭐</Text>
        <Text style={styles.goldText}>This is the final level. Apply everything you've learned.</Text>
      </View>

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
        <Text style={styles.quizHeader}>Final Assessment</Text>
        <TouchableOpacity style={styles.quizCard}>
          <Text style={styles.quizIcon}>📝</Text>
          <View style={styles.quizContent}>
            <Text style={styles.quizTitle}>All Levels Quiz</Text>
            <Text style={styles.quizSub}>7 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cta} onPress={() => router.push('/level7sim')}>
        <Text style={styles.ctaText}>Enter Final Simulation →</Text>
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
  divider: { height: 1, backgroundColor: 'rgba(0,255,136,0.2)', marginBottom: 16 },
  goldCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,215,0,0.06)', borderWidth: 1, borderColor: 'rgba(255,215,0,0.2)', borderRadius: 12, padding: 16, marginBottom: 24 },
  goldIcon: { fontSize: 16, marginRight: 12 },
  goldText: { color: 'rgba(255,215,0,0.8)', fontSize: 13, fontWeight: '500', flex: 1 },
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
  quizHeader: { color: 'rgba(255,215,0,0.8)', fontSize: 14, fontWeight: '600', marginBottom: 12 },
  quizCard: { backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(255,215,0,0.2)', borderRadius: 12, padding: 18, flexDirection: 'row', alignItems: 'center' },
  quizIcon: { fontSize: 20, marginRight: 14 },
  quizContent: { flex: 1 },
  quizTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  quizSub: { color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 },
  quizStart: { color: '#FFD700', fontSize: 13, fontWeight: '600' },
  cta: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 8, borderWidth: 1, borderColor: 'rgba(255,215,0,0.4)' },
  ctaText: { color: '#000000', fontWeight: '700', fontSize: 16 },
});