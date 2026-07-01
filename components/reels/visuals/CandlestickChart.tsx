import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GREEN_CANDLE, RED_CANDLE } from '../constants';
import type { CandleData } from '../types';

type Props = {
  candles: CandleData[];
  width?: number;
  height?: number;
  candleDelay?: number;
  showTrendLine?: boolean;
  highlightIndex?: number;
  showBuyLine?: number;
  annotationDots?: { index: number; color: string }[];
  isPaused?: boolean;
  elapsedMs?: number;
  labels?: { index: number; text: string; color?: string }[];
};

export default function CandlestickChart({
  candles,
  width: chartWidth = 280,
  height: chartHeight = 160,
  candleDelay = 200,
  showTrendLine = false,
  highlightIndex,
  showBuyLine,
  annotationDots,
  isPaused,
  elapsedMs = 0,
  labels,
}: Props) {
  const { min, max, range } = useMemo(() => {
    const lows = candles.map((c) => c.low);
    const highs = candles.map((c) => c.high);
    const minVal = Math.min(...lows);
    const maxVal = Math.max(...highs);
    return { min: minVal, max: maxVal, range: maxVal - minVal || 1 };
  }, [candles]);

  const toY = (price: number) =>
    chartHeight - ((price - min) / range) * (chartHeight - 20) - 10;

  const candleWidth = Math.min(24, (chartWidth - 20) / candles.length - 4);
  const gap = (chartWidth - candleWidth * candles.length) / (candles.length + 1);

  const visibleCount = isPaused
    ? Math.min(candles.length, Math.floor(elapsedMs / candleDelay) + 1)
    : Math.min(candles.length, Math.floor(elapsedMs / candleDelay) + 1);

  const trendLinePoints = useMemo(() => {
    if (!showTrendLine) return [];
    return candles.map((c, i) => {
      const x = gap + i * (candleWidth + gap) + candleWidth / 2;
      const y = toY(c.low);
      return { x, y };
    });
  }, [candles, showTrendLine, gap, candleWidth, min, range, chartHeight]);

  return (
    <View style={[styles.container, { width: chartWidth, height: chartHeight }]}>
      {showBuyLine !== undefined && (
        <View
          style={[
            styles.buyLine,
            { top: toY(showBuyLine), width: chartWidth },
          ]}
        />
      )}

      {showTrendLine &&
        trendLinePoints.slice(0, visibleCount - 1).map((pt, i) => {
          const next = trendLinePoints[i + 1];
          if (!next) return null;
          const dx = next.x - pt.x;
          const dy = next.y - pt.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
          return (
            <View
              key={`tl-${i}`}
              style={[
                styles.trendLine,
                {
                  left: pt.x,
                  top: pt.y,
                  width: len,
                  transform: [{ rotate: `${angle}deg` }],
                },
              ]}
            />
          );
        })}

      {candles.slice(0, visibleCount).map((candle, i) => {
        const isGreen = candle.close >= candle.open;
        const color = isGreen ? GREEN_CANDLE : RED_CANDLE;
        const x = gap + i * (candleWidth + gap);
        const bodyTop = toY(Math.max(candle.open, candle.close));
        const bodyBottom = toY(Math.min(candle.open, candle.close));
        const bodyHeight = Math.max(bodyBottom - bodyTop, 2);
        const wickTop = toY(candle.high);
        const wickBottom = toY(candle.low);
        const centerX = x + candleWidth / 2;
        const isHighlighted = highlightIndex === i;
        const dot = annotationDots?.find((d) => d.index === i);

        return (
          <View key={i}>
            <View
              style={[
                styles.wick,
                {
                  left: centerX - 0.75,
                  top: wickTop,
                  height: wickBottom - wickTop,
                  backgroundColor: color,
                },
              ]}
            />
            <View
              style={[
                styles.body,
                {
                  left: x,
                  top: bodyTop,
                  width: candleWidth,
                  height: bodyHeight,
                  backgroundColor: color,
                  borderWidth: isHighlighted ? 2 : 0,
                  borderColor: '#FFD700',
                },
              ]}
            />
            {dot && (
              <View
                style={[
                  styles.dot,
                  {
                    left: centerX - 4,
                    top: toY(candle.low) - 4,
                    backgroundColor: dot.color,
                  },
                ]}
              />
            )}
            {labels
              ?.filter((l) => l.index === i)
              .map((l) => (
                <Text
                  key={l.text}
                  style={[
                    styles.label,
                    {
                      left: x - 10,
                      top: toY(candle.close) - 28,
                      color: l.color ?? '#00ff88',
                    },
                  ]}
                >
                  {l.text}
                </Text>
              ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'relative' },
  wick: { position: 'absolute', width: 1.5 },
  body: { position: 'absolute', borderRadius: 1 },
  trendLine: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#00ff88',
    transformOrigin: 'left center',
    opacity: 0.7,
  },
  buyLine: {
    position: 'absolute',
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#FFD700',
    opacity: 0.8,
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '600',
  },
});
