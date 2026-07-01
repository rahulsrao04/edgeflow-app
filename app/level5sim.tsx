import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Feb 1', price: 323.00 },
  { date: 'Feb 8', price: 287.11 },
  { date: 'Feb 15', price: 220.18 },
  { date: 'Feb 22', price: 208.94 },
  { date: 'Mar 1', price: 203.85 },
  { date: 'Mar 8', price: 193.54 },
  { date: 'Mar 15', price: 209.04 },
  { date: 'Mar 22', price: 220.57 },
  { date: 'Mar 29', price: 233.69 },
  { date: 'Apr 5', price: 222.36 },
  { date: 'Apr 12', price: 205.73 },
  { date: 'Apr 19', price: 196.64 },
  { date: 'Apr 26', price: 169.27 },
  { date: 'May 3', price: 188.63 },
  { date: 'May 10', price: 198.18 },
  { date: 'May 17', price: 191.74 },
  { date: 'May 24', price: 176.22 },
  { date: 'May 31', price: 193.86 },
  { date: 'Jun 7', price: 178.75 },
  { date: 'Jun 14', price: 159.86 },
  { date: 'Jun 21', price: 155.86 },
  { date: 'Jun 28', price: 153.54 },
  { date: 'Jul 5', price: 158.48 },
  { date: 'Jul 12', price: 155.69 },
  { date: 'Jul 19', price: 169.27 },
  { date: 'Jul 26', price: 160.60 },
  { date: 'Aug 2', price: 169.32 },
  { date: 'Aug 9', price: 177.42 },
  { date: 'Aug 16', price: 187.48 },
  { date: 'Aug 23', price: 170.11 },
  { date: 'Aug 30', price: 160.22 },
  { date: 'Sep 6', price: 153.56 },
  { date: 'Sep 13', price: 144.04 },
  { date: 'Sep 20', price: 137.96 },
  { date: 'Sep 27', price: 131.90 },
  { date: 'Oct 4', price: 127.97 },
  { date: 'Oct 11', price: 126.47 },
  { date: 'Oct 18', price: 127.97 },
  { date: 'Oct 25', price: 88.09 },
];

const FALSE_RECOVERY_1 = 6;
const FALSE_RECOVERY_2 = 26;
const PORTFOLIO_START = 10000;
const MAX_TRADES = 3;
const CANDLE_WIDTH = 7;
const CANDLE_GAP = 3;
const CHART_HEIGHT = 170;

const POSITION_OPTIONS = [
  { label: 'Conservative', pct: 0.10, display: '10% ($1,000)', color: 'rgba(0,255,136,0.08)' },
  { label: 'Moderate', pct: 0.25, display: '25% ($2,500)', color: 'rgba(255,255,255,0.03)' },
  { label: 'Aggressive', pct: 0.50, display: '50% ($5,000)', color: 'rgba(255,40,40,0.05)' },
];

const STOP_OPTIONS = [
  { label: 'Tight', pct: 0.05, display: 'Exit if down 5%', color: 'rgba(0,255,136,0.08)' },
  { label: 'Normal', pct: 0.10, display: 'Exit if down 10%', color: 'rgba(255,255,255,0.03)' },
  { label: 'None', pct: null, display: 'I\'ll decide manually', color: 'rgba(255,40,40,0.05)' },
];

export default function Level5Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [positionPct, setPositionPct] = useState<number | null>(null);
  const [stopPct, setStopPct] = useState<number | null | 'none'>('none');
  const [setupDone, setSetupDone] = useState(false);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [trades, setTrades] = useState<{ buyIndex: number; sellIndex: number; profit: number; positionPct: number; stopUsed: boolean }[]>([]);
  const [stopTriggered, setStopTriggered] = useState(false);
  const [flash, setFlash] = useState<{ text: string; color: string } | null>(null);
  const [positionChoice, setPositionChoice] = useState<string>('');
  const [stopChoice, setStopChoice] = useState<string>('');
  const intervalRef = useRef<any>(null);

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 10;
  const maxPrice = Math.max(...prices) + 10;
  const priceRange = maxPrice - minPrice;
  const toY = (price: number) => CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  const currentIdx = visible - 1;
  const currentPrice = stockData[currentIdx]?.price ?? 0;
  const isFalseRecovery = currentIdx >= FALSE_RECOVERY_1 && currentIdx <= FALSE_RECOVERY_2;
  const portfolioRatio = portfolio / PORTFOLIO_START;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        if (v >= stockData.length) { clearInterval(intervalRef.current); return stockData.length; }
        return v + 1;
      });
    }, 900);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (buyPrice !== null && !stopTriggered) {
      const posAmt = portfolio * (positionPct ?? 0.25);
      const shares = posAmt / buyPrice;
      const newPosValue = shares * currentPrice;
      const change = newPosValue - posAmt;
      const newPortfolio = portfolio - posAmt + newPosValue;

      if (stopPct !== null && stopPct !== 'none') {
        const pctChange = (currentPrice - buyPrice) / buyPrice;
        if (pctChange <= -(stopPct as number)) {
          setStopTriggered(true);
          setFlash({ text: 'STOP LOSS TRIGGERED — Position closed. Loss limited.', color: '#00ff88' });
          const lossAmt = posAmt * (stopPct as number);
          setPortfolio(prev => prev - lossAmt);
          const newTrade = { buyIndex: buyIndex!, sellIndex: currentIdx, profit: -(stopPct as number) * 100, positionPct: positionPct!, stopUsed: true };
          setTrades(prev => [...prev, newTrade]);
          setBuyPrice(null);
          setBuyIndex(null);
          setSetupDone(false);
          setStopTriggered(false);
          setTimeout(() => setFlash(null), 3000);
          return;
        }
      }
      setPortfolio(newPortfolio);
    }
  }, [visible, buyPrice]);

  const handleBuy = () => {
    if (buyPrice === null && trades.length < MAX_TRADES) {
      setBuyIndex(currentIdx);
      setBuyPrice(currentPrice);
    }
  };

  const handleSell = () => {
    if (buyPrice !== null) {
      const posAmt = PORTFOLIO_START * (positionPct ?? 0.25);
      const profit = ((currentPrice - buyPrice) / buyPrice) * 100;
      const newTrade = { buyIndex: buyIndex!, sellIndex: currentIdx, profit, positionPct: positionPct!, stopUsed: stopPct !== 'none' && stopPct !== null };
      setTrades(prev => [...prev, newTrade]);
      setFlash({ text: `Trade ${trades.length + 1}: ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}%`, color: profit >= 0 ? '#00ff88' : '#ff4444' });
      setBuyPrice(null);
      setBuyIndex(null);
      setSetupDone(false);
      setPositionPct(null);
      setStopPct('none');
      setTimeout(() => setFlash(null), 2000);

      if (trades.length + 1 >= MAX_TRADES) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          router.push({
            pathname: '/level5results',
            params: {
              trades: JSON.stringify([...trades, newTrade]),
              finalPortfolio: portfolio.toFixed(2),
              positionChoice,
              stopChoice,
            }
          });
        }, 2200);
      }
    }
  };

  const getAtmosphere = () => {
    if (portfolioRatio < 0.70 && buyPrice !== null) return { text: "You've lost over 30% of your portfolio. Risk management prevents this.", color: 'rgba(255,60,60,0.8)' };
    if (currentIdx <= 5) return { text: 'The market is falling hard. Are you prepared?', color: 'rgba(255,60,60,0.5)' };
    if (isFalseRecovery) return { text: 'This looks like a recovery. Is it?', color: 'rgba(255,200,0,0.5)' };
    return { text: 'The market is relentless. Manage your risk.', color: 'rgba(255,255,255,0.35)' };
  };

  const atm = getAtmosphere();

  if (!setupDone) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>LEVEL 5 — SIMULATION</Text>
          <Text style={[styles.portfolio, { color: portfolioRatio < 1 ? 'rgba(255,80,80,1)' : portfolioRatio === 1 ? '#FFFFFF' : '#FFD700' }]}>
            ${portfolio.toFixed(0)}
          </Text>
        </View>

        <View style={styles.setupContainer}>
          <Text style={styles.setupTitle}>Before you trade, set your risk.</Text>

          <Text style={styles.setupLabel}>HOW MUCH TO RISK?</Text>
          {POSITION_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.label}
              style={[styles.setupCard, { backgroundColor: opt.color }, positionPct === opt.pct && styles.setupCardSelected]}
              onPress={() => { setPositionPct(opt.pct); setPositionChoice(opt.label); }}
            >
              <Text style={styles.setupCardTitle}>{opt.label}</Text>
              <Text style={styles.setupCardSub}>{opt.display}</Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.setupLabel, { marginTop: 20 }]}>SET YOUR STOP LOSS:</Text>
          {STOP_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.label}
              style={[styles.setupCard, { backgroundColor: opt.color }, stopPct === opt.pct && styles.setupCardSelected]}
              onPress={() => { setStopPct(opt.pct); setStopChoice(opt.label); }}
            >
              <Text style={styles.setupCardTitle}>{opt.label}</Text>
              <Text style={styles.setupCardSub}>{opt.display}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.confirmBtn, (!positionPct || stopPct === 'none') && styles.btnDisabled]}
            onPress={() => { if (positionPct && stopPct !== 'none') setSetupDone(true); }}
            disabled={!positionPct || stopPct === 'none'}
          >
            <Text style={styles.confirmBtnText}>CONFIRM RISK SETTINGS →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 5 — SIMULATION</Text>
        <Text style={[styles.portfolio, { color: portfolioRatio < 1 ? 'rgba(255,80,80,1)' : portfolioRatio === 1 ? '#FFFFFF' : '#FFD700' }]}>
          ${portfolio.toFixed(0)}
        </Text>
      </View>

      {flash && (
        <View style={[styles.flash, { borderColor: flash.color }]}>
          <Text style={[styles.flashText, { color: flash.color }]}>{flash.text}</Text>
        </View>
      )}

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
            return (
              <View key={i} style={[styles.candle, { left: i * (CANDLE_WIDTH + CANDLE_GAP) }]}>
                <View style={[styles.candleBody, {
                  top: bodyTop,
                  height: bodyHeight,
                  backgroundColor: isGreen ? '#00ff88' : 'rgba(255,40,40,0.9)',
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
          <Text style={styles.tradesLeft}>TRADES REMAINING: {MAX_TRADES - trades.length}</Text>
        </View>
      </View>

      <Text style={[styles.atmosphere, { color: atm.color }]}>{atm.text}</Text>

      <View style={styles.actions}>
        {buyPrice === null ? (
          <TouchableOpacity
            style={[styles.buyBtn, trades.length >= MAX_TRADES && styles.btnDisabled]}
            onPress={handleBuy}
            disabled={trades.length >= MAX_TRADES}
          >
            <Text style={styles.buyBtnText}>BUY — Enter Position</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.sellBtn} onPress={handleSell}>
            <Text style={styles.sellBtnText}>SELL — Close Position</Text>
          </TouchableOpacity>
        )}
      </View>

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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.11)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2 },
  portfolio: { fontWeight: '700', fontSize: 16 },
  setupContainer: { padding: 24, flex: 1 },
  setupTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginBottom: 24, textAlign: 'center' },
  setupLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: 2, marginBottom: 12 },
  setupCard: { borderWidth: 1, borderColor: 'rgba(0,255,136,0.1)', borderRadius: 10, padding: 16, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  setupCardSelected: { borderColor: '#00ff88' },
  setupCardTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  setupCardSub: { color: 'rgba(255,255,255,0.4)', fontSize: 12 },
  confirmBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 24 },
  confirmBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  btnDisabled: { opacity: 0.3 },
  flash: { marginHorizontal: 16, marginTop: 8, borderWidth: 1, borderRadius: 8, padding: 10, alignItems: 'center' },
  flashText: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  chartWrap: { margin: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.11)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700' },
  buyLineLabel: { color: '#FFD700', fontSize: 9, position: 'absolute', right: 4, top: -14 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  dayText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  tradesLeft: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '600' },
  atmosphere: { textAlign: 'center', fontSize: 12, fontStyle: 'italic', marginHorizontal: 24, marginBottom: 16 },
  actions: { paddingHorizontal: 16 },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center' },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 15 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 18, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 15 },
  tradeHistory: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 16, paddingHorizontal: 16 },
  tradeHistoryItem: { fontSize: 13, fontWeight: '600' },
});
