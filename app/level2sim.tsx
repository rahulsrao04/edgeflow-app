import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Jan 3', price: 130.28 },
  { date: 'Jan 10', price: 135.94 },
  { date: 'Jan 17', price: 135.87 },
  { date: 'Jan 24', price: 141.11 },
  { date: 'Jan 31', price: 144.29 },
  { date: 'Feb 7', price: 154.65 },
  { date: 'Feb 14', price: 153.20 },
  { date: 'Feb 21', price: 148.48 },
  { date: 'Feb 28', price: 147.92 },
  { date: 'Mar 7', price: 151.03 },
  { date: 'Mar 14', price: 152.59 },
  { date: 'Mar 21', price: 157.65 },
  { date: 'Mar 28', price: 157.65 },
  { date: 'Apr 4', price: 165.79 },
  { date: 'Apr 11', price: 165.21 },
  { date: 'Apr 18', price: 166.47 },
  { date: 'Apr 25', price: 169.68 },
  { date: 'May 2', price: 177.57 },
  { date: 'May 9', price: 173.57 },
  { date: 'May 16', price: 172.57 },
  { date: 'May 23', price: 174.20 },
  { date: 'May 30', price: 177.30 },
  { date: 'Jun 6', price: 179.58 },
  { date: 'Jun 13', price: 183.31 },
  { date: 'Jun 20', price: 185.01 },
  { date: 'Jun 27', price: 189.25 },
  { date: 'Jun 30', price: 190.54 },
];

const PHASE1_END = 8;
const PORTFOLIO_START = 10000;
const CANDLE_WIDTH = 8;
const CANDLE_GAP = 4;
const CHART_HEIGHT = 180;

export default function Level2Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [phase, setPhase] = useState<1 | 2>(1);
  const [trendAnswer, setTrendAnswer] = useState<string | null>(null);
  const [trendFeedback, setTrendFeedback] = useState<string | null>(null);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [sold, setSold] = useState(false);
  const intervalRef = useRef<any>(null);

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 5;
  const maxPrice = Math.max(...prices) + 5;
  const priceRange = maxPrice - minPrice;

  const toY = (price: number) =>
    CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        const next = v + 1;
        if (next >= stockData.length) {
          clearInterval(intervalRef.current);
          return stockData.length;
        }
        if (next >= PHASE1_END && phase === 1 && trendAnswer !== null) {
          setPhase(2);
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(intervalRef.current);
  }, [phase, trendAnswer]);

  useEffect(() => {
    if (buyPrice !== null && !sold) {
      const current = stockData[visible - 1]?.price ?? buyPrice;
      setPortfolio(PORTFOLIO_START * (current / buyPrice));
    }
  }, [visible, buyPrice, sold]);

  const handleTrend = (answer: string) => {
    setTrendAnswer(answer);
    if (answer === 'uptrend') {
      setTrendFeedback('✓ Correct. Trade with it.');
      setTimeout(() => { setPhase(2); setTrendFeedback(null); }, 1500);
    } else {
      setTrendFeedback('✗ The trend is up. Look at the higher highs.');
      setTimeout(() => { setPhase(2); setTrendFeedback(null); }, 2000);
    }
  };

  const handleBuy = () => {
    if (buyPrice === null) {
      const idx = visible - 1;
      setBuyIndex(idx);
      setBuyPrice(stockData[idx].price);
    }
  };

  const handleSell = () => {
    if (buyPrice !== null && !sold) {
      setSold(true);
      clearInterval(intervalRef.current);
      const sellPrice = stockData[visible - 1].price;
      const finalPortfolio = PORTFOLIO_START * (sellPrice / buyPrice);
      router.push({
        pathname: '/level2results',
        params: {
          buyPrice: buyPrice.toString(),
          sellPrice: sellPrice.toString(),
          buyIndex: (buyIndex ?? 0).toString(),
          sellIndex: (visible - 1).toString(),
          finalPortfolio: finalPortfolio.toFixed(2),
          trendCorrect: (trendAnswer === 'uptrend').toString(),
        }
      });
    }
  };

  const roi = buyPrice
    ? ((portfolio - PORTFOLIO_START) / PORTFOLIO_START * 100).toFixed(1)
    : null;

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 2 — SIMULATION</Text>
        <Text style={styles.portfolio}>${portfolio.toFixed(0)}</Text>
      </View>

      {/* PHASE 1 BADGE */}
      {phase === 1 && (
        <View style={styles.observeBadge}>
          <Text style={styles.observeText}>OBSERVATION MODE</Text>
        </View>
      )}

      {/* CHART */}
      <View style={styles.chartWrap}>
        <View style={styles.chart}>
          {stockData.slice(0, visible).map((candle, i) => {
            const prev = stockData[i - 1]?.price ?? candle.price;
            const isGreen = candle.price >= prev;
            const high = Math.max(candle.price, prev);
            const low = Math.min(candle.price, prev);
            const bodyTop = toY(high);
            const bodyHeight = Math.max(Math.abs(toY(low) - toY(high)), 3);
            const isBuy = i === buyIndex;

            return (
              <View
                key={i}
                style={[styles.candle, { left: i * (CANDLE_WIDTH + CANDLE_GAP) }]}
              >
                <View style={[styles.candleBody, {
                  top: bodyTop,
                  height: bodyHeight,
                  backgroundColor: isGreen ? '#00ff88' : 'rgba(255,60,60,0.85)',
                  borderWidth: isBuy ? 1 : 0,
                  borderColor: '#FFD700',
                }]} />
              </View>
            );
          })}

          {/* BUY LINE */}
          {buyPrice !== null && (
            <View style={[styles.buyLine, { top: toY(buyPrice) }]}>
              <Text style={styles.buyLineLabel}>BUY @ ${buyPrice.toFixed(2)}</Text>
            </View>
          )}
        </View>

        {/* DATA ROW */}
        <View style={styles.dataRow}>
          <View style={styles.dayPill}>
            <Text style={styles.dayText}>Day {visible}</Text>
          </View>
          {roi !== null && (
            <View style={[styles.roiPill, { backgroundColor: parseFloat(roi) >= 0 ? 'rgba(0,255,136,0.12)' : 'rgba(255,60,60,0.12)' }]}>
              <Text style={[styles.roiText, { color: parseFloat(roi) >= 0 ? '#00ff88' : '#ff4444' }]}>
                ROI: {parseFloat(roi) >= 0 ? '+' : ''}{roi}%
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* TREND FEEDBACK */}
      {trendFeedback && (
        <View style={[styles.feedback, { borderColor: trendAnswer === 'uptrend' ? '#00ff88' : '#ff4444' }]}>
          <Text style={[styles.feedbackText, { color: trendAnswer === 'uptrend' ? '#00ff88' : '#ff4444' }]}>
            {trendFeedback}
          </Text>
        </View>
      )}

      {/* PHASE 1 — TREND IDENTIFICATION */}
      {phase === 1 && trendAnswer === null && visible >= 4 && (
        <View style={styles.trendSection}>
          <Text style={styles.trendQuestion}>What direction is the market moving?</Text>
          <View style={styles.trendOptions}>
            <TouchableOpacity
              style={styles.trendCard}
              onPress={() => handleTrend('uptrend')}
            >
              <Text style={styles.trendCardText}>↑ Uptrend</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.trendCard}
              onPress={() => handleTrend('downtrend')}
            >
              <Text style={styles.trendCardText}>↓ Downtrend</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* PHASE 2 — BUY / SELL */}
      {phase === 2 && (
        <View style={styles.actions}>
          <Text style={styles.statusText}>
            {buyPrice === null ? 'Trading with the trend...' : 'Holding position...'}
          </Text>
          {buyPrice === null ? (
            <TouchableOpacity style={styles.buyBtn} onPress={handleBuy}>
              <Text style={styles.buyBtnText}>BUY — Trade the Trend</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.sellBtn} onPress={handleSell}>
              <Text style={styles.sellBtnText}>SELL — Take Profit</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.08)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2 },
  portfolio: { color: '#FFD700', fontWeight: '700', fontSize: 16 },
  observeBadge: { alignSelf: 'center', marginTop: 12, backgroundColor: 'rgba(255,255,136,0.15)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  observeText: { color: '#FFD700', fontSize: 11, letterSpacing: 2 },
  chartWrap: { margin: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.08)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700', borderStyle: 'dashed' },
  buyLineLabel: { color: '#FFD700', fontSize: 9, position: 'absolute', right: 4, top: -14 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  dayText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  roiPill: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  roiText: { fontSize: 14, fontWeight: '600' },
  feedback: { marginHorizontal: 16, borderWidth: 1, borderRadius: 8, padding: 12, alignItems: 'center' },
  feedbackText: { fontSize: 14, fontWeight: '600', letterSpacing: 1 },
  trendSection: { paddingHorizontal: 16, marginTop: 8 },
  trendQuestion: { color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center', marginBottom: 12 },
  trendOptions: { flexDirection: 'row', gap: 12 },
  trendCard: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', borderRadius: 10, padding: 16, alignItems: 'center', backgroundColor: '#080808' },
  trendCardText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  actions: { paddingHorizontal: 16, marginTop: 12 },
  statusText: { color: 'rgba(255,255,255,0.45)', fontSize: 13, fontStyle: 'italic', textAlign: 'center', marginBottom: 12 },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center' },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 18, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 15 },
});
