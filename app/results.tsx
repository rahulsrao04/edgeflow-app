import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  LEVEL_PRICES,
  evaluateSimulation,
  buildAnalysisParams,
} from '../lib/analysisEngine';

export default function Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const buyIndex = parseInt(params.buyIndex as string ?? '5', 10);
  const sellIndex = parseInt(params.sellIndex as string ?? '30', 10);
  const prices = LEVEL_PRICES[1];
  const buyPrice = prices[buyIndex];
  const sellPrice = prices[sellIndex];

  const { total, passed, score, tier } = evaluateSimulation({
    level: 1,
    buyIndex,
    sellIndex,
    buyPrice,
    sellPrice,
  });
  const s = score as import('../lib/analysisEngine').Level1Score;
  const gap = Math.max(0, parseFloat(s.optimalProfit) - parseFloat(s.actualProfit)).toFixed(1);

  const openAnalysis = () => {
    router.push({
      pathname: '/analysis',
      params: buildAnalysisParams({ level: 1, buyIndex, sellIndex, buyPrice, sellPrice }),
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.grid} />

      <Text style={styles.label}>SIMULATION COMPLETE</Text>

      <View style={styles.scoreCircle}>
        <Text style={styles.scoreNum}>{total}</Text>
        <Text style={styles.scoreSubLabel}>EdgeFlow Score</Text>
      </View>

      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      <View style={[styles.statusBadge, { borderColor: passed ? '#00ff88' : '#ff4444' }]}>
        <Text style={[styles.statusText, { color: passed ? '#00ff88' : '#ff4444' }]}>
          {passed ? '✓ LEVEL 1 PASSED' : '✗ SCORE 65 REQUIRED — RETRY'}
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Your profit</Text>
          <Text style={[styles.statValue, { color: parseFloat(s.actualProfit) >= 0 ? '#00ff88' : '#ff4444' }]}>
            {parseFloat(s.actualProfit) >= 0 ? '+' : ''}{s.actualProfit}%
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statRow}>
          <Text style={[styles.statLabel, { color: 'rgba(255,255,255,0.4)' }]}>Optimal profit</Text>
          <Text style={[styles.statValue, { color: 'rgba(255,255,255,0.45)', fontSize: 14 }]}>+{s.optimalProfit}%</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statRow}>
          <Text style={[styles.statLabel, { color: 'rgba(255,255,255,0.4)' }]}>Left on the table</Text>
          <Text style={[styles.statValue, { color: 'rgba(255,180,0,0.8)', fontSize: 14 }]}>{gap}%</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.analysisBtn} onPress={openAnalysis}>
        <Text style={styles.analysisBtnText}>See Full Analysis →</Text>
      </TouchableOpacity>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.shareBtn}>
          <Text style={styles.shareBtnText}>Share Score</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => (passed ? router.push('/paywall') : router.replace('/simulate'))}
        >
          <Text style={styles.continueBtnText}>{passed ? 'Continue →' : 'Retry →'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { paddingBottom: 60 },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  label: { color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: 3, textAlign: 'center', marginTop: 56, marginBottom: 24 },
  scoreCircle: { width: 130, height: 130, borderRadius: 65, borderWidth: 3, borderColor: '#00ff88', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginBottom: 12, shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 6, elevation: 4 },
  scoreNum: { color: '#FFFFFF', fontSize: 38, fontWeight: '700' },
  scoreSubLabel: { color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: 1 },
  tier: { fontSize: 14, textAlign: 'center', marginBottom: 16, fontStyle: 'italic', paddingHorizontal: 24 },
  statusBadge: { borderWidth: 1, borderRadius: 8, padding: 12, alignItems: 'center', marginHorizontal: 24, marginBottom: 28 },
  statusText: { fontSize: 12, letterSpacing: 2, fontWeight: '700' },
  stats: { paddingHorizontal: 24 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  statLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 14 },
  statValue: { color: '#00ff88', fontSize: 16, fontWeight: '700' },
  statDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)' },
  analysisBtn: { marginHorizontal: 24, marginTop: 8, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(0,255,136,0.35)', borderRadius: 12, padding: 14, alignItems: 'center' },
  analysisBtnText: { color: '#00ff88', fontSize: 14, fontWeight: '600' },
  buttons: { flexDirection: 'row', paddingHorizontal: 24, marginTop: 8, gap: 12 },
  shareBtn: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', borderRadius: 14, padding: 16, alignItems: 'center' },
  shareBtnText: { color: '#00ff88', fontSize: 14, fontWeight: '600' },
  continueBtn: { flex: 1.5, backgroundColor: '#00ff88', borderRadius: 14, padding: 16, alignItems: 'center' },
  continueBtnText: { color: '#000000', fontSize: 15, fontWeight: '700' },
});
