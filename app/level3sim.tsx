import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Oct 3', price: 249.44 },
  { date: 'Oct 10', price: 222.04 },
  { date: 'Oct 17', price: 207.28 },
  { date: 'Oct 24', price: 212.41 },
  { date: 'Oct 31', price: 227.54 },
  { date: 'Nov 7', price: 197.08 },
  { date: 'Nov 14', price: 190.76 },
  { date: 'Nov 21', price: 167.87 },
  { date: 'Nov 28', price: 182.92 },
  { date: 'Dec 5', price: 173.00 },
  { date: 'Dec 12', price: 156.80 },
  { date: 'Dec 19', price: 123.15 },
  { date: 'Dec 26', price: 119.18 },
  { date: 'Jan 2', price: 123.22 },
  { date: 'Jan 9', price: 131.49 },
  { date: 'Jan 16', price: 131.93 },
  { date: 'Jan 23', price: 143.75 },
  { date: 'Jan 30', price: 160.27 },
  { date: 'Feb 6', price: 189.98 },
  { date: 'Feb 13', price: 196.81 },
  { date: 'Feb 20', price: 196.35 },
  { date: 'Feb 27', price: 185.97 },
  { date: 'Mar 6', price: 172.93 },
  { date: 'Mar 13', price: 172.12 },
  { date: 'Mar 20', price: 185.38 },
  { date: 'Mar 27', price: 194.21 },
  { date: 'Mar 31', price: 207.46 },
];

const DOWNTREND_END = 12;
const PORTFOLIO_START = 10000;
const CANDLE_WIDTH = 8;
const CANDLE_GAP = 4;
const CHART_HEIGHT = 180;

export default function Level3Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [sold, setSold] = useState(false);
  const [attemptedEarly, setAttemptedEarly] = useState(false);
  const intervalRef = useRef<any>(null);

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 10;
  const maxPrice = Math.max(...prices) + 10;
  const priceRange = maxPrice - minPrice;

  const toY = (price: number) =>
    CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  const inDowntrend = visible <= DOWNTREND_END;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        if (v >= stockData.length) {
          clearInterval(intervalRef.current);
          return stockData.length;
        }
        return v + 1;
      });
    }, 1200);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (buyPrice !== null && !sold) {
      const current = stockData[visible - 1]?.price ?? buyPrice;
      setPortfolio(PORTFOLIO_START * (current / buyPrice));
    }
  }, [visible, buyPrice, sold]);

  const handleBuy = () => {
    if (buyPrice === null) {
      const idx = visible - 1;
      if (idx <= DOWNTREND_END) setAttemptedEarly(true);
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
        pathname: '/level3results',
        params: {
          buyPrice: buyPrice.toString(),
          sellPrice: sellPrice.toString(),
          buyIndex: (buyIndex ?? 0).toString(),
          sellIndex: (visible - 1).toString(),
          finalPortfolio: finalPortfolio.toFixed(2),
          attemptedEarly: attemptedEarly.toString(),
        }
      });
    }
  };

  const roi = buyPrice
    ? ((portfolio - PORTFOLIO_START) / PORTFOLIO_START * 100).toFixed(1)
    : null;

  const inLoss = portfolio < PORTFOLIO_START;

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 3 — SIMULATION</Text>
        <Text style={[styles.portfolio, { color: buyPrice && inLoss ? 'rgba(255,80,80,1)' : '#FFD700' }]}>
          ${portfolio.toFixed(0)}
        </Text>
      </View>

      {/* CHART */}
      <View style={styles.chartWrap}>
        <View style={styles.chart}>
          {stockData.slice(0, visible).map((candle, i) => {
            const prev = stockData[i - 1]?.price ?? candle.price;
            const isGreen = candle.price >= prev;
            const isDowntrendCandle = i < DOWNTREND_END;
            const high = Math.max(candle.price, prev);
            const low = Math.min(candle.price, prev);
            const bodyTop = toY(high);
            const bodyHeight = Math.max(Math.abs(toY(low) - toY(high)), 3);
            const isBuy = i === buyIndex;

            return (
              <View key={i} style={[styles.candle, { left: i * (CANDLE_WIDTH + CANDLE_GAP) }]}>
                <View style={[styles.candleBody, {
                  top: bodyTop,
                  height: bodyHeight,
                  backgroundColor: isGreen
                    ? '#00ff88'
                    : isDowntrendCandle
                      ? 'rgba(255,40,40,0.9)'
                      : 'rgba(255,60,60,0.85)',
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
            <Text style={styles.dayText}>{stockData[visible - 1]?.date ?? ''}</Text>
          </View>
          {roi !== null && (
            <View style={[styles.roiPill, {
              backgroundColor: parseFloat(roi) >= 0
                ? 'rgba(0,255,136,0.12)'
                : 'rgba(255,60,60,0.12)'
            }]}>
              <Text style={[styles.roiText, {
                color: parseFloat(roi) >= 0 ? '#00ff88' : '#ff4444'
              }]}>
                ROI: {parseFloat(roi) >= 0 ? '+' : ''}{roi}%
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* ATMOSPHERIC TEXT */}
      <Text style={[styles.atmosphere, {
        color: inDowntrend
          ? 'rgba(255,255,255,0.35)'
          : 'rgba(0,255,136,0.6)'
      }]}>
        {inDowntrend
          ? 'The market is falling. Discipline means waiting.'
          : 'The tide is turning. Choose your moment.'}
      </Text>

      {/* ACTIONS */}
      <View style={styles.actions}>
        {buyPrice === null ? (
          <TouchableOpacity style={styles.buyBtn} onPress={handleBuy}>
            <Text style={styles.buyBtnText}>BUY — Enter the Market</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.sellBtn} onPress={handleSell}>
            <Text style={styles.sellBtnText}>SELL — Exit Position</Text>
          </TouchableOpacity>
        )}
      </View>

    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.09)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2 },
  portfolio: { fontWeight: '700', fontSize: 16 },
  chartWrap: { margin: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.09)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700' },
  buyLineLabel: { color: '#FFD700', fontSize: 9, position: 'absolute', right: 4, top: -14 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  dayText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  roiPill: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  roiText: { fontSize: 14, fontWeight: '600' },
  atmosphere: { textAlign: 'center', fontSize: 12, fontStyle: 'italic', marginHorizontal: 24, marginBottom: 16 },
  actions: { paddingHorizontal: 16 },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center' },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 18, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 15 },
});
