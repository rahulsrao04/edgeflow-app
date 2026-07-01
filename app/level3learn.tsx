import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const reels = [
  {
    id: 1,
    title: 'Why entry timing kills your profit',
    duration: '~45 sec',
    deep: 'Imagine two traders. Both identify the same uptrend. Both buy the same stock. Both sell at the same time. But Trader A bought at $100 during a pullback. Trader B bought at $140 after the price had already moved up 40%. When they both sell at $160 — Trader A made 60%. Trader B made only 14%. Same stock. Same exit. Completely different outcome because of entry timing. This is why entry timing is everything. The price you pay when you enter a trade determines your profit potential before the trade even begins. Entering late means you have already missed most of the move.',
  },
  {
    id: 2,
    title: 'What is a late entry?',
    duration: '~45 sec',
    deep: 'A late entry happens when you buy after a stock has already made most of its move. You see a stock rising — you get excited — you jump in — the stock keeps going briefly — then it reverses and you are left holding a loss. This is called chasing. Chasing is one of the most common and most expensive mistakes beginners make. It is driven by FOMO — fear of missing out. The cure is simple: if you missed the move, you missed it. Let it go. Wait for the next setup. There will always be another opportunity. Entering late is worse than not entering at all because it creates a loss instead of just a missed gain.',
  },
  {
    id: 3,
    title: 'How to spot a good entry point',
    duration: '~45 sec',
    deep: 'A good entry point has three characteristics. First — the overall trend is clear. You know which direction the market is moving. Second — the price has pulled back. In an uptrend, price does not go straight up. It moves up, pulls back slightly, then moves up again. These pullbacks are your entry opportunities. The price is temporarily cheaper before continuing upward. Third — the pullback looks like it is ending. The price is stabilizing or starting to bounce back up. This is your window. Not before the pullback when price is high. Not after when it has already moved up again. During the pullback when price is temporarily lower.',
  },
  {
    id: 4,
    title: 'The cost of waiting too long',
    duration: '~45 sec',
    deep: 'There are two kinds of late. The first is entering after the initial move — you bought at $140 instead of $100. Painful but not fatal. The second is entering right before a reversal — you buy at $190, the trend ends, price drops to $150. Now you are not just late — you are trapped. This is why Level 3 is specifically about discipline. The discipline to not enter when you have already missed the move. The discipline to wait for the next pullback. The discipline to say no to FOMO. Every late entry costs you either reduced profit or an actual loss. Patience at the entry point is as important as patience during the hold.',
  },
];

export default function Level3Learn() {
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
        <Text style={styles.headerLevel}>LEVEL 3</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* TITLE */}
      <Text style={styles.title}>Discipline</Text>
      <Text style={styles.sub}>Don't enter late.</Text>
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
              <TouchableOpacity
                style={[styles.playBtn, isDone && styles.playBtnDone]}
                onPress={() => toggleComplete(reel.id)}
              >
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

      {/* QUIZ */}
      <View style={styles.quizSection}>
        <Text style={styles.quizHeader}>Optional: Test Yourself</Text>
        <TouchableOpacity style={styles.quizCard}>
          <Text style={styles.quizIcon}>📝</Text>
          <View style={styles.quizContent}>
            <Text style={styles.quizTitle}>Entry Timing Quiz</Text>
            <Text style={styles.quizSub}>4 questions</Text>
          </View>
          <Text style={styles.quizStart}>Start →</Text>
        </TouchableOpacity>
      </View>

      {/* CTA */}
      <TouchableOpacity style={styles.cta} onPress={() => router.push('/level3sim')}>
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
