import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  evaluateSimulation,
  buildAnalysisParams,
  type Level7Score,
  type Level7Trade,
} from '../lib/analysisEngine';

function getPersonality(trades: Level7Trade[], total: number) {
  const avgPatience = trades.reduce((s, t) => s + (t.sellIndex - t.buyIndex), 0) / (trades.length || 1);
  const avgChecklistTime = trades.reduce((s, t) => s + (t.checklistTime || 0), 0) / (trades.length || 1);
  const avgPosition = trades.reduce((s, t) => s + t.positionPct, 0) / (trades.length || 1);
  const profitCount = trades.filter(t => t.profit > 0).length;
  const improvementFactor = total > 65 ? 1 : 0;

  if (avgPatience > 8 && profitCount >= trades.length * 0.7) return {
    icon: '🎯', name: 'The Patient Hunter',
    desc: 'You wait for the perfect setup. When you strike, it counts.',
  };
  if (avgChecklistTime >= 5 && trades.every(t => !t.heldPastTarget)) return {
    icon: '⚡', name: 'The Disciplined Executor',
    desc: 'You follow your system without exception. That\'s rare.',
  };
  if (avgPosition <= 0.15) return {
    icon: '🛡️', name: 'The Risk Manager',
    desc: 'You protect your capital first. Profits follow.',
  };
  if (trades.filter(t => t.condition?.includes('TRENDING')).length >= trades.length * 0.7) return {
    icon: '📈', name: 'The Trend Reader',
    desc: 'You read the market\'s direction before most people see it.',
  };
  if (improvementFactor && total > 70) return {
    icon: '🔄', name: 'The Quick Learner',
    desc: 'You adapt fast. Each mistake made you sharper.',
  };
  return {
    icon: '⚖️', name: 'The Balanced Trader',
    desc: 'No single weakness. No single edge. Pure consistency.',
  };
}

export default function Level7Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showDetail, setShowDetail] = useState(false);

  const trades: Level7Trade[] = JSON.parse(params.trades as string ?? '[]');
  const finalPortfolio = parseFloat(params.finalPortfolio as string ?? '10000');
  const trendCorrect = params.trendCorrect === 'true';
  const totalProfit = ((finalPortfolio - 10000) / 10000 * 100).toFixed(1);

  const simInput = {
    level: 7,
    trades: params.trades as string,
    finalPortfolio,
    trendCorrect,
  };
  const { total, passed, score, tier, breakdown } = evaluateSimulation(simInput);
  const s = score as Level7Score;
  const portfolioRatio = s.portfolioRatio;

  const avgChecklistTime = trades.reduce((sum, t) => sum + (t.checklistTime || 0), 0) / (trades.length || 1);
  const usedStopWell = trades.every((t) => !t.stopTriggered || t.profit > -8);
  const adaptedToConditions =
    trades.filter((t) => t.positionPct <= 0.25 && t.condition?.includes('CHOPPY')).length > 0 ||
    trades.filter((t) => t.positionPct >= 0.25 && t.condition?.includes('TRENDING')).length > 0;

  const openAnalysis = () => {
    router.push({ pathname: '/analysis', params: buildAnalysisParams(simInput) });
  };

  const personality = getPersonality(trades, total);

  const trendRow = { dot: trendCorrect ? '#00ff88' : '#ff4444', text: trendCorrect ? 'Correctly identified initial downtrend. ✓' : 'Misidentified initial market direction. ✗' };
  const checklistRow = { dot: avgChecklistTime >= 5 ? '#00ff88' : '#FFD700', text: avgChecklistTime >= 5 ? 'Strategy checklist completed thoughtfully on every trade. ✓' : 'Checklist was rushed. Slow down and think.' };
  const riskRow = { dot: usedStopWell ? '#00ff88' : '#FFD700', text: usedStopWell ? 'Risk management applied correctly throughout. ✓' : 'Some risk management gaps detected.' };
  const adaptRow = { dot: adaptedToConditions ? '#00ff88' : '#ff4444', text: adaptedToConditions ? 'You adapted position sizing to market conditions. ✓' : 'You did not adjust strategy for different conditions. ✗' };

  const greenInsight = total >= 80
    ? 'The market is ready. So are you.'
    : total >= 60
      ? 'You have the foundation. Consistency will sharpen your edge.'
      : 'The learning never stops. Return when you\'re ready.';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.title}>SIMULATION{'\n'}COMPLETE</Text>
      <Text style={styles.session}>SESSION ID: EF-{Math.floor(Math.random() * 999)}-FINAL</Text>

      {/* GOLD SCORE CIRCLE */}
      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreLabel}>EDGE SCORE</Text>
      </View>

      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      <View style={[styles.statusBadge, { borderColor: passed ? '#FFD700' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#FFD700' : '#ff4444' }]}>
          {passed ? '⭐ LEVEL 7 COMPLETE — EDGEFLOW MASTERED' : '✗ MINIMUM SCORE 65 — RETRY'}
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
          <Text style={styles.rowLabel}>FINAL PORTFOLIO</Text>
          <Text style={[styles.rowValue, { color: portfolioRatio >= 1 ? '#00ff88' : '#ff4444' }]}>
            ${finalPortfolio.toFixed(0)}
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

      {/* FULL ANALYSIS */}
      <View style={styles.box}>
        <Text style={[styles.sectionHeader, { color: 'rgba(255,215,0,0.6)' }]}>FULL ANALYSIS</Text>
        {[trendRow, checklistRow, riskRow, adaptRow].map((item, i) => (
          <View key={i} style={styles.trendRow}>
            <View style={[styles.dot, { backgroundColor: item.dot }]} />
            <Text style={styles.trendText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* DECISION INSIGHTS */}
      <View style={styles.box}>
        <Text style={styles.sectionHeader}>FINAL INSIGHTS</Text>
        <Text style={styles.insightText}>📋 Avg checklist time: {avgChecklistTime.toFixed(0)}s</Text>
        <Text style={styles.insightText}>🎯 Trend awareness: {s.trendScore}/25</Text>
        <Text style={styles.insightText}>💼 Portfolio: {parseFloat(totalProfit) >= 0 ? '+' : ''}{totalProfit}%</Text>
        {!showDetail ? (
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.learnMore}>LEARN MORE →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>YOUR LEVEL 7 PERFORMANCE</Text>
            <Text style={styles.detailText}>
              You traded a dataset containing all market conditions — downtrend, recovery, sideways, and uptrend. This is the closest simulation to real market experience in the entire app. {total >= 65 ? 'You handled it well.' : 'There were areas where your discipline broke down.'}
            </Text>
            <Text style={styles.detailLabel}>THE MOST IMPORTANT LESSON</Text>
            <Text style={styles.detailText}>
              {avgChecklistTime < 3 ? 'Speed is not a virtue in trading. Your rushed checklist shows you\'re still making emotional decisions. Slow down.' : 'You took time with your decisions. That discipline will serve you in real markets.'}
            </Text>
            <TouchableOpacity onPress={() => setShowDetail(false)}>
              <Text style={styles.learnMore}>CLOSE ↑</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* TRADING PERSONALITY CARD */}
      <View style={styles.personalityCard}>
        <Text style={styles.personalityIcon}>{personality.icon}</Text>
        <Text style={styles.personalityName}>{personality.name}</Text>
        <Text style={styles.personalityDesc}>{personality.desc}</Text>
        <TouchableOpacity style={styles.shareBtn}>
          <Text style={styles.shareBtnText}>Share your type →</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.greenInsight}>{greenInsight}</Text>

      <TouchableOpacity style={styles.analysisBtn} onPress={openAnalysis}>
        <Text style={styles.analysisBtnText}>See Full Analysis →</Text>
      </TouchableOpacity>

      {passed ? (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/home')}>
          <Text style={styles.primaryBtnText}>RETURN TO HOME ✓</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/level7sim')}>
          <Text style={styles.primaryBtnText}>REDO FINAL SIMULATION →</Text>
        </TouchableOpacity>
      )}

      {/* FINAL MESSAGE */}
      <View style={styles.finalMessage}>
        <Text style={styles.finalText}>The market is waiting.</Text>
        <Text style={styles.finalBrand}>edgeflow.app</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { padding: 24, paddingTop: 60, paddingBottom: 60 },
  title: { color: '#FFFFFF', fontSize: 36, fontWeight: '700', letterSpacing: 2, marginBottom: 8 },
  session: { color: '#444444', fontSize: 11, letterSpacing: 2, marginBottom: 32 },
  scoreCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 3, borderColor: '#FFD700', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 16 },
  scoreNum: { color: '#FFFFFF', fontSize: 48, fontWeight: '700' },
  scoreLabel: { color: '#888888', fontSize: 11, letterSpacing: 2 },
  tier: { color: 'rgba(255,255,255,0.5)', fontSize: 14, textAlign: 'center', marginBottom: 20, fontStyle: 'italic' },
  statusBadge: { borderWidth: 1, borderRadius: 8, padding: 12, alignItems: 'center', marginBottom: 24 },
  statusText: { fontSize: 12, letterSpacing: 1, fontWeight: '700', textAlign: 'center' },
  box: { borderWidth: 1, borderColor: '#1A1A1A', borderRadius: 8, padding: 20, marginBottom: 16 },
  sectionHeader: { color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: 2, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  rowLabel: { color: '#888888', fontSize: 13 },
  rowValue: { fontSize: 16, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#1A1A1A' },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  breakdownLabel: { color: '#888888', fontSize: 12, width: 130 },
  breakdownBar: { flex: 1, height: 3, backgroundColor: '#1A1A1A', borderRadius: 2, marginHorizontal: 8 },
  breakdownFill: { height: 3, backgroundColor: '#FFD700', borderRadius: 2 },
  breakdownScore: { color: '#FFFFFF', fontSize: 12, fontWeight: '700', width: 32, textAlign: 'right' },
  trendRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 12, marginTop: 4 },
  trendText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, flex: 1, lineHeight: 20 },
  insightText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 22, marginBottom: 12 },
  learnMore: { color: '#00ff88', fontSize: 13, letterSpacing: 2, fontWeight: '700', marginTop: 8 },
  detailBox: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#1A1A1A' },
  detailLabel: { color: '#FFD700', fontSize: 10, letterSpacing: 2, marginTop: 16, marginBottom: 6 },
  detailText: { color: '#888888', fontSize: 14, lineHeight: 20 },
  personalityCard: { backgroundColor: 'rgba(255,215,0,0.06)', borderWidth: 1, borderColor: 'rgba(255,215,0,0.25)', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 24 },
  personalityIcon: { fontSize: 28, marginBottom: 12 },
  personalityName: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  personalityDesc: { color: 'rgba(255,255,255,0.6)', fontSize: 14, textAlign: 'center', marginBottom: 16, lineHeight: 20 },
  shareBtn: { borderWidth: 1, borderColor: 'rgba(255,215,0,0.4)', borderRadius: 8, paddingHorizontal: 20, paddingVertical: 10 },
  shareBtnText: { color: '#FFD700', fontSize: 12, fontWeight: '600' },
  greenInsight: { color: '#00ff88', fontSize: 15, textAlign: 'center', fontStyle: 'italic', marginVertical: 24, paddingHorizontal: 16 },
  primaryBtn: { backgroundColor: '#FFD700', borderRadius: 8, padding: 20, alignItems: 'center', marginBottom: 32 },
  primaryBtnText: { color: '#000000', fontWeight: '700', fontSize: 16, letterSpacing: 2 },
  finalMessage: { alignItems: 'center', marginTop: 8 },
  finalText: { color: 'rgba(255,255,255,0.4)', fontSize: 16, marginBottom: 8 },
  finalBrand: { color: '#00ff88', fontSize: 12, letterSpacing: 2 },
  analysisBtn: { borderWidth: 1, borderColor: 'rgba(255,215,0,0.4)', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 16 },
  analysisBtnText: { color: '#FFD700', fontSize: 14, fontWeight: '600' },
});