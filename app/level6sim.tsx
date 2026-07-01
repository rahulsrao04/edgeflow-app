import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Oct 3', price: 213.02 },
  { date: 'Oct 10', price: 228.54 },
  { date: 'Oct 17', price: 227.07 },
  { date: 'Oct 24', price: 232.13 },
  { date: 'Oct 31', price: 224.97 },
  { date: 'Nov 7', price: 224.05 },
  { date: 'Nov 14', price: 241.68 },
  { date: 'Nov 21', price: 245.17 },
  { date: 'Nov 28', price: 255.14 },
  { date: 'Dec 5', price: 249.42 },
  { date: 'Dec 12', price: 243.62 },
  { date: 'Dec 19', price: 238.49 },
  { date: 'Dec 26', price: 239.82 },
  { date: 'Jan 3', price: 223.89 },
  { date: 'Jan 10', price: 232.90 },
  { date: 'Jan 17', price: 235.77 },
  { date: 'Jan 24', price: 240.35 },
  { date: 'Jan 31', price: 252.75 },
  { date: 'Feb 7', price: 267.56 },
  { date: 'Feb 14', price: 265.07 },
  { date: 'Feb 21', price: 252.26 },
  { date: 'Feb 28', price: 248.58 },
  { date: 'Mar 7', price: 255.47 },
  { date: 'Mar 14', price: 276.20 },
  { date: 'Mar 21', price: 275.87 },
  { date: 'Mar 28', price: 288.30 },
  { date: 'Apr 4', price: 287.18 },
  { date: 'Apr 11', price: 307.26 },
  { date: 'Apr 18', price: 285.76 },
  { date: 'Apr 25', price: 304.21 },
  { date: 'May 2', price: 303.56 },
  { date: 'May 9', price: 308.66 },
  { date: 'May 16', price: 318.49 },
  { date: 'May 23', price: 316.82 },
  { date: 'May 30', price: 328.39 },
  { date: 'Jun 6', price: 334.21 },
  { date: 'Jun 13', price: 340.54 },
  { date: 'Jun 20', price: 340.86 },
  { date: 'Jun 27', price: 330.11 },
  { date: 'Jul 4', price: 337.21 },
  { date: 'Jul 11', price: 351.47 },
  { date: 'Jul 18', price: 345.24 },
  { date: 'Jul 25', price: 337.99 },
  { date: 'Aug 1', price: 328.66 },
  { date: 'Aug 8', price: 316.02 },
  { date: 'Aug 15', price: 307.00 },
  { date: 'Aug 22', price: 316.49 },
  { date: 'Aug 29', price: 328.19 },
];

const PORTFOLIO_START = 10000;
const MAX_TRADES = 2;
const CANDLE_WIDTH = 6;
const CANDLE_GAP = 3;
const CHART_HEIGHT = 160;

const POSITION_OPTIONS = [
  { label: 'Conservative', pct: 0.10, display: '10%', color: 'rgba(0,255,136,0.08)' },
  { label: 'Moderate', pct: 0.25, display: '25%', color: 'rgba(255,255,255,0.03)' },
  { label: 'Aggressive', pct: 0.50, display: '50%', color: 'rgba(255,40,40,0.05)' },
];

const STOP_OPTIONS = [
  { label: 'Tight 5%', pct: 0.05, color: 'rgba(0,255,136,0.08)' },
  { label: 'Normal 10%', pct: 0.10, color: 'rgba(255,255,255,0.03)' },
  { label: 'None ⚠', pct: null, color: 'rgba(255,40,40,0.08)' },
];

const TARGET_OPTIONS = [
  { label: 'Conservative +10%', pct: 0.10 },
  { label: 'Balanced +20%', pct: 0.20 },
  { label: 'Ambitious +30%', pct: 0.30 },
];

export default function Level6Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [phase, setPhase] = useState<'checklist' | 'setup' | 'trading'>('checklist');
  const [checks, setChecks] = useState([false, false, false]);
  const [checklistTime, setChecklistTime] = useState(0);
  const [positionPct, setPositionPct] = useState<number>(0.10);
  const [stopPct, setStopPct] = useState<number | null>(0.05);
  const [targetPct, setTargetPct] = useState<number>(0.10);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [targetReached, setTargetReached] = useState(false);
  const [heldPastTarget, setHeldPastTarget] = useState(false);
  const [flash, setFlash] = useState<{ text: string; color: string } | null>(null);
  const intervalRef = useRef<any>(null);
  const checklistStartRef = useRef<number>(Date.now());

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 10;
  const maxPrice = Math.max(...prices) + 10;
  const priceRange = maxPrice - minPrice;
  const toY = (price: number) => CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  const currentIdx = visible - 1;
  const currentPrice = stockData[currentIdx]?.price ?? 0;

  const recentAvg = stockData.slice(Math.max(0, currentIdx - 5), currentIdx + 1).reduce((s, d) => s + d.price, 0) / Math.min(5, currentIdx + 1);
  const isPullback = currentPrice < recentAvg * 0.99;
  const trendUp = currentIdx >= 3 && stockData[currentIdx].price > stockData[currentIdx - 3].price;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        if (v >= stockData.length) { clearInterval(intervalRef.current); return stockData.length; }
        return v + 1;
      });
    }, 850);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (buyPrice !== null) {
      const posAmt = portfolio * positionPct;
      const shares = posAmt / buyPrice;
      const newPosValue = shares * currentPrice;
      const pctChange = (currentPrice - buyPrice) / buyPrice;

      if (stopPct !== null && pctChange <= -stopPct) {
        const loss = posAmt * stopPct;
        setPortfolio(prev => prev - loss);
        setFlash({ text: 'STOP LOSS TRIGGERED — Loss limited.', color: '#00ff88' });
        const t = { buyIndex: buyIndex!, sellIndex: currentIdx, profit: -stopPct * 100, stopTriggered: true, heldPastTarget: false, checklistTime };
        setTrades(prev => [...prev, t]);
        setBuyPrice(null); setBuyIndex(null);
        setPhase('checklist');
        setChecks([false, false, false]);
        checklistStartRef.current = Date.now();
        setTimeout(() => setFlash(null), 2500);
        return;
      }

      if (!targetReached && pctChange >= targetPct) {
        setTargetReached(true);
        setFlash({ text: 'TARGET REACHED — Do you want to exit?', color: '#FFD700' });
      }

      const newPortfolio = portfolio - posAmt + shares * currentPrice;
      setPortfolio(newPortfolio);
    }
  }, [visible, buyPrice]);

  const handleCheck = (i: number) => {
    const newChecks = [...checks];
    newChecks[i] = !newChecks[i];
    setChecks(newChecks);
  };

  const handleBuy = () => {
    if (buyPrice === null && trades.length < MAX_TRADES) {
      setBuyIndex(currentIdx);
      setBuyPrice(currentPrice);
      setTargetReached(false);
      setHeldPastTarget(false);
      setFlash(null);
    }
  };

  const handleSell = (exitedAtTarget: boolean) => {
    if (buyPrice !== null) {
      const profit = ((currentPrice - buyPrice) / buyPrice) * 100;
      const didHoldPast = targetReached && !exitedAtTarget;
      const t = { buyIndex: buyIndex!, sellIndex: currentIdx, profit, stopTriggered: false, heldPastTarget: didHoldPast, checklistTime };
      setTrades(prev => [...prev, t]);
      setFlash({ text: `Trade ${trades.length + 1}: ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}%`, color: profit >= 0 ? '#00ff88' : '#ff4444' });
      setBuyPrice(null); setBuyIndex(null);
      setTargetReached(false);
      setPhase('checklist');
      setChecks([false, false, false]);
      checklistStartRef.current = Date.now();
      setTimeout(() => setFlash(null), 2000);

      if (trades.length + 1 >= MAX_TRADES) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          router.push({
            pathname: '/level6results',
            params: {
              trades: JSON.stringify([...trades, t]),
              finalPortfolio: portfolio.toFixed(2),
            }
          });
        }, 2200);
      }
    }
  };

  const allChecked = checks.every(Boolean);

  const getAtmosphere = () => {
    if (buyPrice !== null && targetReached) return { text: 'Your target was hit. Do you stick to the plan?', color: 'rgba(255,200,0,0.6)' };
    if (buyPrice !== null) return { text: 'You have a plan. Execute it.', color: 'rgba(255,255,255,0.4)' };
    if (isPullback && trendUp) return { text: 'Checklist clear. This is a valid setup.', color: 'rgba(0,255,136,0.5)' };
    return { text: 'Analyse before you act.', color: 'rgba(255,255,255,0.3)' };
  };

  const atm = getAtmosphere();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 6 — SIMULATION</Text>
        <Text style={styles.portfolio}>${portfolio.toFixed(0)}</Text>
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
                  top: bodyTop, height: bodyHeight,
                  backgroundColor: isGreen ? '#00ff88' : 'rgba(255,60,60,0.85)',
                  borderWidth: isBuyCandle ? 1 : 0, borderColor: '#FFD700',
                }]} />
              </View>
            );
          })}
          {buyPrice !== null && (
            <View style={[styles.buyLine, { top: toY(buyPrice) }]}>
              <Text style={styles.buyLineLabel}>BUY @ ${buyPrice.toFixed(0)}</Text>
            </View>
          )}
        </View>

        <View style={styles.dataRow}>
          <View style={styles.dayPill}><Text style={styles.dayText}>{stockData[currentIdx]?.date}</Text></View>
          <View style={styles.miniPanels}>
            <View style={styles.miniPanel}>
              <Text style={styles.miniLabel}>TREND</Text>
              <Text style={[styles.miniValue, { color: trendUp ? '#00ff88' : '#ff4444' }]}>{trendUp ? '↑' : '↓'}</Text>
            </View>
            <View style={styles.miniPanel}>
              <Text style={styles.miniLabel}>ENTRY</Text>
              <Text style={[styles.miniValue, { color: isPullback ? '#00ff88' : '#FFD700', fontSize: 10 }]}>
                {isPullback ? 'PULLBACK ✓' : 'NEUTRAL'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <Text style={[styles.atmosphere, { color: atm.color }]}>{atm.text}</Text>

      {buyPrice === null && phase === 'checklist' && trades.length < MAX_TRADES && (
        <View style={styles.checklistBox}>
          <Text style={styles.checklistTitle}>STRATEGY CHECK</Text>
          {['Trend is clear and I\'m trading with it', 'This is a pullback entry not a chase', 'I have set my position size and stop loss'].map((item, i) => (
            <TouchableOpacity key={i} style={styles.checkItem} onPress={() => handleCheck(i)}>
              <View style={[styles.checkbox, checks[i] && styles.checkboxDone]}>
                {checks[i] && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkLabel}>{item}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.nextBtn, !allChecked && styles.btnDisabled]}
            onPress={() => { if (allChecked) { setChecklistTime(Math.floor((Date.now() - checklistStartRef.current) / 1000)); setPhase('setup'); } }}
            disabled={!allChecked}
          >
            <Text style={styles.nextBtnText}>SET RISK PARAMETERS →</Text>
          </TouchableOpacity>
        </View>
      )}

      {buyPrice === null && phase === 'setup' && (
        <View style={styles.setupBox}>
          <View style={styles.setupRow}>
            {POSITION_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, { backgroundColor: opt.color }, positionPct === opt.pct && styles.setupChipSelected]} onPress={() => setPositionPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.display}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.setupRow}>
            {STOP_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, { backgroundColor: opt.color }, stopPct === opt.pct && styles.setupChipSelected]} onPress={() => setStopPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.setupRow}>
            {TARGET_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, targetPct === opt.pct && styles.setupChipSelected]} onPress={() => setTargetPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.label.split(' ')[1]}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.buyBtn} onPress={() => { setPhase('trading'); handleBuy(); }}>
            <Text style={styles.buyBtnText}>BUY — Execute Strategy</Text>
          </TouchableOpacity>
        </View>
      )}

      {buyPrice !== null && (
        <View style={styles.actions}>
          {targetReached ? (
            <View style={styles.targetActions}>
              <TouchableOpacity style={styles.exitBtn} onPress={() => handleSell(true)}>
                <Text style={styles.exitBtnText}>EXIT NOW ✓</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.holdBtn} onPress={() => { setTargetReached(false); setHeldPastTarget(true); setFlash(null); }}>
                <Text style={styles.holdBtnText}>HOLD FOR MORE</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.sellBtn} onPress={() => handleSell(false)}>
              <Text style={styles.sellBtnText}>SELL — Close Position</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {trades.length > 0 && (
        <View style={styles.tradeHistory}>
          {trades.map((t, i) => (
            <Text key={i} style={[styles.tradeItem, { color: t.profit >= 0 ? '#00ff88' : '#ff4444' }]}>
              T{i + 1}: {t.profit >= 0 ? '+' : ''}{t.profit.toFixed(1)}%
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.12)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2 },
  portfolio: { color: '#FFD700', fontWeight: '700', fontSize: 16 },
  flash: { marginHorizontal: 16, marginTop: 8, borderWidth: 1, borderRadius: 8, padding: 10, alignItems: 'center' },
  flashText: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  chartWrap: { margin: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.12)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700' },
  buyLineLabel: { color: '#FFD700', fontSize: 9, position: 'absolute', right: 4, top: -14 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  dayText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  miniPanels: { flexDirection: 'row', gap: 12 },
  miniPanel: { alignItems: 'center' },
  miniLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 9, letterSpacing: 1 },
  miniValue: { fontSize: 16, fontWeight: '700' },
  atmosphere: { textAlign: 'center', fontSize: 12, fontStyle: 'italic', marginHorizontal: 24, marginBottom: 8 },
  checklistBox: { marginHorizontal: 16, borderWidth: 1, borderColor: 'rgba(0,255,136,0.15)', borderRadius: 12, padding: 16 },
  checklistTitle: { color: 'rgba(0,136,255,0.8)', fontSize: 10, letterSpacing: 3, marginBottom: 14 },
  checkItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 4, borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  checkboxDone: { backgroundColor: '#00ff88', borderColor: '#00ff88' },
  checkmark: { color: '#000000', fontSize: 13, fontWeight: '700' },
  checkLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13, flex: 1 },
  nextBtn: { backgroundColor: '#00ff88', borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 8 },
  nextBtnText: { color: '#000000', fontWeight: '700', fontSize: 13 },
  setupBox: { marginHorizontal: 16, gap: 8 },
  setupRow: { flexDirection: 'row', gap: 8 },
  setupChip: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,255,136,0.15)', borderRadius: 8, padding: 10, alignItems: 'center' },
  setupChipSelected: { borderColor: '#00ff88' },
  setupChipText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 4 },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 14 },
  actions: { paddingHorizontal: 16 },
  targetActions: { flexDirection: 'row', gap: 12 },
  exitBtn: { flex: 1, backgroundColor: '#00ff88', borderRadius: 12, padding: 16, alignItems: 'center' },
  exitBtnText: { color: '#000000', fontWeight: '700', fontSize: 14 },
  holdBtn: { flex: 1, borderWidth: 1, borderColor: '#FFD700', borderRadius: 12, padding: 16, alignItems: 'center' },
  holdBtnText: { color: '#FFD700', fontWeight: '700', fontSize: 14 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 18, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 15 },
  btnDisabled: { opacity: 0.3 },
  tradeHistory: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 12 },
  tradeItem: { fontSize: 13, fontWeight: '600' },
});
