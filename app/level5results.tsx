import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  evaluateSimulation,
  buildAnalysisParams,
  type Level5Score,
  type Level5Trade,
} from '../lib/analysisEngine';

export default function Level5Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showDetail, setShowDetail] = useState(false);

  const trades: Level5Trade[] = JSON.parse(params.trades as string ?? '[]');
  const finalPortfolio = parseFloat(params.finalPortfolio as string ?? '10000');
  const positionChoice = params.positionChoice as string ?? 'Moderate';
  const stopChoice = params.stopChoice as string ?? 'None';

  const simInput = {
    level: 5,
    trades: params.trades as string,
    finalPortfolio,
    positionChoice,
    stopChoice,
  };
  const { total, passed, score, tier, breakdown } = evaluateSimulation(simInput);
  const s = score as Level5Score;

  const totalProfit = ((finalPortfolio - 10000) / 10000 * 100).toFixed(1);
  const portfolioRatio = s.portfolioRatio;
  const usedStopLoss = s.usedStopLoss;

  const openAnalysis = () => {
    router.push({ pathname: '/analysis', params: buildAnalysisParams(simInput) });
  };

  const posRow = positionChoice === 'Conservative'
    ? { dot: '#00ff88', text: 'Conservative sizing. Your capital was protected. ✓' }
    : positionChoice === 'Moderate'
      ? { dot: '#FFD700', text: 'Moderate sizing. Acceptable risk level.' }
      : { dot: '#ff4444', text: 'Aggressive sizing exposed you to large losses. ✗' };

  const stopRow = stopChoice !== 'None'
    ? { dot: '#00ff88', text: 'You used a stop loss. You controlled your downside. ✓' }
    : portfolioRatio >= 0.90
      ? { dot: '#FFD700', text: 'You survived without a stop loss. You were lucky. Don\'t rely on luck.' }
      : { dot: '#ff4444', text: 'No stop loss cost you significantly. Never trade without one. ✗' };

  const survivalRow = portfolioRatio >= 0.90
    ? { dot: '#00ff88', text: 'Capital preserved. Excellent risk management. ✓' }
    : portfolioRatio >= 0.70
      ? { dot: '#FFD700', text: 'Moderate loss. Acceptable but improvable.' }
      : { dot: '#ff4444', text: 'Significant loss. Risk management failures caused this. ✗' };

  const greenInsight = total >= 65
    ? 'You understand risk. Most traders learn this lesson the hard way.'
    : total >= 40
      ? 'You managed risk but there\'s room to improve. Tighten your controls.'
      : 'You felt what poor risk management does. Remember this. It will save you.';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.title}>SIMULATION{'\n'}COMPLETE</Text>
      <Text style={styles.session}>SESSION ID: EF-{Math.floor(Math.random() * 999)}-RISK</Text>

      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreLabel}>EDGE SCORE</Text>
      </View>

      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      <View style={[styles.statusBadge, { borderColor: passed ? '#00ff88' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#00ff88' : '#ff4444' }]}>
          {passed ? '✓ LEVEL 5 PASSED' : '✗ MINIMUM SCORE 65 — RETRY'}
        </Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionHeader}>TRADE SUMMARY</Text>
        {trades.map((t, i) => (
          <View key={i}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Trade {i + 1}</Text>
              <Text style={[styles.rowValue, { color: t.profit >= 0 ? '#00ff88' : '#ff4444' }]}>
                {t.profit >= 0 ? '+' : ''}{t.profit.toFixed(1)}%
              </Text>
            </View>
            {i < trades.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>PORTFOLIO</Text>
          <Text style={[styles.rowValue, { color: portfolioRatio >= 1 ? '#00ff88' : '#ff4444' }]}>
            ${finalPortfolio.toFixed(0)} ({parseFloat(totalProfit) >= 0 ? '+' : ''}{totalProfit}%)
          </Text>
        </View>
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionHeader}>SCORE BREAKDOWN</Text>
        {breakdown.map((item, i) => (
          <View key={i} style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>{item.label}</Text>
            <View style={styles.breakdownBar}>
              <View style={[styles.breakdownFill, { width: `${(item.score / item.max) * 100}%` }]} />
            </View>
            <Text style={styles.breakdownScore}>{item.score}/{item.max}</Text>
          </View>
        ))}
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionHeader}>RISK ANALYSIS</Text>
        {[posRow, stopRow, survivalRow].map((item, i) => (
          <View key={i} style={styles.trendRow}>
            <View style={[styles.dot, { backgroundColor: item.dot }]} />
            <Text style={styles.trendText}>{item.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionHeader}>DECISION INSIGHTS</Text>
        <Text style={styles.insightText}>
          📍 Position: {positionChoice} — {s.positionScore >= 20 ? 'excellent choice' : s.positionScore >= 15 ? 'acceptable' : 'too aggressive for this market'}
        </Text>
        <Text style={styles.insightText}>
          🛡 Stop Loss: {stopChoice} — {s.stopScore >= 20 ? 'well protected' : s.stopScore >= 15 ? 'decent protection' : 'insufficient protection'}
        </Text>
        <Text style={styles.insightText}>
          💼 Capital: {portfolioRatio >= 0.90 ? 'preserved effectively' : portfolioRatio >= 0.70 ? 'moderate damage' : 'significant damage — risk management needed'}
        </Text>
        {!showDetail ? (
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.learnMore}>LEARN MORE →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>WHAT HAPPENED</Text>
            <Text style={styles.detailText}>
              META fell 73% during this period. {positionChoice === 'Aggressive' ? 'Your aggressive position sizing amplified losses significantly.' : 'Your position sizing helped limit the damage.'}
              {stopChoice === 'None' ? ' Without a stop loss you had no automatic protection.' : ' Your stop loss provided a safety net.'}
            </Text>
            <Text style={styles.detailLabel}>WHY IT MATTERS</Text>
            <Text style={styles.detailText}>
              In a bear market even good strategies lose money. The difference between surviving and being wiped out is position sizing and stop losses. Small controlled losses keep you in the game.
            </Text>
            <Text style={styles.detailLabel}>WHAT TO DO INSTEAD</Text>
            <Text style={styles.detailText}>
              Never risk more than 10-15% of your portfolio on a single trade in a volatile market. Always set a stop loss before entering. Know your maximum loss before you begin.
            </Text>
            <TouchableOpacity onPress={() => setShowDetail(false)}>
              <Text style={styles.learnMore}>CLOSE ↑</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Text style={styles.greenInsight}>{greenInsight}</Text>

      <TouchableOpacity style={styles.analysisBtn} onPress={openAnalysis}>
        <Text style={styles.analysisBtnText}>See Full Analysis →</Text>
      </TouchableOpacity>

      {passed ? (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/home')}>
          <Text style={styles.primaryBtnText}>CONTINUE TO LEVEL 6 →</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/level5sim')}>
          <Text style={styles.primaryBtnText}>REDO SIMULATION →</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/home')}>
        <Text style={styles.secondaryBtnText}>BACK TO HOME</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 48 },
  title: { color: '#FFFFFF', fontSize: 36, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  session: { color: '#444444', fontSize: 11, letterSpacing: 2, marginBottom: 32 },
  scoreCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 3, borderColor: '#00ff88', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 16 },
  scoreNum: { color: '#FFFFFF', fontSize: 48, fontWeight: '700' },
  scoreLabel: { color: '#888888', fontSize: 11, letterSpacing: 2 },
  tier: { color: 'rgba(255,255,255,0.5)', fontSize: 14, textAlign: 'center', marginBottom: 20, fontStyle: 'italic' },
  statusBadge: { borderWidth: 1, borderRadius: 8, padding: 12, alignItems: 'center', marginBottom: 24 },
  statusText: { fontSize: 13, letterSpacing: 2, fontWeight: '700' },
  box: { borderWidth: 1, borderColor: '#1A1A1A', borderRadius: 8, padding: 20, marginBottom: 16 },
  sectionHeader: { color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: 2, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  rowLabel: { color: '#888888', fontSize: 13 },
  rowValue: { fontSize: 16, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#1A1A1A' },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  breakdownLabel: { color: '#888888', fontSize: 12, width: 120 },
  breakdownBar: { flex: 1, height: 3, backgroundColor: '#1A1A1A', borderRadius: 2, marginHorizontal: 8 },
  breakdownFill: { height: 3, backgroundColor: '#00ff88', borderRadius: 2 },
  breakdownScore: { color: '#FFFFFF', fontSize: 12, fontWeight: '700', width: 32, textAlign: 'right' },
  trendRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 12, marginTop: 4 },
  trendText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, flex: 1, lineHeight: 20 },
  insightText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 22, marginBottom: 12 },
  learnMore: { color: '#00ff88', fontSize: 13, letterSpacing: 2, fontWeight: '700', marginTop: 8 },
  detailBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#1A1A1A' },
  detailLabel: { color: '#00ff88', fontSize: 10, letterSpacing: 2, marginTop: 16, marginBottom: 6 },
  detailText: { color: '#888888', fontSize: 14, lineHeight: 20 },
  greenInsight: { color: '#00ff88', fontSize: 15, textAlign: 'center', fontStyle: 'italic', marginVertical: 24, paddingHorizontal: 16 },
  primaryBtn: { backgroundColor: '#00ff88', borderRadius: 8, padding: 20, alignItems: 'center', marginBottom: 12 },
  primaryBtnText: { color: '#000000', fontWeight: '700', fontSize: 16, letterSpacing: 2 },
  secondaryBtn: { borderWidth: 1, borderColor: '#333333', borderRadius: 8, padding: 20, alignItems: 'center', marginBottom: 40 },
  secondaryBtnText: { color: '#888888', fontSize: 14, letterSpacing: 2 },
  analysisBtn: { borderWidth: 1, borderColor: 'rgba(0,255,136,0.35)', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 16 },
  analysisBtnText: { color: '#00ff88', fontSize: 14, fontWeight: '600' },
});