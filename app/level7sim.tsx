import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const stockData = [
  { date: 'Aug 1', price: 412.00 },
  { date: 'Aug 8', price: 428.38 },
  { date: 'Aug 15', price: 426.41 },
  { date: 'Aug 22', price: 411.64 },
  { date: 'Aug 29', price: 392.86 },
  { date: 'Sep 6', price: 394.22 },
  { date: 'Sep 13', price: 386.26 },
  { date: 'Sep 20', price: 374.42 },
  { date: 'Sep 27', price: 357.33 },
  { date: 'Oct 4', price: 365.88 },
  { date: 'Oct 11', price: 352.52 },
  { date: 'Oct 18', price: 364.50 },
  { date: 'Oct 25', price: 374.78 },
  { date: 'Nov 1', price: 384.52 },
  { date: 'Nov 8', price: 372.00 },
  { date: 'Nov 15', price: 390.94 },
  { date: 'Nov 22', price: 397.82 },
  { date: 'Nov 29', price: 394.33 },
  { date: 'Dec 6', price: 385.83 },
  { date: 'Dec 13', price: 393.91 },
  { date: 'Dec 20', price: 375.55 },
  { date: 'Dec 27', price: 382.41 },
  { date: 'Jan 3', price: 380.33 },
  { date: 'Jan 10', price: 388.22 },
  { date: 'Jan 17', price: 390.59 },
  { date: 'Jan 24', price: 399.14 },
  { date: 'Jan 31', price: 411.74 },
  { date: 'Feb 7', price: 412.35 },
  { date: 'Feb 14', price: 409.97 },
  { date: 'Feb 21', price: 397.38 },
  { date: 'Feb 28', price: 396.44 },
  { date: 'Mar 7', price: 390.60 },
  { date: 'Mar 14', price: 396.98 },
  { date: 'Mar 21', price: 403.84 },
  { date: 'Mar 28', price: 411.58 },
  { date: 'Apr 4', price: 410.59 },
  { date: 'Apr 11', price: 413.07 },
  { date: 'Apr 18', price: 414.09 },
  { date: 'Apr 25', price: 407.55 },
  { date: 'Apr 28', price: 415.00 },
];

const PORTFOLIO_START = 10000;
const MAX_TRADES = 4;
const CANDLE_WIDTH = 6;
const CANDLE_GAP = 2;
const CHART_HEIGHT = 150;

const POSITION_OPTIONS = [
  { label: 'Conservative', pct: 0.10, display: '10%' },
  { label: 'Moderate', pct: 0.25, display: '25%' },
  { label: 'Aggressive', pct: 0.50, display: '50%' },
];

const STOP_OPTIONS = [
  { label: 'Tight 5%', pct: 0.05 },
  { label: 'Normal 10%', pct: 0.10 },
  { label: 'None ⚠', pct: null },
];

const TARGET_OPTIONS = [
  { label: '+8%', pct: 0.08 },
  { label: '+15%', pct: 0.15 },
  { label: '+25%', pct: 0.25 },
];

function getMarketCondition(data: typeof stockData, idx: number) {
  if (idx < 3) return { label: 'TRENDING ↓', color: '#ff4444' };
  const slice = data.slice(Math.max(0, idx - 4), idx + 1);
  const first = slice[0].price;
  const last = slice[slice.length - 1].price;
  const change = (last - first) / first;
  const volatility = Math.max(...slice.map(d => d.price)) - Math.min(...slice.map(d => d.price));
  const avgPrice = slice.reduce((s, d) => s + d.price, 0) / slice.length;
  if (volatility / avgPrice > 0.05) return { label: 'VOLATILE ⚡', color: '#FFFFFF' };
  if (change > 0.02) return { label: 'TRENDING ↑', color: '#00ff88' };
  if (change < -0.02) return { label: 'TRENDING ↓', color: '#ff4444' };
  return { label: 'CHOPPY ↔', color: '#FFD700' };
}

function getAtmosphereText(condition: string, buyPrice: number | null) {
  if (buyPrice !== null) return { text: 'You have a plan. Execute it.', color: 'rgba(255,255,255,0.4)' };
  if (condition === 'TRENDING ↑') return { text: 'Clear momentum. Your strategy should be clear too.', color: 'rgba(0,255,136,0.5)' };
  if (condition === 'TRENDING ↓') return { text: 'Discipline. Wait for the turn.', color: 'rgba(255,100,100,0.45)' };
  if (condition === 'CHOPPY ↔') return { text: 'No clear direction. Is this a trade worth taking?', color: 'rgba(255,200,0,0.5)' };
  return { text: 'Volatile conditions. Manage your risk carefully.', color: 'rgba(255,255,255,0.35)' };
}

export default function Level7Sim() {
  const router = useRouter();
  const [visible, setVisible] = useState(1);
  const [portfolio, setPortfolio] = useState(PORTFOLIO_START);
  const [phase, setPhase] = useState<'checklist' | 'setup' | 'trading'>('checklist');
  const [checks, setChecks] = useState([false, false, false]);
  const [positionPct, setPositionPct] = useState(0.10);
  const [stopPct, setStopPct] = useState<number | null>(0.05);
  const [targetPct, setTargetPct] = useState(0.15);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [targetReached, setTargetReached] = useState(false);
  const [flash, setFlash] = useState<{ text: string; color: string } | null>(null);
  const [trendAnswer, setTrendAnswer] = useState<string | null>(null);
  const [showTrendQ, setShowTrendQ] = useState(false);
  const [portfolioHistory, setPortfolioHistory] = useState<number[]>([PORTFOLIO_START]);
  const intervalRef = useRef<any>(null);
  const checklistStartRef = useRef(Date.now());

  const prices = stockData.map(d => d.price);
  const minPrice = Math.min(...prices) - 10;
  const maxPrice = Math.max(...prices) + 10;
  const priceRange = maxPrice - minPrice;
  const toY = (price: number) => CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;

  const currentIdx = visible - 1;
  const currentPrice = stockData[currentIdx]?.price ?? 0;
  const condition = getMarketCondition(stockData, currentIdx);
  const atm = getAtmosphereText(condition.label, buyPrice);
  const portfolioRatio = portfolio / PORTFOLIO_START;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisible(v => {
        const next = v + 1;
        if (next >= stockData.length) { clearInterval(intervalRef.current); return stockData.length; }
        if (next === 8 && !trendAnswer) setShowTrendQ(true);
        return next;
      });
    }, 800);
    return () => clearInterval(intervalRef.current);
  }, [trendAnswer]);

  useEffect(() => {
    setPortfolioHistory(prev => [...prev, portfolio]);
    if (buyPrice !== null) {
      const posAmt = PORTFOLIO_START * positionPct;
      const shares = posAmt / buyPrice;
      const newPosValue = shares * currentPrice;
      const pctChange = (currentPrice - buyPrice) / buyPrice;
      if (stopPct !== null && pctChange <= -stopPct) {
        const loss = posAmt * stopPct;
        setPortfolio(prev => prev - loss);
        setFlash({ text: 'STOP LOSS TRIGGERED — Loss limited.', color: '#00ff88' });
        const t = { buyIndex: buyIndex!, sellIndex: currentIdx, profit: -stopPct * 100, stopTriggered: true, condition: condition.label, positionPct };
        setTrades(prev => [...prev, t]);
        setBuyPrice(null); setBuyIndex(null); setPhase('checklist');
        setChecks([false, false, false]); checklistStartRef.current = Date.now();
        setTimeout(() => setFlash(null), 2500);
        return;
      }
      if (!targetReached && pctChange >= targetPct) {
        setTargetReached(true);
        setFlash({ text: 'TARGET REACHED — Do you want to exit?', color: '#FFD700' });
      }
      setPortfolio(PORTFOLIO_START - posAmt + shares * currentPrice);
    }
  }, [visible]);

  const handleCheck = (i: number) => {
    const n = [...checks]; n[i] = !n[i]; setChecks(n);
  };

  const handleBuy = () => {
    if (buyPrice === null && trades.length < MAX_TRADES) {
      setBuyIndex(currentIdx);
      setBuyPrice(currentPrice);
      setTargetReached(false);
      setFlash(null);
    }
  };

  const handleSell = (atTarget: boolean) => {
    if (buyPrice !== null) {
      const profit = ((currentPrice - buyPrice) / buyPrice) * 100;
      const t = { buyIndex: buyIndex!, sellIndex: currentIdx, profit, stopTriggered: false, heldPastTarget: targetReached && !atTarget, condition: condition.label, positionPct, checklistTime: Math.floor((Date.now() - checklistStartRef.current) / 1000) };
      setTrades(prev => [...prev, t]);
      setFlash({ text: `Trade ${trades.length + 1}: ${profit >= 0 ? '+' : ''}${profit.toFixed(1)}%`, color: profit >= 0 ? '#00ff88' : '#ff4444' });
      setBuyPrice(null); setBuyIndex(null); setTargetReached(false);
      setPhase('checklist'); setChecks([false, false, false]); checklistStartRef.current = Date.now();
      setTimeout(() => setFlash(null), 2000);

      if (trades.length + 1 >= MAX_TRADES) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          router.push({
            pathname: '/level7results',
            params: {
              trades: JSON.stringify([...trades, t]),
              finalPortfolio: portfolio.toFixed(2),
              trendCorrect: (trendAnswer === 'down').toString(),
            }
          });
        }, 2200);
      }
    }
  };

  const allChecked = checks.every(Boolean);
  const miniHistory = portfolioHistory.slice(-20);
  const miniMin = Math.min(...miniHistory);
  const miniMax = Math.max(...miniHistory);
  const miniRange = miniMax - miniMin || 1;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL 7 — FINAL</Text>
        <Text style={[styles.portfolio, { color: portfolioRatio < 1 ? 'rgba(255,80,80,1)' : portfolioRatio === 1 ? '#FFFFFF' : '#FFD700' }]}>
          ${portfolio.toFixed(0)}
        </Text>
      </View>

      {flash && (
        <View style={[styles.flash, { borderColor: flash.color }]}>
          <Text style={[styles.flashText, { color: flash.color }]}>{flash.text}</Text>
        </View>
      )}

      {showTrendQ && !trendAnswer && (
        <View style={styles.trendQ}>
          <Text style={styles.trendQText}>What is the current market direction?</Text>
          <View style={styles.trendOptions}>
            <TouchableOpacity style={styles.trendOpt} onPress={() => { setTrendAnswer('up'); setShowTrendQ(false); setFlash({ text: 'Identified: Uptrend ✓', color: '#00ff88' }); setTimeout(() => setFlash(null), 1500); }}>
              <Text style={styles.trendOptText}>↑ Uptrend</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.trendOpt} onPress={() => { setTrendAnswer('down'); setShowTrendQ(false); setFlash({ text: 'Identified: Downtrend ✓', color: '#00ff88' }); setTimeout(() => setFlash(null), 1500); }}>
              <Text style={styles.trendOptText}>↓ Downtrend</Text>
            </TouchableOpacity>
          </View>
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
                  backgroundColor: isGreen ? '#00ff88' : 'rgba(255,40,40,0.9)',
                  borderWidth: isBuyCandle ? 1 : 0, borderColor: '#FFD700',
                }]} />
              </View>
            );
          })}
          {buyPrice !== null && (
            <View style={[styles.buyLine, { top: toY(buyPrice) }]}>
              <Text style={styles.buyLineLabel}>${buyPrice.toFixed(0)}</Text>
            </View>
          )}

          {/* MINI P&L GRAPH */}
          <View style={styles.miniGraph}>
            {miniHistory.map((val, i) => {
              const h = ((val - miniMin) / miniRange) * 36;
              const isUp = i > 0 && val >= miniHistory[i - 1];
              return (
                <View key={i} style={[styles.miniBar, { height: Math.max(h, 2), backgroundColor: isUp ? '#00ff88' : '#ff4444', bottom: 0, left: i * 4 }]} />
              );
            })}
          </View>
        </View>

        <View style={styles.dataRow}>
          <View style={styles.dayPill}><Text style={styles.dayText}>{stockData[currentIdx]?.date}</Text></View>
          <Text style={[styles.conditionText, { color: condition.color }]}>{condition.label}</Text>
          <Text style={styles.tradesLeft}>T: {MAX_TRADES - trades.length} left</Text>
        </View>
      </View>

      <Text style={[styles.atmosphere, { color: atm.color }]}>{atm.text}</Text>

      {buyPrice === null && phase === 'checklist' && trades.length < MAX_TRADES && (
        <View style={styles.checklistBox}>
          <Text style={styles.checklistTitle}>STRATEGY CHECK</Text>
          {['Trend is clear and I\'m trading with it', 'This is a pullback entry not a chase', 'Risk parameters are set'].map((item, i) => (
            <TouchableOpacity key={i} style={styles.checkItem} onPress={() => handleCheck(i)}>
              <View style={[styles.checkbox, checks[i] && styles.checkboxDone]}>
                {checks[i] && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkLabel}>{item}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.nextBtn, !allChecked && styles.btnDisabled]}
            onPress={() => { if (allChecked) setPhase('setup'); }}
            disabled={!allChecked}
          >
            <Text style={styles.nextBtnText}>SET PARAMETERS →</Text>
          </TouchableOpacity>
        </View>
      )}

      {buyPrice === null && phase === 'setup' && (
        <View style={styles.setupBox}>
          <View style={styles.setupRow}>
            {POSITION_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, positionPct === opt.pct && styles.setupChipSelected]} onPress={() => setPositionPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.display}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.setupRow}>
            {STOP_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, stopPct === opt.pct && styles.setupChipSelected]} onPress={() => setStopPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.setupRow}>
            {TARGET_OPTIONS.map(opt => (
              <TouchableOpacity key={opt.label} style={[styles.setupChip, targetPct === opt.pct && styles.setupChipSelected]} onPress={() => setTargetPct(opt.pct)}>
                <Text style={styles.setupChipText}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.buyBtn} onPress={() => { setPhase('trading'); handleBuy(); }}>
            <Text style={styles.buyBtnText}>BUY — Enter Position</Text>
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
              <TouchableOpacity style={styles.holdBtn} onPress={() => { setTargetReached(false); setFlash(null); }}>
                <Text style={styles.holdBtnText}>HOLD MORE</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 12, borderBottomWidth: 1, borderColor: 'rgba(0,255,136,0.13)' },
  back: { color: 'rgba(255,255,255,0.5)', fontSize: 20 },
  headerTitle: { color: 'rgba(255,215,0,0.7)', fontSize: 11, letterSpacing: 2, fontWeight: '600' },
  portfolio: { fontWeight: '700', fontSize: 16 },
  flash: { marginHorizontal: 16, marginTop: 6, borderWidth: 1, borderRadius: 8, padding: 8, alignItems: 'center' },
  flashText: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
  trendQ: { marginHorizontal: 16, marginTop: 6, borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', borderRadius: 10, padding: 12 },
  trendQText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, textAlign: 'center', marginBottom: 8 },
  trendOptions: { flexDirection: 'row', gap: 8 },
  trendOpt: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', borderRadius: 8, padding: 10, alignItems: 'center' },
  trendOptText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  chartWrap: { margin: 12, borderWidth: 1, borderColor: 'rgba(0,255,136,0.13)', borderRadius: 12, overflow: 'hidden' },
  chart: { height: CHART_HEIGHT, backgroundColor: '#050505', position: 'relative' },
  candle: { position: 'absolute', width: CANDLE_WIDTH },
  candleBody: { position: 'absolute', width: CANDLE_WIDTH, borderRadius: 2 },
  buyLine: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#FFD700' },
  buyLineLabel: { color: '#FFD700', fontSize: 8, position: 'absolute', right: 4, top: -12 },
  miniGraph: { position: 'absolute', right: 4, bottom: 4, width: 80, height: 40 },
  miniBar: { position: 'absolute', width: 3, borderRadius: 1 },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, backgroundColor: '#050505' },
  dayPill: { backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  dayText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  conditionText: { fontSize: 11, fontWeight: '600', letterSpacing: 1 },
  tradesLeft: { color: 'rgba(255,255,255,0.4)', fontSize: 11 },
  atmosphere: { textAlign: 'center', fontSize: 11, fontStyle: 'italic', marginHorizontal: 24, marginBottom: 6 },
  checklistBox: { marginHorizontal: 12, borderWidth: 1, borderColor: 'rgba(0,255,136,0.15)', borderRadius: 12, padding: 14 },
  checklistTitle: { color: 'rgba(0,136,255,0.8)', fontSize: 9, letterSpacing: 3, marginBottom: 12 },
  checkItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', marginRight: 10, alignItems: 'center', justifyContent: 'center' },
  checkboxDone: { backgroundColor: '#00ff88', borderColor: '#00ff88' },
  checkmark: { color: '#000000', fontSize: 12, fontWeight: '700' },
  checkLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, flex: 1 },
  nextBtn: { backgroundColor: '#00ff88', borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 8 },
  nextBtnText: { color: '#000000', fontWeight: '700', fontSize: 12 },
  setupBox: { marginHorizontal: 12, gap: 6 },
  setupRow: { flexDirection: 'row', gap: 6 },
  setupChip: { flex: 1, borderWidth: 1, borderColor: 'rgba(0,255,136,0.15)', borderRadius: 8, padding: 8, alignItems: 'center' },
  setupChipSelected: { borderColor: '#00ff88' },
  setupChipText: { color: '#FFFFFF', fontSize: 10, fontWeight: '600', textAlign: 'center' },
  buyBtn: { backgroundColor: '#00ff88', borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 2 },
  buyBtnText: { color: '#000000', fontWeight: '700', fontSize: 13 },
  actions: { paddingHorizontal: 12, marginTop: 4 },
  targetActions: { flexDirection: 'row', gap: 10 },
  exitBtn: { flex: 1, backgroundColor: '#00ff88', borderRadius: 12, padding: 14, alignItems: 'center' },
  exitBtnText: { color: '#000000', fontWeight: '700', fontSize: 13 },
  holdBtn: { flex: 1, borderWidth: 1, borderColor: '#FFD700', borderRadius: 12, padding: 14, alignItems: 'center' },
  holdBtnText: { color: '#FFD700', fontWeight: '700', fontSize: 13 },
  sellBtn: { borderWidth: 1, borderColor: 'rgba(255,80,80,0.6)', borderRadius: 14, padding: 16, alignItems: 'center' },
  sellBtnText: { color: 'rgba(255,120,120,1)', fontWeight: '700', fontSize: 14 },
  btnDisabled: { opacity: 0.3 },
  tradeHistory: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 8 },
  tradeItem: { fontSize: 12, fontWeight: '600' },
});
