import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const reels = [
  {
    id: 1, title: 'What is a stock?', duration: '~30 sec',
    deep: 'A stock is a small piece of ownership in a company. When a company wants to raise money it divides itself into millions of tiny pieces called shares or stocks. It sells these pieces to the public. You buy one of those pieces — you now own a tiny fraction of that company. If the company grows and becomes more valuable — your piece becomes more valuable too. If the company struggles — your piece loses value. When you hear someone say "I bought Apple stock" they mean they bought a small ownership stake in Apple Inc. They now benefit when Apple does well and lose when Apple does poorly. That is the fundamental idea behind stocks. Ownership. Participation. Shared outcome.',
  },
  {
    id: 2, title: 'How does price move?', duration: '~35 sec',
    deep: 'Stock prices move because of supply and demand. When more people want to buy a stock than sell it — the price goes up. When more people want to sell than buy — the price goes down. Why do people want to buy? Because they believe the company will be worth more in the future. Why do they sell? Because they need cash, they\'re worried about the future, or they think the price has peaked. News affects this. If a company reports better profits than expected — more people want to buy — price goes up. If a company reports bad news — more people want to sell — price goes down. At its core stock price movement is just human psychology and collective decision making playing out in real time across millions of people.',
  },
  {
    id: 3, title: 'What is profit in trading?', duration: '~30 sec',
    deep: 'Profit in trading is simple. You buy something at a low price. You sell it at a higher price. The difference is your profit. If you buy a stock at $100 and sell it at $130 — your profit is $30 per share or 30%. If you buy at $100 and sell at $80 — your loss is $20 per share or 20%. The goal is always to buy low and sell high. The challenge is knowing when the price is low enough to buy and when it is high enough to sell. That is what all of trading comes down to. Every strategy, every chart, every analysis — it all exists to answer those two questions: when to buy and when to sell.',
  },
  {
    id: 4, title: 'How to read a chart', duration: '~40 sec',
    deep: 'A price chart shows you the history of a stock\'s price over time. The horizontal axis is time — left is older, right is more recent. The vertical axis is price — higher up means higher price. Each candle on the chart represents one period of time. A green candle means the price went up during that period. A red candle means the price went down. The body of the candle shows the opening and closing price. The thin lines above and below (called wicks) show the highest and lowest price reached. When you look at a chart you are looking at the complete history of human decision making about that stock — every buyer and seller, every emotion, every calculation — compressed into a visual pattern.',
  },
  {
    id: 5, title: "What are you actually doing when you trade?", duration: '~35 sec',
    deep: 'When you trade you are making a prediction about the future. You are saying: I believe this stock will be worth more than it is right now at some point in the future. And I am putting money behind that belief. You are competing against millions of other people making the opposite prediction. The people selling to you believe the price will go down or that it won\'t go up enough. One of you is right. The market determines who. This is why trading requires skill, discipline and strategy — not luck. The traders who consistently make money are not smarter than everyone else. They are more disciplined. They follow rules. They manage risk. They control their emotions. That is what EdgeFlow teaches you.',
  },
];

export default function Learn() {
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
        <Text style={styles.headerLabel}>TUTORIAL</Text>
        <Text style={styles.settings}>⚙</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Initiation</Text>
        <Text style={styles.sub}>Learn the language of the market.</Text>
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
            <Text style={styles.quizTitle}>Test Yourself</Text>
            <Text style={styles.quizSub}>5 quick questions</Text>
          </View>
          <Text style={styles.quizCta}>Optional →</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cta} onPress={() => router.push('/level1splash')}>
          <Text style={styles.ctaText}>Enter Level 1 →</Text>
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
  divider: { height: 1, backgroundColor: 'rgba(0,255,136,0.15)', marginTop: 20, marginBottom: 20, shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.08, shadowRadius: 8 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 2 },
  progressBg: { height: 2, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 1, marginBottom: 20 },
  progressFill: { height: 2, backgroundColor: '#00ff88', borderRadius: 1 },
  card: { backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(0,255,136,0.08)', borderRadius: 14, padding: 18, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 2 },
  cardDone: { borderColor: 'rgba(0,255,136,0.5)', backgroundColor: 'rgba(0,255,136,0.03)' },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  playBtn: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(0,255,136,0.35)', backgroundColor: 'rgba(0,255,136,0.06)', alignItems: 'center', justifyContent: 'center', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.1, shadowRadius: 8 },
  playBtnDone: { borderColor: 'rgba(0,255,136,0.7)', backgroundColor: 'rgba(0,255,136,0.12)' },
  playIcon: { color: '#00ff88', fontSize: 14 },
  cardContent: { flex: 1, marginLeft: 16 },
  reelTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  duration: { color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 4 },
  goDeeper: { color: '#00ff88', fontSize: 11, fontWeight: '500', letterSpacing: 0.5, marginTop: 8 },
  deepBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  deepText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 22 },
  quizCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#080808', borderWidth: 1, borderColor: 'rgba(255,215,0,0.1)', borderRadius: 14, padding: 18, marginBottom: 16 },
  quizIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,215,0,0.15)', alignItems: 'center', justifyContent: 'center' },
  quizContent: { flex: 1, marginLeft: 16 },
  quizTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  quizSub: { color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 3 },
  quizCta: { color: 'rgba(255,215,0,0.7)', fontSize: 11, fontWeight: '500' },
  cta: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 24, elevation: 4 },
  ctaText: { color: '#000000', fontWeight: '700', fontSize: 16 },
});
