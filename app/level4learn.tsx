import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'What is overtrading?',
    duration: '~45 sec',
    deep: 'Overtrading means making too many trades. It sounds counterintuitive — shouldn\'t more trades mean more chances to profit? No. Every trade has a cost. Every trade has risk. Every unnecessary trade is a chance to lose money on a setup that wasn\'t good enough. Professional traders are selective. They might take 3-5 trades per week not 30. They wait for high quality setups and ignore the noise. Beginners see movement and want to act. Professionals see movement and ask: is this actually a good setup? Most of the time the honest answer is no. Overtrading is driven by boredom, impatience, and the false belief that more activity equals more profit. It doesn\'t. Inactivity is sometimes the best trade you can make.',
  },
  {
    id: 2,
    title: 'How to evaluate a setup',
    duration: '~45 sec',
    deep: 'Before entering any trade ask yourself three questions. First — is the trend clear? You already know from Level 2 that trading with the trend is essential. If the trend is unclear do not trade. Second — is this a good entry point? From Level 3 you know that late entries destroy profit. Is the price at a pullback or are you chasing? Third — what is the risk vs reward? If the potential profit is smaller than the potential loss this is a bad trade. You should only take trades where the potential reward is at least twice the potential risk. If all three answers are yes — consider the trade. If any answer is no — skip it. There will be better setups.',
  },
  {
    id: 3,
    title: 'The cost of a bad decision',
    duration: '~45 sec',
    deep: 'Every bad trade does two things. It costs you money directly. And it costs you the opportunity to use that money on a good trade later. Imagine you have $10,000. You make 5 bad trades losing $500 each. Now you have $7,500. Even if your next 5 trades are perfect you are starting from a smaller base. Bad decisions compound negatively just like good decisions compound positively. This is why professional traders protect their capital obsessively. They know that staying in the game — preserving their money — is more important than any single trade.',
  },
  {
    id: 4,
    title: 'Selective trading — less is more',
    duration: '~45 sec',
    deep: 'The best traders in the world have this in common: they are patient, selective, and decisive. Patient — they wait for the perfect setup even if it takes days or weeks. Selective — they only trade when all conditions are met. Decisive — when the setup is right they act with full conviction. This is the opposite of how most beginners trade. Beginners are impatient — they need to be in a trade constantly. Unselective — they trade anything that moves. Indecisive — they exit too early or hold too long. In Level 4 you will be given multiple trade opportunities. Some will be good setups. Some will be traps. Your job is to identify which is which and only take the good ones.',
  },
];

export default function Level4Learn() {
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
        <Text style={styles.headerLevel}>LEVEL 4</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>Decision</Text>
      <Text style={styles.sub}>Your choices define your outcome.</Text>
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
            <Text style={styles.quizTitle}>Decision Making Quiz</Text>
            <Text style={styles.quizSub}>4 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cta} onPress={() => router.push('/level4sim')}>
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
