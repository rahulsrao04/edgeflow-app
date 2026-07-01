import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

const stockData = [
  { date: 'Oct 5', price: 116.50 }, { date: 'Oct 12', price: 121.10 },
  { date: 'Oct 19', price: 115.75 }, { date: 'Oct 26', price: 108.86 },
  { date: 'Nov 2', price: 119.26 }, { date: 'Nov 9', price: 118.64 },
  { date: 'Nov 16', price: 119.26 }, { date: 'Nov 23', price: 113.85 },
  { date: 'Nov 30', price: 119.05 }, { date: 'Dec 7', price: 123.75 },
  { date: 'Dec 14', price: 121.78 }, { date: 'Dec 21', price: 128.23 },
  { date: 'Dec 28', price: 132.69 }, { date: 'Jan 4', price: 129.41 },
  { date: 'Jan 11', price: 128.98 }, { date: 'Jan 19', price: 127.14 },
  { date: 'Jan 25', price: 143.16 }, { date: 'Feb 1', price: 134.14 },
  { date: 'Feb 8', price: 136.76 }, { date: 'Feb 16', price: 133.19 },
  { date: 'Feb 22', price: 120.96 }, { date: 'Mar 1', price: 127.79 },
  { date: 'Mar 8', price: 121.09 }, { date: 'Mar 15', price: 125.12 },
  { date: 'Mar 22', price: 122.15 }, { date: 'Mar 29', price: 127.90 },
  { date: 'Apr 5', price: 133.00 }, { date: 'Apr 12', price: 134.43 },
  { date: 'Apr 19', price: 133.11 }, { date: 'Apr 26', price: 134.84 },
  { date: 'May 3', price: 132.54 }, { date: 'May 10', price: 125.41 },
  { date: 'May 17', price: 125.43 }, { date: 'May 24', price: 124.61 },
  { date: 'May 28', price: 125.28 }, { date: 'Jun 1', price: 124.28 },
  { date: 'Jun 7', price: 127.35 }, { date: 'Jun 14', price: 130.46 },
  { date: 'Jun 21', price: 132.30 }, { date: 'Jun 28', price: 136.96 },
];

const PORTFOLIO_START = 10000;
const CANDLE_W = 8;
const CANDLE_G = 3;
const CHART_H = Math.floor(height * 0.38);

export default function Simulate() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [sold, setSold] = useState(false);
  const intervalRef = useRef<any>(null);

  const prices = stockData.map(d => d.price);
  const minP = Math.min(...prices) - 5;
  const maxP = Math.max(...prices) + 5;
  const range = maxP - minP;
  const toY = (p: number) => CHART_H - ((p - minP) / range) * CHART_H;

  const currentIdx = visible - 1;
  const currentPrice = stockData[currentIdx]?.price ?? 0;
  const roi = buyPrice ? ((portfolio - PORTFOLIO_START) / PORTFOLIO_START * 100).toFixed(1) : null;
  const roiPositive = roi ? parseFloat(roi) >= 0 : true;

  const atmosphere = buyPrice === null
    ? 'Watch the trend. Choose your moment.'
    : sold ? 'Position closed.'
    : 'Holding position. Patience.';

  const atmosphereColor = buyPrice === null
    ? 'rgba(255,255,255,0.3)'
    : sold ? 'rgba(255,255,255,0.4)'
    : 'rgba(0,255,136,0.5)';

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        if (v >= stockData.length) { clearInterval(intervalRef.current); return stockData.length; }
        return v + 1;
      });
    }, 1400);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (buyPrice !== null && !sold) {
      setPortfolio(PORTFOLIO_START * (currentPrice / buyPrice));
    }
  }, [visible, buyPrice, sold]);

  const handleBuy = () => {
    if (buyPrice === null) {
      setBuyIndex(currentIdx);
      setBuyPrice(currentPrice);
    }
  };

  const handleSell = () => {
    if (buyPrice !== null && !sold) {
      setSold(true);
      clearInterval(intervalRef.current);
      const finalPortfolio = PORTFOLIO_START * (currentPrice / buyPrice);
      router.push({
        pathname: '/results',
        params: {
          buyIndex: buyIndex!.toString(),
          sellIndex: currentIdx.toString(),
          finalPortfolio: finalPortfolio.toFixed(2),
        }
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid} />

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 1 — SIMULATION</Text>
        <Text style={styles.portfolioValue}>${portfolio.toFixed(0)}</Text>
      </View>

      <Text style={[styles.atmosphere, { color: atmosphereColor }]}>{atmosphere}</Text>

      <View style={styles.chartContainer}>
        <View style={styles.chart}>
          {stockData.slice(0, visible).map((candle, i) => {
            const prev = stockData[i - 1]?.price ?? candle.price;
            const isGreen = candle.price >= prev;
            const high = Math.max(candle.price, prev);
            const low = Math.min(candle.price, prev);
            const bodyTop = toY(high);
            const bodyH = Math.max(Math.abs(toY(low) - toY(high)), 2);
            const isBuy = i === buyIndex;
            return (
              <View key={i} style={[styles.candle, { left: i * (CANDLE_W + CANDLE_G) }]}>
                <View style={[styles.candleBody, {
                  top: bodyTop, height: bodyH,
                  backgroundColor: isGreen ? '#00ff88' : 'rgba(255,60,60,0.85)',
                  opacity: 0.85,
                  borderWidth: isBuy ? 1 : 0,
                  borderColor: '#FFD700',
                }]} />
              </View>
            );
          })}
          {buyPrice !== null && (
            <View style={[styles.buyLine, { top: toY(buyPrice) }]}>
              <View style={styles.buyLineLine} />
              <View style={styles.buyLabelWrap}>
                <Text style={styles.buyLabelText}>BUY ${buyPrice.toFixed(2)}</Text>
              </View>
            </View>
          )}
        </View>
      </View>

      <View style={styles.pills}>
        <View style={styles.dayPill}>
          <Text style={styles.dayText}>Day {visible}</Text>
        </View>
        {roi !== null && (
          <View style={[styles.roiPill, { backgroundColor: roiPositive ? 'rgba(0,255,136,0.08)' : 'rgba(255,60,60,0.08)', borderColor: roiPositive ? 'rgba(0,255,136,0.15)' : 'rgba(255,60,60,0.15)' }]}>
            <Text style={[styles.roiText, { color: roiPositive ? '#00ff88' : 'rgba(255,80,80,1)' }]}>
              {roiPositive ? '+' : ''}{roi}%
            </Text>
          </View>
        )}
      </View>

      <View style={styles.actionWrap}>
        {buyPrice === null ? (
          <TouchableOpacity style={styles.buyBtn} onPress={handleBuy}>
            <Text style={styles.buyBtnText}>BUY — Enter Position</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.sellBtn} onPress={handleSell} disabled={sold}>
            <Text style={styles.sellBtnText}>SELL — Exit Position</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 12 },
  back: { color: 'rgba(255,255,255,0.4)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: 2 },
  portfolioValue: { color: '#FFD700', fontSize: 16, fontWeight: '700' },
  atmosphere: { textAlign: 'center', fontSize: 13, fontStyle: 'italic', marginBottom: 8, paddingHorizontal: 24 },
  chartContainer: { marginHorizontal: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.07)', borderRadius: 14, overflow: 'hidden' },
  chart: { height: CHART_H, backgroundColor: '#040404', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_W },
  candleBody: { position: 'absolute', width: CANDLE_W, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center' },
  buyLineLine: { flex: 1, height: 1, borderTopWidth: 1, borderColor: '#FFD700', borderStyle: 'dashed' },
  buyLabelWrap: { backgroundColor: 'rgba(255,215,0,0.1)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 4 },
  buyLabelText: { color: '#FFD700', fontSize: 9, fontWeight: '500' },
  pills: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 12, gap: 10 },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: 100, paddingHorizontal: 16, paddingVertical: 8 },
  dayText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  roiPill: { borderWidth: 1, borderRadius: 100, paddingHorizontal: 16, paddingVertical: 8 },
  roiText: { fontSize: 14, fontWeight: '600' },
  actionWrap: { position: 'absolute', bottom: 48, left: 16, right: 16 },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 24, elevation: 4 },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 16 },
  sellBtn: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255,100,100,0.5)', borderRadius: 14, padding: 18, alignItems: 'center', shadowColor: '#ff3c3c', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.08, shadowRadius: 16 },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 16 },
});
