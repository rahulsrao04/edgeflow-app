import { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  evaluateSimulation,
  getBreakdownColor,
  type AnalysisSection,
  type SimulationInput,
} from '../lib/analysisEngine';

const BORDER_COLORS = {
  green: '#00ff88',
  yellow: '#FFD700',
  red: 'rgba(255,80,80,1)',
};

const BG_COLORS = {
  green: 'rgba(0,255,136,0.04)',
  yellow: 'rgba(255,215,0,0.04)',
  red: 'rgba(255,60,60,0.04)',
};

function AnimatedScore({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    setDisplay(0);
    const start = Date.now();
    const duration = 1500;
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / duration);
      setDisplay(Math.round(target * p));
      if (p >= 1) clearInterval(tick);
    }, 16);
    return () => clearInterval(tick);
  }, [target]);

  return <Text style={styles.scoreNum}>{display}</Text>;
}

function BreakdownBar({
  label,
  score,
  max,
  delay,
}: {
  label: string;
  score: number;
  max: number;
  delay: number;
}) {
  const widthAnim = useSharedValue(0);
  const color = getBreakdownColor(score, max);
  const barColor =
    color === 'green' ? '#00ff88' : color === 'yellow' ? '#FFD700' : 'rgba(255,80,80,0.9)';

  useEffect(() => {
    setTimeout(() => {
      widthAnim.value = withTiming((score / max) * 100, { duration: 800 });
    }, delay);
  }, [score, max, delay, widthAnim]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${widthAnim.value}%`,
  }));

  return (
    <View style={styles.breakdownRow}>
      <Text style={styles.breakdownLabel}>{label}</Text>
      <View style={styles.breakdownTrack}>
        <Animated.View style={[styles.breakdownFill, barStyle, { backgroundColor: barColor }]} />
      </View>
      <Text style={[styles.breakdownScore, { color: barColor }]}>
        {score}/{max}
      </Text>
    </View>
  );
}

function AnalysisCard({ section }: { section: AnalysisSection }) {
  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: BORDER_COLORS[section.color],
          backgroundColor: BG_COLORS[section.color],
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.cardIcon, { color: BORDER_COLORS[section.color] }]}>
          {section.icon}
        </Text>
        <Text style={styles.cardTitle}>{section.title}</Text>
      </View>
      <Text style={styles.verdict}>{section.verdict}</Text>

      <Text style={styles.sectionLabel}>WHAT HAPPENED</Text>
      <Text style={styles.sectionBody}>{section.whatHappened}</Text>

      <Text style={styles.sectionLabel}>WHY IT MATTERS</Text>
      <Text style={styles.sectionBody}>{section.whyItMatters}</Text>

      <Text style={[styles.sectionLabel, { color: '#00ff88' }]}>WHAT TO DO INSTEAD</Text>
      <Text style={styles.sectionBody}>{section.whatToDoInstead}</Text>

      <View style={styles.impactChip}>
        <Text style={styles.impactText}>{section.scoreImpact}</Text>
      </View>
    </View>
  );
}

export default function AnalysisScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const input = useMemo((): SimulationInput => {
    const level = parseInt(params.level as string, 10);
    return {
      level,
      buyIndex: params.buyIndex ? parseInt(params.buyIndex as string, 10) : undefined,
      sellIndex: params.sellIndex ? parseInt(params.sellIndex as string, 10) : undefined,
      buyPrice: params.buyPrice ? parseFloat(params.buyPrice as string) : undefined,
      sellPrice: params.sellPrice ? parseFloat(params.sellPrice as string) : undefined,
      trendAnswer: params.trendAnswer as 'uptrend' | 'downtrend' | undefined,
      trendCorrect:
        params.trendCorrect !== undefined ? params.trendCorrect === 'true' : undefined,
      attemptedEarly:
        params.attemptedEarly !== undefined ? params.attemptedEarly === 'true' : undefined,
      trades: params.trades as string | undefined,
      finalPortfolio: params.finalPortfolio
        ? parseFloat(params.finalPortfolio as string)
        : undefined,
      tradedDuringSideways:
        params.tradedDuringSideways !== undefined
          ? params.tradedDuringSideways === 'true'
          : undefined,
      positionChoice: params.positionChoice as string | undefined,
      stopChoice: params.stopChoice as string | undefined,
      attemptNumber: params.attemptNumber
        ? parseInt(params.attemptNumber as string, 10)
        : undefined,
      previousScore: params.previousScore
        ? parseInt(params.previousScore as string, 10)
        : undefined,
    };
  }, [params]);

  const { total, passed, breakdown, analysis, tier } = useMemo(
    () => evaluateSimulation(input),
    [input],
  );

  const level = input.level;
  const sessionId = `EF-L${level}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const circleBorder = level === 7 ? '#FFD700' : '#00ff88';

  const retryRoute =
    level === 1
      ? '/simulate'
      : `/level${level}sim`;

  const learnRoute =
    level === 1 ? '/learn' : `/level${level}learn`;

  const continueRoute =
    level === 1
      ? '/paywall'
      : level === 7
        ? '/home'
        : `/level${level + 1}splash`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.grid} />

      <Text style={styles.header}>YOUR ANALYSIS</Text>
      <Text style={styles.session}>
        {analysis.attemptNumber ? `ATTEMPT ${analysis.attemptNumber} · ` : ''}
        SESSION {sessionId}
      </Text>

      <View style={[styles.scoreCircle, { borderColor: circleBorder }]}>
        <AnimatedScore target={total} />
        <Text style={styles.scoreSub}>EdgeFlow Score</Text>
      </View>

      <Text style={[styles.tier, { color: tier.color }]}>{tier.label}</Text>

      <View style={[styles.badge, { borderColor: passed ? '#00ff88' : 'rgba(255,80,80,1)' }]}>
        <Text style={[styles.badgeText, { color: passed ? '#00ff88' : 'rgba(255,80,80,1)' }]}>
          {passed ? '✓ PASS' : '✗ RETRY REQUIRED'}
        </Text>
      </View>

      {analysis.improvementNote && (
        <Text style={styles.improvement}>{analysis.improvementNote}</Text>
      )}

      <View style={styles.breakdownBox}>
        <Text style={styles.breakdownHeader}>SCORE BREAKDOWN</Text>
        {breakdown.map((item, i) => (
          <BreakdownBar
            key={item.label}
            label={item.label}
            score={item.score}
            max={item.max}
            delay={i * 150}
          />
        ))}
      </View>

      {analysis.sections.map((section, i) => (
        <AnalysisCard key={i} section={section} />
      ))}

      <View style={styles.verdictBox}>
        <Text style={styles.verdictLabel}>OVERALL</Text>
        <Text style={styles.verdictBody}>{analysis.overallVerdict}</Text>
      </View>

      {!passed && (
        <View style={styles.retryFocusBox}>
          <Text style={styles.retryFocusLabel}>FOCUS ON THIS IN YOUR RETRY:</Text>
          <Text style={styles.retryFocusBody}>{analysis.retryFocus}</Text>
        </View>
      )}

      {analysis.hintCard && (
        <View style={styles.hintBox}>
          <Text style={styles.hintTitle}>{analysis.hintCard.title}</Text>
          <Text style={styles.hintBody}>{analysis.hintCard.body}</Text>
        </View>
      )}

      {!passed && (
        <Text style={styles.retryNote}>
          Most traders need 2-3 attempts. This is normal.
        </Text>
      )}

      <View style={styles.buttons}>
        {passed ? (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push(continueRoute as never)}
          >
            <Text style={styles.primaryBtnText}>
              {level === 7 ? 'Complete EdgeFlow →' : `Continue to Level ${level + 1} →`}
            </Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => router.replace(retryRoute as never)}
            >
              <Text style={styles.primaryBtnText}>RETRY SIMULATION →</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => router.push(learnRoute as never)}
            >
              <Text style={styles.secondaryBtnText}>Review the Reels Again</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { paddingBottom: 48 },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 0.5,
    borderColor: 'rgba(0,255,136,0.06)',
  },
  header: {
    color: '#ffffff',
    fontSize: 13,
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: 56,
    fontWeight: '700',
  },
  session: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 10,
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  scoreCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  scoreNum: { color: '#ffffff', fontSize: 44, fontWeight: '700' },
  scoreSub: { color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: 1, marginTop: 4 },
  tier: { fontSize: 14, textAlign: 'center', marginBottom: 16, fontStyle: 'italic' },
  badge: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  badgeText: { fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  improvement: {
    color: '#00ff88',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  breakdownBox: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
  },
  breakdownHeader: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 16,
  },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  breakdownLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, width: 110 },
  breakdownTrack: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 2,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  breakdownFill: { height: 4, borderRadius: 2 },
  breakdownScore: { fontSize: 11, fontWeight: '700', width: 36, textAlign: 'right' },
  card: {
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  cardIcon: { fontSize: 16, fontWeight: '700' },
  cardTitle: { color: '#ffffff', fontSize: 13, fontWeight: '700', flex: 1 },
  verdict: { color: '#ffffff', fontSize: 15, fontWeight: '600', marginBottom: 14 },
  sectionLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 10,
    marginBottom: 4,
  },
  sectionBody: { color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 21 },
  impactChip: {
    alignSelf: 'flex-end',
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  impactText: { color: 'rgba(255,255,255,0.45)', fontSize: 10 },
  verdictBox: {
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  verdictLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 8,
  },
  verdictBody: { color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 22 },
  retryFocusBox: {
    marginHorizontal: 24,
    marginBottom: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFD700',
    borderRadius: 12,
    backgroundColor: 'rgba(255,215,0,0.04)',
  },
  retryFocusLabel: {
    color: '#FFD700',
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 8,
    fontWeight: '700',
  },
  retryFocusBody: { color: '#ffffff', fontSize: 15, lineHeight: 22 },
  hintBox: {
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.2)',
    borderRadius: 10,
  },
  hintTitle: { color: '#00ff88', fontSize: 12, fontWeight: '700', marginBottom: 6 },
  hintBody: { color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 20 },
  retryNote: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  buttons: { paddingHorizontal: 24, gap: 12 },
  primaryBtn: {
    backgroundColor: '#00ff88',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.3)',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#00ff88', fontSize: 14, fontWeight: '600' },
});
