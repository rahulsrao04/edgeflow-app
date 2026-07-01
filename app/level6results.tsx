import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  evaluateSimulation,
  buildAnalysisParams,
  type Level6Score,
  type Level6Trade,
} from '../lib/analysisEngine';

export default function Level6Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showDetail, setShowDetail] = useState(false);

  const trades: Level6Trade[] = JSON.parse(params.trades as string ?? '[]');
  const finalPortfolio = parseFloat(params.finalPortfolio as string ?? '10000');
  const totalProfit = ((finalPortfolio - 10000) / 10000 * 100).toFixed(1);

  const simInput = { level: 6, trades: params.trades as string, finalPortfolio };
  const { total, passed, score, tier, breakdown } = evaluateSimulation(simInput);
  const s = score as Level6Score;

  const avgChecklistTime = trades.length > 0
    ? trades.reduce((sum, t) => sum + (t.checklistTime ?? 0), 0) / trades.length
    : 0;

  const openAnalysis = () => {
    router.push({ pathname: '/analysis', params: buildAnalysisParams(simInput) });
  };

  const checklistRow = avgChecklistTime >= 5
    ? { dot: '#00ff88', text: 'You completed the strategy checklist thoughtfully. You traded with a plan. ✓' }
    : avgChecklistTime >= 3
      ? { dot: '#FFD700', text: 'You completed the checklist but rushed it. Slow down. A plan only works if you think.' }
      : { dot: '#ff4444', text: 'You bypassed strategy steps. Following your rules is not optional. ✗' };

  const targetRow = trades.every(t => !t.heldPastTarget)
    ? { dot: '#00ff88', text: 'You hit your target and exited. Plan followed. ✓' }
    : trades.some(t => t.heldPastTarget && t.profit > 0)
      ? { dot: '#FFD700', text: 'You held past target and won. Fortunate but undisciplined.' }
      : { dot: '#ff4444', text: 'You held past your target and the market took it back. Follow your plan. ✗' };

  const strategyRow = total >= 80
    ? { dot: '#00ff88', text: 'Complete strategy execution. You traded like a professional. ✓' }
    : total >= 55
      ? { dot: '#FFD700', text: 'Partial strategy execution. Consistency is the goal.' }
      : { dot: '#ff4444', text: 'You traded on instinct not strategy. The system exists for a reason. ✗' };

  const greenInsight = total >= 75
    ? 'You have a system. Protect it. Trust it.'
    : total >= 50
      ? 'The system works when you follow it completely. Not partially.'
      : 'Instinct loses to systems over time. Build the habit.';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>SIMULATION{'\n'}COMPLETE</Text>
      <Text style={styles.session}>SESSION ID: EF-{Math.floor(Math.random() * 999)}-STRATEGY</Text>

      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreLabel}>EDGE SCORE</Text>
      </View>

      <Text style={styles.tier}>{getTier(total)}</Text>

      <View style={[styles.statusBadge, { borderColor: passed ? '#00ff88' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#00ff88' : '#ff4444' }]}>
          {passed ? '✓ LEVEL 6 PASSED' : '✗ MINIMUM SCORE 65 — RETRY'}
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
          <Text style={styles.rowLabel}>TOTAL P&L</Text>
          <Text style={[styles.rowValue, { color: parseFloat(totalProfit) >= 0 ? '#00ff88' : '#ff4444' }]}>
            {parseFloat(totalProfit) >= 0 ? '+' : ''}{totalProfit}%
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
        <Text style={styles.sectionHeader}>STRATEGY ANALYSIS</Text>
        {[checklistRow, targetRow, strategyRow].map((item, i) => (
          <View key={i} style={styles.trendRow}>
            <View style={[styles.dot, { backgroundColor: item.dot }]} />
            <Text style={styles.trendText}>{item.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.box}>
        <Text style={styles.sectionHeader}>DECISION INSIGHTS</Text>
        <Text style={styles.insightText}>📋 Checklist time avg: {avgChecklistTime.toFixed(0)}s — {avgChecklistTime >= 5 ? 'thoughtful' : 'rushed'}</Text>
        <Text style={styles.insightText}>🎯 Target discipline: {trades.filter(t => !t.heldPastTarget).length}/{trades.length} trades exited at plan</Text>
        <Text style={styles.insightText}>💰 Portfolio: ${finalPortfolio.toFixed(0)} ({parseFloat(totalProfit) >= 0 ? '+' : ''}{totalProfit}%)</Text>
        {!showDetail ? (
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.learnMore}>LEARN MORE →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>WHAT HAPPENED</Text>
            <Text style={styles.detailText}>
              {avgChecklistTime >= 5 ? 'You took time with your strategy checklist — this is exactly right.' : 'You rushed through your pre-trade checklist. Speed here is not a virtue.'}
              {trades.some(t => t.heldPastTarget) ? ' You also held past your profit target — greed overrode the plan.' : ' You respected your profit targets throughout.'}
            </Text>
            <Text style={styles.detailLabel}>WHY IT MATTERS</Text>
            <Text style={styles.detailText}>
              A strategy only protects you if you follow it completely. Partial compliance gives you partial results. The checklist, the stop loss, and the profit target are all equally important parts of the system.
            </Text>
            <Text style={styles.detailLabel}>WHAT TO DO INSTEAD</Text>
            <Text style={styles.detailText}>
              Take 5-10 seconds on each checklist item. Think about it genuinely. Set your target before you enter. Exit when it hits. That is the entire system. Simple. Consistent. Profitable over time.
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
          <Text style={styles.primaryBtnText}>CONTINUE TO LEVEL 7 →</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/level6sim')}>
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
  breakdownLabel: { color: '#888888', fontSize: 12, width: 130 },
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