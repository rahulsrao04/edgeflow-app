import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  evaluateSimulation,
  buildAnalysisParams,
  type Level4Score,
  type Level4Trade,
} from '../lib/analysisEngine';

function getEntryInsight(score: number) {
  if (score >= 20) return 'Excellent entry timing. You bought near the optimal point.';
  if (score >= 15) return 'Good entry. You were close to the ideal buy point.';
  if (score >= 8) return 'You entered a bit late. Try to buy earlier in the trend.';
  return 'Late entry significantly reduced your profit. Buy earlier next time.';
}

function getExitInsight(score: number) {
  if (score >= 20) return 'Perfect exit. You captured most of the move.';
  if (score >= 15) return 'Good exit. You left a little on the table but solid.';
  if (score >= 8) return 'You sold too early. The trend continued after you exited.';
  return 'You left significant profit behind. Hold longer next time.';
}

function getPatienceInsight(score: number) {
  if (score >= 20) return 'Excellent discipline. You held through the volatility.';
  if (score >= 10) return 'Decent patience. A few unnecessary moves but overall controlled.';
  return 'You panic sold during normal market movement. Stay calm next time.';
}

export default function Level4Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showDetail, setShowDetail] = useState(false);

  const trades: Level4Trade[] = JSON.parse(params.trades as string ?? '[]');
  const finalPortfolio = parseFloat(params.finalPortfolio as string ?? '10000');
  const tradedDuringSideways = params.tradedDuringSideways === 'true';

  const simInput = {
    level: 4,
    trades: params.trades as string,
    finalPortfolio,
    tradedDuringSideways,
  };
  const { total, passed, score, tier, breakdown } = evaluateSimulation(simInput);
  const s = score as Level4Score;
  const totalProfit = ((finalPortfolio - 10000) / 10000 * 100).toFixed(1);

  const openAnalysis = () => {
    router.push({ pathname: '/analysis', params: buildAnalysisParams(simInput) });
  };

  const tradesRow = trades.length === 1
    ? 'One decisive trade. Exactly right. ✓'
    : trades.length === 2
      ? 'Two trades. Good selectivity.'
      : 'You traded every window. Were they all worthy?';

  const qualityRow = s.decisionScore >= 20
    ? 'Every entry was justified by the setup. ✓'
    : s.decisionScore >= 12
      ? 'Some entries were strong. Others were questionable.'
      : 'You entered without clear setups. This is overtrading. ✗';

  const sidewaysRow = tradedDuringSideways
    ? 'You traded during consolidation. Sideways markets are traps. ✗'
    : 'You correctly avoided the consolidation phase. ✓';

  const greenInsight = total >= 65
    ? 'You make decisions like a trader. Not a gambler.'
    : tradedDuringSideways
      ? 'When the market has no direction, neither should you.'
      : 'More trades is not more profit. Less is more.';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.title}>SIMULATION{'\n'}COMPLETE</Text>
      <Text style={styles.session}>SESSION ID: EF-{Math.floor(Math.random() * 999)}-DECISION</Text>

      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreLabel}>EDGE SCORE</Text>
      </View>

      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      <View style={[styles.statusBadge, { borderColor: passed ? '#00ff88' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#00ff88' : '#ff4444' }]}>
          {passed ? '✓ LEVEL 4 PASSED' : '✗ MINIMUM SCORE 65 — RETRY'}
        </Text>
      </View>

      {/* TRADE SUMMARY */}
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
          <Text style={styles.rowLabel}>TOTAL P&L</Text>
          <Text style={[styles.rowValue, { color: parseFloat(totalProfit) >= 0 ? '#00ff88' : '#ff4444' }]}>
            {parseFloat(totalProfit) >= 0 ? '+' : ''}{totalProfit}%
          </Text>
        </View>
      </View>

      {/* SCORE BREAKDOWN */}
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

      {/* DECISION ANALYSIS */}
      <View style={styles.box}>
        <Text style={styles.sectionHeader}>DECISION ANALYSIS</Text>
        {[
          { dot: trades.length <= 2 ? '#00ff88' : '#FFD700', text: tradesRow },
          { dot: s.decisionScore >= 18 ? '#00ff88' : s.decisionScore >= 10 ? '#FFD700' : '#ff4444', text: qualityRow },
          { dot: tradedDuringSideways ? '#ff4444' : '#00ff88', text: sidewaysRow },
        ].map((item, i) => (
          <View key={i} style={styles.trendRow}>
            <View style={[styles.dot, { backgroundColor: item.dot }]} />
            <Text style={styles.trendText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* INSIGHTS */}
      <View style={styles.box}>
        <Text style={styles.sectionHeader}>DECISION INSIGHTS</Text>
        <Text style={styles.insightText}>📍 Selectivity: {s.selectivityScore}/40</Text>
        <Text style={styles.insightText}>🎯 Decision quality: {s.decisionScore}/25</Text>
        <Text style={styles.insightText}>🧘 {s.tradedB ? 'Traded sideways window ✗' : 'Skipped sideways trap ✓'}</Text>
        {!showDetail ? (
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.learnMore}>LEARN MORE →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>WHAT HAPPENED</Text>
            <Text style={styles.detailText}>
              You made {trades.length} trade{trades.length !== 1 ? 's' : ''} out of 3 available windows.
              {tradedDuringSideways ? ' One of those trades was during a sideways consolidation phase.' : ' You avoided the sideways phase.'}
            </Text>
            <Text style={styles.detailLabel}>WHY IT MATTERS</Text>
            <Text style={styles.detailText}>
              Trading during consolidation is one of the most common mistakes. The market has no direction. Your edge disappears. Every entry becomes a coin flip.
            </Text>
            <Text style={styles.detailLabel}>WHAT TO DO INSTEAD</Text>
            <Text style={styles.detailText}>
              When the market is sideways, do nothing. Wait for a clear breakout in either direction. Then trade with conviction.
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
          <Text style={styles.primaryBtnText}>CONTINUE TO LEVEL 5 →</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/level4sim')}>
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