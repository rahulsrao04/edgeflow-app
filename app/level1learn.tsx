import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1, title: 'What is Buy and Hold?', duration: '~35 sec',
    deep: 'Buy and Hold is the simplest trading strategy in existence. You identify a stock with a clear upward trend. You buy it. You hold it. You wait. You sell it later at a higher price. That\'s it. No complex analysis. No constant monitoring. No rapid decisions. Just patience. This strategy works because quality companies tend to grow in value over time. Markets trend upward over long periods despite short-term volatility. The biggest enemy of Buy and Hold is emotion — specifically the panic that comes when the price temporarily drops after you buy. Every uptrend has pullbacks. Short-term drops within a larger upward movement. The Buy and Hold trader sees a pullback and does nothing. They trust the trend. They wait. That patience is the strategy.',
  },
  {
    id: 2, title: 'Why patience beats panic', duration: '~30 sec',
    deep: 'When a stock drops after you buy it — every instinct you have says sell. Cut the loss. Get out. This feeling is so powerful that most beginner traders act on it. They sell during the dip. They lock in a loss. Then they watch the stock recover and go even higher than where they bought it. This happens to almost every beginner. Multiple times. The pattern is identical every time: buy, price dips, panic sell, price recovers, regret. The cure is understanding that dips are normal. In any uptrend the price does not go straight up. It rises, pulls back slightly, rises again, pulls back, rises again. These pullbacks are not signs that the trend is ending. They are normal breathing room in an upward move. Patience means sitting through those pullbacks without acting.',
  },
  {
    id: 3, title: 'Reading an upward trend', duration: '~30 sec',
    deep: 'An upward trend has one simple characteristic: the price makes higher highs and higher lows over time. Higher highs means each new peak is above the previous peak. Higher lows means each pullback stops at a higher level than the previous pullback. Look at a chart and connect the peaks. Are they going up? Connect the valleys — the lowest points between peaks. Are they going up too? If both peaks and valleys are rising — you are looking at an uptrend. This is the market telling you something clearly: buyers are in control, demand exceeds supply, and the general direction is up. In Level 1 the uptrend will be clear. Your job is simple — buy somewhere in this uptrend and hold until you decide to sell.',
  },
];

export default function Level1Learn() {
  const router = useRouter();
  const [completed, setCompleted] = useState<number[]>([]);
  const [openDeep, setOpenDeep] = useState<number | null>(null);

  const toggleComplete = (id: number) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerLabel}>LEVEL 1</Text>
        <Text style={styles.settings}>⚙</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Foundations</Text>
        <Text style={styles.sub}>One decision. Infinite patience.</Text>
        <View style={styles.divider} />

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
          <Text style={styles.progressLabel}>{completed.length} / {reels.length} complete</Text>
        </View>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${(completed.length / reels.length) * 100}%` }]} />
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

        <TouchableOpacity style={styles.quizCard}>
          <View style={styles.quizIcon}><Text>📝</Text></View>
          <View style={styles.quizContent}>
            <Text style={styles.quizTitle}>Level 1 Quiz</Text>
            <Text style={styles.quizSub}>3 questions</Text>
          </View>
          <Text style={styles.quizCta}>Optional →</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cta} onPress={() => router.push('/simulate')}>
          <Text style={styles.ctaText}>Enter Simulation →</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 56, paddingBottom: 8 },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerLabel: { color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: 3 },
  settings: { color: 'rgba(255,255,255,0.25)', fontSize: 18 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 8 },
  title: { color: '#FFFFFF', fontSize: 34, fontWeight: '700', letterSpacing: 0.5 },
  sub: { color: 'rgba(255,255,255,0.45)', fontSize: 15, marginTop: 8 },
  divider: { height: 1, backgroundColor: 'rgba(0,255,136,0.15)', marginTop: 20, marginBottom: 20 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 2 },
  progressBg: { height: 2, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 1, marginBottom: 20 },
  progressFill: { height: 2, backgroundColor: '#00ff88', borderRadius: 1 },
  card: { backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(0,255,136,0.08)', borderRadius: 14, padding: 18, marginBottom: 12 },
  cardDone: { borderColor: 'rgba(0,255,136,0.5)', backgroundColor: 'rgba(0,255,136,0.03)' },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  playBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(0,255,136,0.35)', backgroundColor: 'rgba(0,255,136,0.06)', alignItems: 'center', justifyContent: 'center' },
  playBtnDone: { borderColor: 'rgba(0,255,136,0.7)', backgroundColor: 'rgba(0,255,136,0.12)' },
  playIcon: { color: '#00ff88', fontSize: 14 },
  cardContent: { flex: 1, marginLeft: 16 },
  reelTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  duration: { color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 },
  goDeeper: { color: '#00ff88', fontSize: 11, fontWeight: '500', marginTop: 8 },
  deepBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  deepText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 22 },
  quizCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(255,215,0,0.1)', borderRadius: 14, padding: 18, marginBottom: 16 },
  quizIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,215,0,0.15)', alignItems: 'center', justifyContent: 'center' },
  quizContent: { flex: 1, marginLeft: 16 },
  quizTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  quizSub: { color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 3 },
  quizCta: { color: 'rgba(255,215,0,0.7)', fontSize: 11, fontWeight: '500' },
  cta: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 24 },
  ctaText: { color: '#000000', fontWeight: '700', fontSize: 16 },
});
