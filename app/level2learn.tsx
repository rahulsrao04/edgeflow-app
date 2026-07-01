import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'What is a trend?',
    duration: '~45 sec',
    deep: 'A trend is simply the general direction a market is moving. An uptrend means prices are making higher highs and higher lows consistently. A downtrend means lower highs and lower lows. Most beginners lose money by trading against trends — buying when prices are falling, selling when prices are rising. The market has momentum. Identifying direction before entering a trade is the single most important skill in trading. If the trend is up, you want to be buying. If the trend is down, you want to be selling or staying out. Simple. Powerful.',
  },
  {
    id: 2,
    title: 'Uptrend vs Downtrend vs Sideways',
    duration: '~45 sec',
    deep: 'Markets move in three ways. Uptrend: price consistently making new highs. Each pullback is higher than the last. This is where Buy and Hold from Level 1 works best. Downtrend: price consistently making new lows. Each bounce is lower than the last. Fighting this trend by buying is how most beginners lose money. Sideways (Consolidation): price moving within a range, no clear direction. This is the trickiest — the market is undecided. In Level 2 you will learn to identify which phase the market is in before making any decision.',
  },
  {
    id: 3,
    title: 'How to identify a trend on a chart',
    duration: '~45 sec',
    deep: 'Look at the last 10-15 candles on a chart. Ask yourself: are the peaks getting higher or lower? Are the valleys getting higher or lower? Higher peaks and higher valleys = uptrend. Lower peaks and lower valleys = downtrend. Mixed = sideways. You can also draw a simple trend line — connect the low points in an uptrend with a straight line. If price is consistently above that line, the trend is intact. When price breaks below that line, the trend may be changing. This is called a trend break and it matters.',
  },
  {
    id: 4,
    title: 'The cardinal rule — trade with the trend',
    duration: '~45 sec',
    deep: 'Professional traders have a saying: the trend is your friend until it ends. This means stop trying to predict tops and bottoms. Stop trying to be clever. The market will go where it wants to go. Your only job is to identify the direction and go with it. Level 2 simulation will test exactly this — you will see a chart, identify whether it is an uptrend or downtrend, and only take trades in the direction of that trend. Fighting the trend is the number one reason beginners lose money. Don\'t fight it. Flow with it.',
  },
];

export default function Level2Learn() {
  const router = useRouter();
  const [completed, setCompleted] = useState<number[]>([]);
  const [openDeep, setOpenDeep] = useState<number | null>(null);

  const toggleComplete = (id: number) => {
    setCompleted(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerLevel}>LEVEL 2</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* TITLE */}
      <Text style={styles.title}>Pattern Recognition</Text>
      <Text style={styles.sub}>Don't fight the trend.</Text>
      <View style={styles.divider} />

      {/* PROGRESS */}
      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
        <Text style={styles.progressLabel}>{completed.length} / {reels.length} complete</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${(completed.length / reels.length) * 100}%` }]} />
      </View>

      {/* REELS */}
      {reels.map((reel) => {
        const isDone = completed.includes(reel.id);
        const isOpen = openDeep === reel.id;

        return (
          <View key={reel.id} style={[styles.card, isDone && styles.cardDone]}>
            <View style={styles.cardRow}>
              {/* PLAY / CHECK */}
              <TouchableOpacity
                style={[styles.playBtn, isDone && styles.playBtnDone]}
                onPress={() => toggleComplete(reel.id)}
              >
                <Text style={styles.playIcon}>{isDone ? '✓' : '▶'}</Text>
              </TouchableOpacity>

              {/* CONTENT */}
              <View style={styles.cardContent}>
                <Text style={styles.reelTitle}>{reel.title}</Text>
                <Text style={styles.duration}>{reel.duration}</Text>
                <TouchableOpacity onPress={() => setOpenDeep(isOpen ? null : reel.id)}>
                  <Text style={styles.goDeeper}>
                    {isOpen ? 'Close ↑' : 'Go Deeper →'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* GO DEEPER CONTENT */}
            {isOpen && (
              <View style={styles.deepBox}>
                <Text style={styles.deepText}>{reel.deep}</Text>
              </View>
            )}
          </View>
        );
      })}

      {/* QUIZ PLACEHOLDER */}
      <View style={styles.quizSection}>
        <Text style={styles.quizHeader}>Optional: Test Yourself</Text>
        <TouchableOpacity style={styles.quizCard}>
          <Text style={styles.quizIcon}>📝</Text>
          <View style={styles.quizContent}>
            <Text style={styles.quizTitle}>Pattern Recognition Quiz</Text>
            <Text style={styles.quizSub}>3 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={styles.cta}
        onPress={() => router.push('/level2sim')}
      >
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
