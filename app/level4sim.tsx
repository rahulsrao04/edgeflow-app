import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Jan 3', price: 84.00 },
  { date: 'Jan 10', price: 90.48 },
  { date: 'Jan 17', price: 94.47 },
  { date: 'Jan 24', price: 97.00 },
  { date: 'Jan 31', price: 103.39 },
  { date: 'Feb 7', price: 112.91 },
  { date: 'Feb 14', price: 103.01 },
  { date: 'Feb 21', price: 97.43 },
  { date: 'Feb 28', price: 103.48 },
  { date: 'Mar 7', price: 96.10 },
  { date: 'Mar 14', price: 103.29 },
  { date: 'Mar 21', price: 102.28 },
  { date: 'Mar 28', price: 105.45 },
  { date: 'Apr 4', price: 103.17 },
  { date: 'Apr 11', price: 105.87 },
  { date: 'Apr 18', price: 108.47 },
  { date: 'Apr 25', price: 105.88 },
  { date: 'May 2', price: 108.84 },
  { date: 'May 9', price: 114.28 },
  { date: 'May 16', price: 122.03 },
  { date: 'May 23', price: 124.25 },
  { date: 'May 30', price: 130.53 },
  { date: 'Jun 6', price: 127.12 },
  { date: 'Jun 13', price: 129.21 },
  { date: 'Jun 20', price: 130.96 },
  { date: 'Jun 27', price: 134.75 },
  { date: 'Jul 4', price: 133.68 },
  { date: 'Jul 11', price: 135.87 },
  { date: 'Jul 18', price: 136.62 },
  { date: 'Jul 25', price: 138.23 },
  { date: 'Aug 1', price: 133.68 },
  { date: 'Aug 8', price: 139.91 },
  { date: 'Aug 15', price: 138.23 },
  { date: 'Aug 22', price: 133.09 },
  { date: 'Aug 29', price: 133.27 },
  { date: 'Sep 5', price: 138.01 },
  { date: 'Sep 12', price: 133.73 },
  { date: 'Sep 19', price: 131.69 },
  { date: 'Sep 26', price: 127.12 },
  { date: 'Sep 30', price: 127.12 },
];

const SIDEWAYS_START = 13;
const SIDEWAYS_END = 21;
const STRONG_START = 22;
const PORTFOLIO_START = 10000;
const MAX_TRADES = 3;
const CANDLE_WIDTH = 7;
const CANDLE_GAP = 3;
const CHART_HEIGHT = 170;

export default function Level4Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [trades, setTrades] = useState<{ buyIndex: number; sellIndex: number; buyPrice: number; sellPrice: number; profit: number }[]>([]);
  const [tradeFlash, setTradeFlash] = useState<string | null>(null);
  const [tradedDuringSideways, setTradedDuringSideways] = useState(false);
  const intervalRef = useRef<any>(null);

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 5;
  const maxPrice = Math.max(...prices) + 5;
  const priceRange = maxPrice - minPrice;
  const toY = (price: number) => CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  const currentIdx = visible - 1;
  const isSideways = currentIdx >= SIDEWAYS_START && currentIdx <= SIDEWAYS_END;
  const isStrong = currentIdx >= STRONG_START;
  const tradesLeft = MAX_TRADES - trades.length;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        if (v >= stockData.length) { clearInterval(intervalRef.current); return stockData.length; }
        return v + 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (buyPrice !== null) {
      const current = stockData[currentIdx]?.price ?? buyPrice;
      setPortfolio(prev => {
        const shares = prev / buyPrice;
        return shares * current;
      });
    }
  }, [visible, buyPrice]);

  const handleBuy = () => {
    if (buyPrice === null && tradesLeft > 0) {
      const idx = currentIdx;
      setBuyIndex(idx);
      setBuyPrice(stockData[idx].price);
      if (idx >= SIDEWAYS_START && idx <= SIDEWAYS_END) setTradedDuringSideways(true);
    }
  };

  const handleSell = () => {
    if (buyPrice !== null) {
      const sellPrice = stockData[currentIdx].price;
      const profit = ((sellPrice - buyPrice) / buyPrice) * 100;
      const newTrade = { buyIndex: buyIndex!, sellIndex: currentIdx, buyPrice, sellPrice, profit };
      setTrades(prev => [...prev, newTrade]);
      setTradeFlash(`Trade ${trades.length + 1}: ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}%`);
      setBuyPrice(null);
      setBuyIndex(null);
      setTimeout(() => setTradeFlash(null), 2000);

      if (trades.length + 1 >= MAX_TRADES) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          router.push({
            pathname: '/level4results',
            params: {
              trades: JSON.stringify([...trades, newTrade]),
              finalPortfolio: portfolio.toFixed(2),
              tradedDuringSideways: tradedDuringSideways.toString(),
            }
          });
        }, 2200);
      }
    }
  };

  const handleSkip = () => {
    if (buyPrice === null) {
      setVisible(v => Math.min(v + 8, stockData.length));
    }
  };

  const getAtmosphere = () => {
    if (isSideways) return { text: 'The market is undecided. Patience.', color: 'rgba(255,200,0,0.4)' };
    if (isStrong) return { text: 'Strong momentum. High quality setup.', color: 'rgba(0,255,136,0.5)' };
    return { text: 'The trend is clear. Choose your moment.', color: 'rgba(255,255,255,0.35)' };
  };

  const atm = getAtmosphere();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 4 — SIMULATION</Text>
        <Text style={styles.portfolio}>${portfolio.toFixed(0)}</Text>
      </View>

      {/* TRADE FLASH */}
      {tradeFlash && (
        <View style={[styles.flash, { borderColor: tradeFlash.includes('+') ? '#00ff88' : '#ff4444' }]}>
          <Text style={[styles.flashText, { color: tradeFlash.includes('+') ? '#00ff88' : '#ff4444' }]}>
            {tradeFlash}
          </Text>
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
            const isBuyCandle = i === buyIndex;
            const inSidewaysZone = i >= SIDEWAYS_START && i <= SIDEWAYS_END;

            return (
              <View key={i} style={[styles.candle, { left: i * (CANDLE_WIDTH + CANDLE_GAP) }]}>
                <View style={[styles.candleBody, {
                  top: bodyTop,
                  height: bodyHeight,
                  backgroundColor: inSidewaysZone
                    ? (isGreen ? 'rgba(0,255,136,0.5)' : 'rgba(255,60,60,0.5)')
                    : (isGreen ? '#00ff88' : 'rgba(255,60,60,0.85)'),
                  borderWidth: isBuyCandle ? 1 : 0,
                  borderColor: '#FFD700',
                }]} />
              </View>
            );
          })}
          {buyPrice !== null && (
            <View style={[styles.buyLine, { top: toY(buyPrice) }]}>
              <Text style={styles.buyLineLabel}>BUY @ ${buyPrice.toFixed(2)}</Text>
            </View>
          )}
        </View>

        <View style={styles.dataRow}>
          <View style={styles.dayPill}>
            <Text style={styles.dayText}>{stockData[currentIdx]?.date ?? ''}</Text>
          </View>
          <Text style={styles.tradesLeft}>TRADES REMAINING: {tradesLeft}</Text>
        </View>
      </View>

      {/* ATMOSPHERE */}
      <Text style={[styles.atmosphere, { color: atm.color }]}>{atm.text}</Text>

      {/* ACTIONS */}
      <View style={styles.actions}>
        {buyPrice === null ? (
          <>
            <TouchableOpacity
              style={[styles.buyBtn, tradesLeft === 0 && styles.btnDisabled]}
              onPress={handleBuy}
              disabled={tradesLeft === 0}
            >
              <Text style={styles.buyBtnText}>BUY — Take the Trade</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipText}>Skip this window →</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity style={styles.sellBtn} onPress={handleSell}>
            <Text style={styles.sellBtnText}>SELL — Lock in Profit</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* TRADE HISTORY */}
      {trades.length > 0 && (
        <View style={styles.tradeHistory}>
          {trades.map((t, i) => (
            <Text key={i} style={[styles.tradeHistoryItem, { color: t.profit >= 0 ? '#00ff88' : '#ff4444' }]}>
              Trade {i + 1}: {t.profit >= 0 ? '+' : ''}{t.profit.toFixed(1)}%
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.10)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2 },
  portfolio: { color: '#FFD700', fontWeight: '700', fontSize: 16 },
  flash: { marginHorizontal: 16, marginTop: 8, borderWidth: 1, borderRadius: 8, padding: 10, alignItems: 'center' },
  flashText: { fontSize: 16, fontWeight: '700', letterSpacing: 2 },
  chartWrap: { margin: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.10)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700' },
  buyLineLabel: { color: '#FFD700', fontSize: 9, position: 'absolute', right: 4, top: -14 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  dayText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  tradesLeft: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '600', letterSpacing: 1 },
  atmosphere: { textAlign: 'center', fontSize: 12, fontStyle: 'italic', marginHorizontal: 24, marginBottom: 16 },
  actions: { paddingHorizontal: 16, gap: 12 },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center' },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 18, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 15 },
  skipText: { color: 'rgba(255,255,255,0.3)', fontSize: 13, textAlign: 'center', marginTop: 4 },
  btnDisabled: { opacity: 0.3 },
  tradeHistory: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 16, paddingHorizontal: 16 },
  tradeHistoryItem: { fontSize: 13, fontWeight: '600' },
});
