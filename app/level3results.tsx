import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  evaluateSimulation,
  buildAnalysisParams,
  type Level3Score,
} from '../lib/analysisEngine';

function getEntryAnalysis(buyIndex: number) {
  if (buyIndex >= 12 && buyIndex <= 16) return { dot: '#00ff88', text: 'Perfect timing. You waited for the trend to reverse. ✓' };
  if (buyIndex >= 17 && buyIndex <= 22) return { dot: '#00ff88', text: 'Good entry. You caught the uptrend early.' };
  if (buyIndex < 12) return { dot: '#ff4444', text: 'You entered during the downtrend. This cost you significantly. ✗' };
  return { dot: '#ff4444', text: 'You entered too late in the recovery. Most of the move was gone.' };
}

function getDisciplineAnalysis(buyIndex: number, attemptedEarly: boolean) {
  if (buyIndex > 12 && !attemptedEarly) return { dot: '#00ff88', text: 'Excellent discipline. You resisted the falling market. ✓' };
  if (attemptedEarly && buyIndex > 12) return { dot: '#FFD700', text: 'Good control. You felt the urge but stopped yourself.' };
  return { dot: '#ff4444', text: 'You chased a falling stock. This is FOMO. Avoid it. ✗' };
}

function getPatienceAnalysis(patienceScore: number) {
  if (patienceScore >= 20) return { dot: '#00ff88', text: 'Excellent discipline. You held through the volatility.' };
  if (patienceScore >= 10) return { dot: '#FFD700', text: 'Decent patience. A few unnecessary moves but overall controlled.' };
  return { dot: '#ff4444', text: 'You panic sold during normal market movement. Stay calm next time.' };
}

function getGreenInsight(buyIndex: number, total: number) {
  if (total >= 65) return 'You have discipline. Most traders don\'t.';
  if (buyIndex < 12) return 'The market punishes impatience. Remember this feeling.';
  return 'You were safe but slow. Work on spotting reversals earlier.';
}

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
  return 'You panic sold during normal market movement. Volatility is normal — stay calm.';
}

export default function Level3Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showDetail, setShowDetail] = useState(false);

  const buyPrice = parseFloat(params.buyPrice as string ?? '150');
  const sellPrice = parseFloat(params.sellPrice as string ?? '190');
  const buyIndex = parseInt(params.buyIndex as string ?? '10');
  const sellIndex = parseInt(params.sellIndex as string ?? '24');
  const finalPortfolio = parseFloat(params.finalPortfolio as string ?? '10000');
  const attemptedEarly = params.attemptedEarly === 'true';

  const simInput = {
    level: 3,
    buyIndex,
    sellIndex,
    buyPrice,
    sellPrice,
    attemptedEarly,
  };
  const { total, passed, score, tier, breakdown } = evaluateSimulation(simInput);
  const s = score as Level3Score;
  const gap = Math.max(0, parseFloat(s.optimalProfit) - parseFloat(s.actualProfit)).toFixed(1);

  const openAnalysis = () => {
    router.push({ pathname: '/analysis', params: buildAnalysisParams(simInput) });
  };

  const entryAnalysis = getEntryAnalysis(buyIndex);
  const disciplineAnalysis = getDisciplineAnalysis(buyIndex, attemptedEarly);
  const patienceAnalysis = getPatienceAnalysis(s.exitScore);
  const greenInsight = getGreenInsight(buyIndex, total);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* TITLE */}
      <Text style={styles.title}>SIMULATION{'\n'}COMPLETE</Text>
      <Text style={styles.session}>SESSION ID: EF-{Math.floor(Math.random() * 999)}-DISCIPLINE</Text>

      {/* SCORE CIRCLE */}
      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreLabel}>EDGE SCORE</Text>
      </View>

      {/* TIER */}
      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      {/* PASS / FAIL */}
      <View style={[styles.statusBadge, { borderColor: passed ? '#00ff88' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#00ff88' : '#ff4444' }]}>
          {passed ? '✓ LEVEL 3 PASSED' : '✗ MINIMUM SCORE 65 — RETRY'}
        </Text>
      </View>

      {/* ANALYTICS */}
      <View style={styles.box}>
        {[
          { label: 'YOUR PROFIT', value: `${parseFloat(s.actualProfit) >= 0 ? '+' : ''}${s.actualProfit}%`, color: parseFloat(s.actualProfit) >= 0 ? '#00ff88' : '#ff4444' },
          { label: 'OPTIMAL PROFIT', value: `+${s.optimalProfit}%`, color: '#FFFFFF' },
          { label: 'LEFT ON TABLE', value: `${gap}%`, color: '#ff4444' },
        ].map((row, i) => (
          <View key={i}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={[styles.rowValue, { color: row.color }]}>{row.value}</Text>
            </View>
            {i < 2 && <View style={styles.divider} />}
          </View>
        ))}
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

      {/* ENTRY ANALYSIS */}
      <View style={styles.box}>
        <Text style={styles.sectionHeader}>ENTRY ANALYSIS</Text>
        {[entryAnalysis, disciplineAnalysis, patienceAnalysis].map((item, i) => (
          <View key={i} style={styles.trendRow}>
            <View style={[styles.dot, { backgroundColor: item.dot }]} />
            <Text style={styles.trendText}>{item.text}</Text>
          </View>
        ))}
      </View>

      {/* DECISION INSIGHTS */}
      <View style={styles.box}>
        <Text style={styles.sectionHeader}>DECISION INSIGHTS</Text>
        <Text style={styles.insightText}>📍 {getEntryInsight(s.entryScore)}</Text>
        <Text style={styles.insightText}>🎯 {getExitInsight(s.exitScore)}</Text>
        <Text style={styles.insightText}>🧘 Discipline: {s.disciplineScore}/40</Text>

        {!showDetail ? (
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.learnMore}>LEARN MORE →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>WHAT HAPPENED</Text>
            <Text style={styles.detailText}>
              {buyIndex < 12
                ? 'You bought during the downtrend phase. The market was still falling when you entered.'
                : 'You waited for the trend to reverse before entering — that is the correct approach.'}
            </Text>
            <Text style={styles.detailLabel}>WHY IT MATTERS</Text>
            <Text style={styles.detailText}>
              Entering during a downtrend means fighting momentum. Even if the stock eventually recovers,
              you experience unnecessary losses and psychological pressure that leads to panic selling.
            </Text>
            <Text style={styles.detailLabel}>WHAT TO DO INSTEAD</Text>
            <Text style={styles.detailText}>
              Wait for the downtrend to show signs of reversal — two or three consecutive higher lows.
              Then enter. You will miss the absolute bottom but you will enter with confirmation.
            </Text>
            <TouchableOpacity onPress={() => setShowDetail(false)}>
              <Text style={styles.learnMore}>CLOSE ↑</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* GREEN PERSONAL INSIGHT */}
      <Text style={styles.greenInsight}>{greenInsight}</Text>

      <TouchableOpacity style={styles.analysisBtn} onPress={openAnalysis}>
        <Text style={styles.analysisBtnText}>See Full Analysis →</Text>
      </TouchableOpacity>

      {/* BUTTONS */}
      {passed ? (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/home')}>
          <Text style={styles.primaryBtnText}>CONTINUE TO LEVEL 4 →</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/level3sim')}>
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
  breakdownLabel: { color: '#888888', fontSize: 12, width: 110 },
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