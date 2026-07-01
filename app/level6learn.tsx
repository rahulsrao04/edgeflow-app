import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'What is a trading strategy?',
    duration: '~45 sec',
    deep: 'A trading strategy is a set of rules you follow before, during, and after every trade. It removes guesswork. It removes emotion. It removes inconsistency. A strategy answers these questions: What market conditions must exist before I consider a trade? What is my exact entry point? How much of my portfolio am I risking? Where is my stop loss? Where is my target exit? A trader without a strategy is gambling. A trader with a strategy is running a business. Every professional trader has a strategy. They follow it consistently. They track their results. They refine it over time. You have now learned all the components of a strategy across Levels 1-5. Level 6 is where you combine them.',
  },
  {
    id: 2,
    title: 'Building your rules — the checklist approach',
    duration: '~45 sec',
    deep: 'The simplest way to build a strategy is a pre-trade checklist. Before entering any trade you must be able to answer yes to every item on the list. Here is a basic checklist based on everything you have learned: Is there a clear trend? Is the price at a good entry point — a pullback in the trend? Is this a high quality setup or am I just bored and looking for action? Have I decided my position size and stop loss? Is the potential reward at least twice the potential risk? If any answer is no — do not trade. Wait. A checklist stops emotional decisions before they start. It forces you to think before you act.',
  },
  {
    id: 3,
    title: 'Consistency over brilliance',
    duration: '~45 sec',
    deep: 'The biggest misconception in trading is that you need to be brilliant to succeed. You don\'t. You need to be consistent. A strategy that wins 55% of the time with proper risk management will make money over hundreds of trades. A strategy that wins 70% of the time but has no risk management will eventually blow up on the 30% of losers. Consistency means following your rules on every single trade. Not just when you feel like it. Not just when the market looks easy. Every trade. The moment you start making exceptions to your rules — skipping the checklist just this once because the setup looks so obvious — you have stopped following a strategy and started gambling.',
  },
  {
    id: 4,
    title: 'Tracking your trades — the trading journal',
    duration: '~45 sec',
    deep: 'Every professional trader keeps a journal. Not a diary. A record. For every trade: what was the setup, why did I enter, what was my entry price, what was my stop loss, what was my target, what actually happened, what did I do right, what did I do wrong. Over time this journal becomes the most valuable tool you have. It shows you your patterns. Which setups work for you and which don\'t. What time of day you make better decisions. How your emotional state affects your trading. Most beginners skip the journal because it feels like homework. Professional traders treat it as the foundation of improvement. You cannot improve what you do not measure.',
  },
  {
    id: 5,
    title: 'Putting it all together — the EdgeFlow method',
    duration: '~45 sec',
    deep: 'You now have a complete framework. Identify the trend — Level 2. Wait for a pullback entry — Level 3. Be selective about which setups you take — Level 4. Manage your risk with position sizing and stop losses — Level 5. Follow these rules consistently — Level 6. This is the EdgeFlow method. It is not magic. It is not complex. It is disciplined application of simple rules. The traders who consistently make money are not smarter than you. They are more disciplined than you. They follow their system when it is hard. They take the stop loss when it hurts. They skip the trade when it does not meet their criteria even when they desperately want to be in the market.',
  },
];

export default function Level6Learn() {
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
        <Text style={styles.headerLevel}>LEVEL 6</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.title}>Strategy</Text>
      <Text style={styles.sub}>A system beats instinct every time.</Text>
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
            <Text style={styles.quizTitle}>Strategy Building Quiz</Text>
            <Text style={styles.quizSub}>5 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cta} onPress={() => router.push('/level6sim')}>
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
