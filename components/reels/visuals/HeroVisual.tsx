import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants';
import type { ReelVisual } from '../types';
import AccountRace from './AccountRace';
import CandlestickChart from './CandlestickChart';
import ComparisonBoxes from './ComparisonBoxes';
import EmojiStory from './EmojiStory';
import LineChart from './LineChart';
import PercentCounter from './PercentCounter';
import PriceTicker from './PriceTicker';
import ScaleBalance from './ScaleBalance';
import TrendArrow from './TrendArrow';

type Props = {
  visual: ReelVisual;
  elapsedMs: number;
  isPaused?: boolean;
};

const APPLE_CHART = [7, 12, 18, 25, 35, 42, 55, 68, 82, 95, 110, 130, 155, 175, 190];
const UPTREND_CANDLES = [
  { open: 100, close: 108, high: 110, low: 98 },
  { open: 108, close: 105, high: 112, low: 103 },
  { open: 105, close: 115, high: 118, low: 104 },
  { open: 115, close: 110, high: 117, low: 108 },
  { open: 110, close: 122, high: 125, low: 109 },
  { open: 122, close: 118, high: 124, low: 116 },
  { open: 118, close: 130, high: 133, low: 117 },
  { open: 130, close: 125, high: 132, low: 123 },
  { open: 125, close: 138, high: 140, low: 124 },
  { open: 138, close: 145, high: 148, low: 136 },
];

function MiniChart({
  data,
  color,
  label,
  badge,
  elapsedMs,
  delay = 0,
}: {
  data: number[];
  color: string;
  label: string;
  badge?: string;
  elapsedMs: number;
  delay?: number;
}) {
  const localElapsed = Math.max(0, elapsedMs - delay);
  return (
    <View style={styles.miniChart}>
      <LineChart data={data} width={95} height={70} color={color} elapsedMs={localElapsed} drawDuration={2000} showDots={false} />
      {localElapsed > 1500 && (
        <Text style={[styles.miniLabel, { color }]}>{label}</Text>
      )}
      {badge && localElapsed > 2200 && (
        <Text style={[styles.miniBadge, { color }]}>{badge}</Text>
      )}
    </View>
  );
}

export default function HeroVisual({ visual, elapsedMs, isPaused }: Props) {
  switch (visual.type) {
    case 'emojiStoryLineChart':
      return (
        <View style={styles.stack}>
          <EmojiStory steps={[]} elapsedMs={elapsedMs} highlightLabel="YOUR SHARE" />
          <LineChart
            data={APPLE_CHART}
            width={280}
            height={80}
            elapsedMs={Math.max(0, elapsedMs - 2000)}
            drawDuration={4000}
            axisLabels={['2010', '2024']}
          />
        </View>
      );

    case 'scaleCandlestick':
      return (
        <View style={styles.stack}>
          <ScaleBalance
            leftLabel="BUYERS"
            rightLabel="SELLERS"
            leftValue={elapsedMs < 3000 ? 1000 : 400}
            rightValue={elapsedMs < 3000 ? 400 : 1000}
            elapsedMs={elapsedMs}
          />
          <CandlestickChart
            candles={UPTREND_CANDLES.slice(0, 6)}
            width={260}
            height={70}
            elapsedMs={elapsedMs}
            candleDelay={300}
          />
        </View>
      );

    case 'comparisonBoxes':
      return (
        <ComparisonBoxes
          ticker="AAPL"
          left={{
            label: 'TRADER A',
            from: '$100',
            to: '$130',
            percent: 30,
            color: 'green',
            icon: '✓',
          }}
          right={{
            label: 'TRADER B',
            from: '$130',
            to: '$80',
            percent: -38,
            color: 'red',
            icon: '✗',
          }}
          subtitle="Same stock. Different entry."
          invested="$10,000 invested"
          elapsedMs={elapsedMs}
        />
      );

    case 'annotatedCandlestick':
      return (
        <View style={styles.stack}>
          <CandlestickChart
            candles={UPTREND_CANDLES}
            width={280}
            height={120}
            elapsedMs={elapsedMs}
            candleDelay={400}
            showTrendLine={elapsedMs > 4000}
            annotationDots={[
              { index: 2, color: COLORS.green },
              { index: 5, color: COLORS.green },
              { index: 4, color: COLORS.red },
              { index: 7, color: COLORS.red },
            ]}
          />
          {elapsedMs > 2000 && elapsedMs < 3500 && (
            <Text style={styles.annotation}>BODY = open to close</Text>
          )}
          {elapsedMs > 3500 && elapsedMs < 5000 && (
            <Text style={styles.annotation}>WICK = high and low</Text>
          )}
          {elapsedMs > 5000 && (
            <Text style={[styles.uptrendLabel, { color: COLORS.green }]}>UPTREND ↑</Text>
          )}
        </View>
      );

    case 'accountRaceSplit':
      return (
        <AccountRace
          series={[
            {
              label: 'TRADER A',
              data: [10000, 10500, 11200, 12000, 13500, 14800, 16200],
              color: COLORS.green,
              finalPercent: '+62%',
            },
            {
              label: 'TRADER B',
              data: [10000, 10200, 10400, 10300, 10600, 10800, 10840],
              color: COLORS.red,
              finalPercent: '+8.4%',
            },
          ]}
          elapsedMs={elapsedMs}
          caption="Same stock. Same day. Different entry."
        />
      );

    case 'timelineChart':
      return (
        <View style={styles.stack}>
          <LineChart
            data={[0.37, 1.2, 3, 8, 15, 25, 12, 35, 55, 80, 60, 95, 120, 100, 140, 175, 190]}
            width={300}
            height={100}
            elapsedMs={elapsedMs}
            drawDuration={6000}
          />
          {elapsedMs > 1500 && elapsedMs < 2500 && (
            <Text style={[styles.eventLabel, { color: COLORS.red }]}>2008 — down 60%</Text>
          )}
          {elapsedMs > 3000 && elapsedMs < 3800 && (
            <Text style={[styles.eventLabel, { color: COLORS.red }]}>2020 — COVID -35%</Text>
          )}
          <PercentCounter
            target={51000}
            elapsedMs={elapsedMs}
            startAt={5000}
            duration={2500}
            label='"Our favourite holding period is forever"'
          />
        </View>
      );

    case 'twoTraderStory':
      return (
        <View style={styles.stack}>
          <LineChart
            data={[100, 120, 95, 140, 110, 165]}
            width={280}
            height={90}
            elapsedMs={elapsedMs}
            drawDuration={5000}
          />
          <View style={styles.dualBadge}>
            <Text style={[styles.badge, { color: COLORS.green }]}>
              {elapsedMs > 2000 ? 'HOLDING ✓' : 'HOLDER'}
            </Text>
            <Text style={[styles.badge, { color: COLORS.red }]}>
              {elapsedMs > 3500 ? 'SOLD ✗ 😢' : 'PANIC SELLER'}
            </Text>
          </View>
          {elapsedMs > 7000 && (
            <Text style={styles.finalCompare}>Holder: +65%  |  Panic: -12%</Text>
          )}
        </View>
      );

    case 'annotatedTrendChart':
      return (
        <View style={styles.stack}>
          <CandlestickChart
            candles={UPTREND_CANDLES}
            width={280}
            height={100}
            elapsedMs={elapsedMs}
            showTrendLine
            annotationDots={[
              { index: 1, color: COLORS.green },
              { index: 3, color: COLORS.green },
              { index: 5, color: COLORS.green },
              { index: 2, color: COLORS.gold },
              { index: 4, color: COLORS.gold },
              { index: 6, color: COLORS.gold },
            ]}
          />
          {elapsedMs > 4000 && (
            <>
              <Text style={[styles.trendTag, { color: COLORS.gold }]}>HIGHER HIGHS ↑</Text>
              <Text style={[styles.trendTag, { color: COLORS.green, top: 130 }]}>HIGHER LOWS ↑</Text>
              <Text style={styles.entryWindow}>THIS IS YOUR ENTRY WINDOW</Text>
            </>
          )}
        </View>
      );

    case 'threeTrendCharts':
      return (
        <View style={styles.threeRow}>
          <MiniChart
            data={[80, 90, 95, 100, 108, 115, 125]}
            color={COLORS.green}
            label="UPTREND ↑"
            badge="BUY PULLBACKS ✓"
            elapsedMs={elapsedMs}
          />
          <MiniChart
            data={[120, 110, 105, 98, 92, 85, 78]}
            color={COLORS.red}
            label="DOWNTREND ↓"
            badge="STAY OUT ✗"
            elapsedMs={elapsedMs}
            delay={400}
          />
          <MiniChart
            data={[100, 102, 98, 101, 99, 100, 101]}
            color={COLORS.gold}
            label="SIDEWAYS ↔"
            badge="WAIT ⏳"
            elapsedMs={elapsedMs}
            delay={800}
          />
        </View>
      );

    case 'threePanelData':
      return (
        <View style={styles.threeRow}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>AAPL 2023</Text>
            <LineChart data={[130, 140, 135, 155, 165, 190]} width={90} height={55} elapsedMs={elapsedMs} />
            {elapsedMs > 2000 && <Text style={[styles.panelStat, { color: COLORS.green }]}>+46%</Text>}
          </View>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>META 2022</Text>
            <LineChart data={[330, 280, 220, 180, 120, 90]} width={90} height={55} color={COLORS.red} elapsedMs={Math.max(0, elapsedMs - 500)} />
            {elapsedMs > 2500 && <Text style={[styles.panelStat, { color: COLORS.red }]}>-73%</Text>}
          </View>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>SPY 2023</Text>
            <LineChart data={[410, 412, 408, 411, 409, 412]} width={90} height={55} color={COLORS.gold} elapsedMs={Math.max(0, elapsedMs - 1000)} />
            {elapsedMs > 3000 && <Text style={[styles.panelStat, { color: COLORS.gold }]}>+3%</Text>}
          </View>
        </View>
      );

    case 'stepByStepTrend':
      return (
        <View style={styles.stack}>
          <Text style={styles.stepText}>
            {elapsedMs < 2000
              ? 'STEP 1: Find the peaks'
              : elapsedMs < 4000
                ? 'STEP 2: Find the valleys'
                : 'UPTREND ✓'}
          </Text>
          <CandlestickChart
            candles={UPTREND_CANDLES}
            width={280}
            height={100}
            elapsedMs={elapsedMs}
            showTrendLine={elapsedMs > 5000}
          />
          {elapsedMs > 7000 && (
            <Text style={[styles.warning, { color: COLORS.red }]}>TREND BREAK ⚠️</Text>
          )}
        </View>
      );

    case 'salmonFlow':
      return (
        <View style={styles.stack}>
          <View style={styles.river}>
            <Text style={[styles.flowArrow, { color: COLORS.red, opacity: elapsedMs > 2000 ? 0.3 : 1 }]}>
              ↑ FIGHTING TREND ✗
            </Text>
            <Text style={styles.riverWave}>≈≈≈≈≈≈≈≈≈≈</Text>
            <Text style={[styles.flowArrow, { color: COLORS.green }]}>↓ WITH THE TREND ✓</Text>
          </View>
          {elapsedMs > 4000 && (
            <Text style={[styles.flowWord, { color: COLORS.green }]}>FLOW</Text>
          )}
        </View>
      );

    case 'calculatorRace':
      return (
        <ComparisonBoxes
          left={{
            label: 'TRADER A',
            from: '$100',
            to: '$160',
            percent: 60,
            color: 'green',
          }}
          right={{
            label: 'TRADER B',
            from: '$140',
            to: '$160',
            percent: 14,
            color: 'gold',
          }}
          subtitle="46% DIFFERENCE — SAME STOCK"
          elapsedMs={elapsedMs}
        />
      );

    case 'fomoParty':
      return (
        <View style={styles.stack}>
          <LineChart data={[80, 90, 100, 110, 125, 135, 143, 115]} width={280} height={80} elapsedMs={elapsedMs} drawDuration={5000} color={elapsedMs > 4000 ? COLORS.red : COLORS.green} />
          <View style={styles.traderRow}>
            {elapsedMs > 1000 && <Text style={styles.traderTag}>😎 Early +43%</Text>}
            {elapsedMs > 2500 && <Text style={[styles.traderTag, { color: COLORS.gold }]}>😄 Late +4.5%</Text>}
            {elapsedMs > 4000 && <Text style={[styles.traderTag, { color: COLORS.red }]}>🤩→😰 FOMO -15%</Text>}
          </View>
        </View>
      );

    case 'entryChecklist':
      return (
        <View style={styles.checklist}>
          {['TREND CLEAR?', 'PRICE PULLED BACK?', 'PULLBACK STABILISING?'].map((item, i) => (
            <View key={item} style={styles.checkItem}>
              <Text style={styles.checkText}>{item}</Text>
              {elapsedMs > 1500 + i * 1200 && (
                <Text style={[styles.checkMark, { color: COLORS.green }]}>✓</Text>
              )}
            </View>
          ))}
          {elapsedMs > 5000 && (
            <Text style={[styles.entryOpen, { color: COLORS.green }]}>ENTRY WINDOW OPEN</Text>
          )}
        </View>
      );

    case 'countdownEntry':
      return (
        <View style={styles.stack}>
          <LineChart data={[100, 110, 105, 120, 130, 140, 155]} width={280} height={70} elapsedMs={elapsedMs} />
          <View style={styles.timerRow}>
            <Text style={[styles.timer, { color: elapsedMs < 3000 ? COLORS.green : elapsedMs < 5000 ? COLORS.gold : COLORS.red }]}>
              {elapsedMs < 3000 ? 'OPTIMAL ENTRY' : elapsedMs < 5000 ? 'LATE ENTRY' : 'TOP RISK'}
            </Text>
            <Text style={styles.timerPct}>{Math.max(0, 100 - Math.floor(elapsedMs / 80))}%</Text>
          </View>
        </View>
      );

    case 'dashboardRace':
      return (
        <View style={styles.dualPanel}>
          <View style={[styles.dashPanel, { borderColor: COLORS.red }]}>
            <Text style={styles.dashTitle}>OVERTRADE 😰</Text>
            <Text style={styles.dashStat}>{Math.min(47, Math.floor(elapsedMs / 150))} trades</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>
              ${Math.max(9650, 10000 - Math.floor(elapsedMs / 100) * 2.5).toFixed(0)}
            </Text>
          </View>
          <View style={[styles.dashPanel, { borderColor: COLORS.green }]}>
            <Text style={styles.dashTitle}>SELECTIVE 😌</Text>
            <Text style={styles.dashStat}>{Math.min(3, Math.floor(elapsedMs / 2000) + 1)} trades</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>
              ${Math.min(11200, 10000 + Math.floor(elapsedMs / 80)).toFixed(0)}
            </Text>
          </View>
        </View>
      );

    case 'questionCards':
      return (
        <View style={styles.cards}>
          {[
            { q: 'Is the trend clear?', ok: elapsedMs > 2000 },
            { q: 'Is this a pullback entry?', ok: elapsedMs > 3500 },
            { q: 'Is reward ≥ 2x risk?', ok: elapsedMs > 5000 },
          ].map((card) => (
            <View
              key={card.q}
              style={[styles.card, { borderColor: card.ok ? COLORS.green : 'rgba(255,255,255,0.15)' }]}
            >
              <Text style={styles.cardQ}>{card.q}</Text>
              <Text style={{ color: card.ok ? COLORS.green : COLORS.red, fontSize: 24 }}>
                {card.ok ? '✓' : elapsedMs > 6500 ? '✗' : '?'}
              </Text>
            </View>
          ))}
          {elapsedMs > 5500 && (
            <Text style={[styles.tradeVerdict, { color: elapsedMs > 6500 ? COLORS.red : COLORS.green }]}>
              {elapsedMs > 6500 ? 'SKIP' : 'TRADE'}
            </Text>
          )}
        </View>
      );

    case 'compoundDamage':
      return (
        <View style={styles.stack}>
          <Text style={styles.towerLabel}>Capital Tower</Text>
          <View style={styles.tower}>
            {Array.from({ length: 10 }).map((_, i) => {
              const removed = elapsedMs > 2000 && i >= 10 - Math.min(5, Math.floor((elapsedMs - 2000) / 800));
              return (
                <View
                  key={i}
                  style={[
                    styles.block,
                    {
                      backgroundColor: removed ? 'rgba(255,80,80,0.3)' : COLORS.green,
                      opacity: removed ? 0.3 : 1,
                    },
                  ]}
                />
              );
            })}
          </View>
          <Text style={styles.towerValue}>
            ${Math.max(7500, 10000 - Math.min(2500, Math.floor((elapsedMs - 2000) / 800) * 500)).toLocaleString()}
          </Text>
          {elapsedMs > 6000 && (
            <Text style={styles.compareLine}>With bad trades: $9,800 vs Without: $13,400</Text>
          )}
        </View>
      );

    case 'sniperVsMachineGun':
      return (
        <View style={styles.dualPanel}>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>🔫 20 attempts</Text>
            <Text style={styles.dashStat}>4 hits / 16 misses</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>-$200</Text>
          </View>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>🎯 2 attempts</Text>
            <Text style={styles.dashStat}>2 hits / 0 misses</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>+$640</Text>
          </View>
        </View>
      );

    case 'tightrope':
      return (
        <View style={styles.dualPanel}>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>NO NET 💀</Text>
            <Text style={styles.dashStat}>🤸‍♂️ → 💥</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>$0</Text>
          </View>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>RISK MANAGED</Text>
            <Text style={styles.dashStat}>🤸‍♂️ → 🛡️</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>$8,500</Text>
          </View>
        </View>
      );

    case 'positionSizingRace':
      return (
        <View style={styles.dualPanel}>
          <View style={styles.dashPanel}>
            <Text style={[styles.dashTitle, { color: COLORS.green }]}>2% RISK</Text>
            <Text style={styles.dashStat}>10 losses in a row</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>$8,171</Text>
            <Text style={styles.alive}>STILL IN THE GAME</Text>
          </View>
          <View style={styles.dashPanel}>
            <Text style={[styles.dashTitle, { color: COLORS.red }]}>50% RISK</Text>
            <Text style={styles.dashStat}>3 losses</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>$1,250 💀</Text>
          </View>
        </View>
      );

    case 'stopLossCompare':
      return (
        <View style={styles.dualPanel}>
          <View style={styles.dashPanel}>
            <Text style={[styles.dashTitle, { color: COLORS.green }]}>WITH STOP ✓</Text>
            <Text style={styles.dashStat}>Loss: -$180</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>$9,820</Text>
          </View>
          <View style={styles.dashPanel}>
            <Text style={[styles.dashTitle, { color: COLORS.red }]}>NO STOP ✗</Text>
            <Text style={styles.dashStat}>Loss: -$3,800</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>$6,200</Text>
          </View>
        </View>
      );

    case 'riskRewardScale':
      return (
        <View style={styles.stack}>
          <ScaleBalance leftLabel="RISK $5" rightLabel="REWARD $15" leftValue={500} rightValue={1500} leftIcons="⚖️" rightIcons="💰" elapsedMs={elapsedMs} />
          {elapsedMs > 2500 && (
            <>
              <Text style={[styles.ratio, { color: COLORS.gold }]}>1:3 RATIO</Text>
              <Text style={[styles.net, { color: COLORS.green }]}>Net: +$30 (40% win rate)</Text>
            </>
          )}
        </View>
      );

    case 'brainPsychology':
      return (
        <View style={styles.stack}>
          <Text style={styles.brain}>🧠</Text>
          <View style={styles.brainRow}>
            <Text style={{ color: COLORS.green }}>Gain $100 😊</Text>
            <Text style={{ color: COLORS.red }}>Lose $100 😰×2</Text>
          </View>
          {elapsedMs > 3000 && (
            <View style={styles.behaviors}>
              {['Hold losers', 'Exit winners early', 'Revenge trade'].map((b, i) =>
                elapsedMs > 3500 + i * 800 ? (
                  <Text key={b} style={[styles.behavior, { color: COLORS.red }]}>{b} ✗</Text>
                ) : null,
              )}
            </View>
          )}
          {elapsedMs > 7000 && (
            <Text style={[styles.rules, { color: COLORS.green }]}>Rules. Not feelings.</Text>
          )}
        </View>
      );

    case 'chessStrategy':
      return (
        <View style={styles.dualPanel}>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>NO STRATEGY ♟️</Text>
            <Text style={styles.dashStat}>Random moves</Text>
            <Text style={[styles.dashVal, { color: COLORS.red }]}>📉</Text>
          </View>
          <View style={styles.dashPanel}>
            <Text style={styles.dashTitle}>STRATEGY ♟️</Text>
            <Text style={styles.dashStat}>Rules → Enter → Exit</Text>
            <Text style={[styles.dashVal, { color: COLORS.green }]}>📈</Text>
          </View>
        </View>
      );

    case 'pilotChecklist':
      return (
        <View style={styles.checklist}>
          {['Trend confirmed', 'Pullback entry', 'Position size set', 'Stop loss placed', 'Reward ≥ 2x risk'].map(
            (item, i) => (
              <View key={item} style={styles.checkItem}>
                <Text style={styles.checkText}>{item}</Text>
                {elapsedMs > 800 + i * 600 && (
                  <Text style={[styles.checkMark, { color: COLORS.green }]}>✓</Text>
                )}
              </View>
            ),
          )}
          {elapsedMs > 5000 && (
            <Text style={[styles.entryOpen, { color: COLORS.green }]}>CLEARED FOR TAKEOFF ✈️</Text>
          )}
        </View>
      );

    case 'consistencyRace':
      return (
        <AccountRace
          series={[
            { label: 'CONSISTENT', data: [10000, 10250, 10500, 10750, 11000, 11250, 11500, 11750, 12000, 12250, 12500, 12900], color: COLORS.green, finalPercent: '+29%' },
            { label: 'BRILLIANT', data: [10000, 11500, 9200, 10300, 8500, 9500, 7800, 8800, 7200, 8200, 7500, 8500], color: COLORS.red, finalPercent: '-15%' },
          ]}
          elapsedMs={elapsedMs}
          drawDuration={6000}
        />
      );

    case 'journalBoard':
      return (
        <View style={styles.journal}>
          <Text style={styles.journalTitle}>📌 TRADE JOURNAL</Text>
          {Array.from({ length: Math.min(6, Math.floor(elapsedMs / 600) + 1) }).map((_, i) => (
            <View key={i} style={[styles.journalCard, { borderLeftColor: i % 2 === 0 ? COLORS.green : COLORS.red }]}>
              <Text style={styles.journalDate}>Trade #{i + 1}</Text>
              <Text style={styles.journalOutcome}>{i % 2 === 0 ? 'WIN' : 'LOSS'}</Text>
            </View>
          ))}
          {elapsedMs > 4000 && (
            <Text style={[styles.pattern, { color: COLORS.green }]}>PATTERN: Morning trades win</Text>
          )}
        </View>
      );

    case 'systemAssembly':
      return (
        <View style={styles.levelIcons}>
          {[
            { icon: '⏱️', label: 'PATIENCE' },
            { icon: '📈', label: 'DIRECTION' },
            { icon: '🎯', label: 'TIMING' },
            { icon: '⚖️', label: 'SELECTION' },
            { icon: '🛡️', label: 'PROTECTION' },
            { icon: '🔧', label: 'SYSTEM' },
          ].map((lvl, i) =>
            elapsedMs > i * 500 ? (
              <View key={lvl.label} style={styles.levelSlot}>
                <Text style={styles.levelIcon}>{lvl.icon}</Text>
                <Text style={[styles.levelLabel, { color: COLORS.green }]}>{lvl.label}</Text>
              </View>
            ) : null,
          )}
          {elapsedMs > 3500 && (
            <Text style={[styles.edgeflowTitle, { color: COLORS.gold }]}>THE EDGEFLOW METHOD</Text>
          )}
        </View>
      );

    case 'winRateDashboard':
      return (
        <View style={styles.stack}>
          <Text style={styles.winRate}>
            {Math.max(58, 90 - Math.floor(elapsedMs / 200))}%
          </Text>
          <Text style={[styles.winBadge, { color: COLORS.green }]}>TOP 1% TRADER</Text>
          {elapsedMs > 3000 && (
            <Text style={[styles.net, { color: COLORS.green }]}>Net: +$13,200</Text>
          )}
        </View>
      );

    case 'oceanWaves':
      return (
        <View style={styles.stack}>
          <Text style={styles.wave}>🌊 ≈≈≈≈≈≈≈≈ 🌊</Text>
          <View style={styles.dualBadge}>
            <Text style={{ color: COLORS.red }}>No net: $3,200</Text>
            <Text style={{ color: COLORS.green }}>Surfer: $14,800</Text>
          </View>
        </View>
      );

    case 'chameleonAdapt':
      return (
        <View style={styles.chameleon}>
          <Text style={styles.chameleonEmoji}>🦎</Text>
          {elapsedMs < 2500 && <Text style={[styles.chMode, { color: COLORS.green }]}>STRONG TREND — Aggressive</Text>}
          {elapsedMs >= 2500 && elapsedMs < 5000 && <Text style={[styles.chMode, { color: COLORS.gold }]}>CHOPPY — Cautious</Text>}
          {elapsedMs >= 5000 && <Text style={[styles.chMode, { color: COLORS.red }]}>HIGH VOL — Defensive</Text>}
        </View>
      );

    case 'pressureGauge':
      return (
        <View style={styles.stack}>
          <View style={styles.gauge}>
            <View
              style={[
                styles.gaugeFill,
                {
                  width: `${Math.min(100, 40 + elapsedMs / 100)}%`,
                  backgroundColor: elapsedMs > 7000 ? COLORS.red : elapsedMs > 4000 ? COLORS.gold : COLORS.green,
                },
              ]}
            />
          </View>
          <Text style={styles.gaugeLabel}>PRESSURE: {Math.min(100, Math.floor(40 + elapsedMs / 100))}%</Text>
          {elapsedMs > 5000 && (
            <Text style={[styles.rules, { color: COLORS.green }]}>Rules brain: Hold. Check criteria.</Text>
          )}
        </View>
      );

    case 'journeyMontage':
      return (
        <View style={styles.montage}>
          {['PATIENCE ✓', 'DIRECTION ✓', 'TIMING ✓', 'SELECTION ✓', 'PROTECTION ✓', 'SYSTEM ✓', 'REALITY ✓'].map(
            (item, i) =>
              elapsedMs > i * 400 && (
                <Text key={item} style={[styles.montageItem, { color: COLORS.green }]}>
                  {item}
                </Text>
              ),
          )}
          {elapsedMs > 3500 && (
            <>
              <LineChart data={[10000, 10500, 11200, 11800, 12500, 13200, 14000, 14800, 15600, 16800, 17500, 18400]} width={260} height={60} elapsedMs={Math.max(0, elapsedMs - 3500)} />
              <Text style={[styles.edgeflowTitle, { color: COLORS.gold }]}>THE EDGEFLOW METHOD</Text>
              <Text style={{ color: COLORS.green, letterSpacing: 3 }}>edgeflow.app</Text>
            </>
          )}
        </View>
      );

    default:
      return (
        <View style={styles.placeholder}>
          <PriceTicker symbol="AAPL" startPrice={150} endPrice={190} elapsedMs={elapsedMs} />
        </View>
      );
  }
}

const styles = StyleSheet.create({
  stack: { alignItems: 'center', width: '100%' },
  threeRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 4 },
  miniChart: { alignItems: 'center', flex: 1 },
  miniLabel: { fontSize: 9, fontWeight: '700', marginTop: 4 },
  miniBadge: { fontSize: 8, fontWeight: '600', marginTop: 2 },
  annotation: { color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 6 },
  uptrendLabel: { fontSize: 22, fontWeight: '700', marginTop: 8 },
  dualBadge: { flexDirection: 'row', gap: 20, marginTop: 8 },
  badge: { fontSize: 11, fontWeight: '700' },
  finalCompare: { color: COLORS.white, fontSize: 12, marginTop: 8 },
  trendTag: { fontSize: 10, fontWeight: '700', position: 'absolute', top: 110 },
  entryWindow: { color: COLORS.green, fontSize: 11, fontWeight: '700', marginTop: 6 },
  stepText: { color: COLORS.gold, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  warning: { fontSize: 14, fontWeight: '700', marginTop: 6 },
  river: { alignItems: 'center', gap: 8 },
  riverWave: { color: 'rgba(0,255,136,0.4)', fontSize: 20 },
  flowArrow: { fontSize: 13, fontWeight: '700' },
  flowWord: { fontSize: 40, fontWeight: '700', marginTop: 12 },
  traderRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 8 },
  traderTag: { color: COLORS.green, fontSize: 11, fontWeight: '600' },
  checklist: { width: '100%', paddingHorizontal: 16, gap: 10 },
  checkItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8, padding: 12 },
  checkText: { color: COLORS.white, fontSize: 13, fontWeight: '600' },
  checkMark: { fontSize: 20, fontWeight: '700' },
  entryOpen: { fontSize: 16, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 20, marginTop: 8 },
  timer: { fontSize: 12, fontWeight: '700' },
  timerPct: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  dualPanel: { flexDirection: 'row', gap: 10, width: '100%', paddingHorizontal: 8 },
  dashPanel: { flex: 1, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: 12, alignItems: 'center' },
  dashTitle: { color: COLORS.white, fontSize: 11, fontWeight: '700', marginBottom: 6 },
  dashStat: { color: 'rgba(255,255,255,0.5)', fontSize: 10, marginBottom: 4 },
  dashVal: { fontSize: 22, fontWeight: '700' },
  alive: { color: COLORS.green, fontSize: 9, fontWeight: '700', marginTop: 4 },
  cards: { width: '100%', paddingHorizontal: 12, gap: 8 },
  card: { borderWidth: 1, borderRadius: 10, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardQ: { color: COLORS.white, fontSize: 13, flex: 1 },
  tradeVerdict: { fontSize: 32, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  towerLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 11, marginBottom: 8 },
  tower: { flexDirection: 'row', flexWrap: 'wrap', width: 120, gap: 4, justifyContent: 'center' },
  block: { width: 22, height: 22, borderRadius: 3 },
  towerValue: { color: COLORS.white, fontSize: 24, fontWeight: '700', marginTop: 10 },
  compareLine: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 8, textAlign: 'center' },
  ratio: { fontSize: 24, fontWeight: '700' },
  net: { fontSize: 14, fontWeight: '700', marginTop: 6 },
  brain: { fontSize: 64 },
  brainRow: { flexDirection: 'row', gap: 24, marginTop: 8 },
  behaviors: { marginTop: 12, gap: 4 },
  behavior: { fontSize: 13, fontWeight: '600' },
  rules: { fontSize: 18, fontWeight: '700', marginTop: 12 },
  panel: { flex: 1, alignItems: 'center' },
  panelTitle: { color: 'rgba(255,255,255,0.5)', fontSize: 9, marginBottom: 4 },
  panelStat: { fontSize: 14, fontWeight: '700', marginTop: 4 },
  eventLabel: { fontSize: 11, fontWeight: '600', marginTop: 4 },
  journal: { width: '100%', paddingHorizontal: 12 },
  journalTitle: { color: COLORS.white, fontSize: 14, fontWeight: '700', marginBottom: 10, textAlign: 'center' },
  journalCard: { borderLeftWidth: 3, paddingLeft: 10, paddingVertical: 6, marginBottom: 6, backgroundColor: 'rgba(255,255,255,0.03)' },
  journalDate: { color: 'rgba(255,255,255,0.5)', fontSize: 10 },
  journalOutcome: { color: COLORS.white, fontSize: 12, fontWeight: '600' },
  pattern: { fontSize: 12, fontWeight: '700', marginTop: 10, textAlign: 'center' },
  levelIcons: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, padding: 8 },
  levelSlot: { alignItems: 'center', width: 80, padding: 8, borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', borderRadius: 8 },
  levelIcon: { fontSize: 24 },
  levelLabel: { fontSize: 8, fontWeight: '700', marginTop: 4 },
  edgeflowTitle: { fontSize: 16, fontWeight: '700', marginTop: 12, letterSpacing: 1 },
  winRate: { color: COLORS.white, fontSize: 56, fontWeight: '700' },
  winBadge: { fontSize: 14, fontWeight: '700' },
  wave: { fontSize: 24, color: 'rgba(0,255,136,0.5)' },
  chameleon: { alignItems: 'center' },
  chameleonEmoji: { fontSize: 64 },
  chMode: { fontSize: 14, fontWeight: '700', marginTop: 12, textAlign: 'center' },
  gauge: { width: 260, height: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 6, overflow: 'hidden' },
  gaugeFill: { height: 12, borderRadius: 6 },
  gaugeLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 8 },
  montage: { alignItems: 'center', width: '100%' },
  montageItem: { fontSize: 12, fontWeight: '700', marginBottom: 4 },
  placeholder: { alignItems: 'center' },
});
