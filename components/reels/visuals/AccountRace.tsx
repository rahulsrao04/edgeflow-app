import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants';

type Series = {
  label: string;
  data: number[];
  color: string;
  finalValue?: string;
  finalPercent?: string;
};

type Props = {
  series: [Series, Series];
  width?: number;
  height?: number;
  elapsedMs?: number;
  drawDuration?: number;
  caption?: string;
};

export default function AccountRace({
  series,
  width: chartWidth = 300,
  height: chartHeight = 140,
  elapsedMs = 0,
  drawDuration = 4000,
  caption,
}: Props) {
  const progress = Math.min(1, elapsedMs / drawDuration);

  const allData = useMemo(
    () => [...series[0].data, ...series[1].data],
    [series],
  );
  const min = Math.min(...allData);
  const max = Math.max(...allData);
  const range = max - min || 1;

  const toPoint = (data: number[], i: number) => {
    const val = data[Math.min(i, data.length - 1)];
    return {
      x: 10 + (i / (data.length - 1)) * (chartWidth - 20),
      y: chartHeight - 20 - ((val - min) / range) * (chartHeight - 30),
    };
  };

  const visibleSteps = Math.max(2, Math.floor(progress * series[0].data.length));

  return (
    <View style={styles.container}>
      <View style={styles.legend}>
        {series.map((s) => (
          <View key={s.label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: s.color }]} />
            <Text style={styles.legendText}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.chart, { width: chartWidth, height: chartHeight }]}>
        {series.map((s) => {
          const pts = s.data.slice(0, visibleSteps);
          return pts.slice(0, -1).map((_, i) => {
            const pt = toPoint(s.data, i);
            const next = toPoint(s.data, i + 1);
            const dx = next.x - pt.x;
            const dy = next.y - pt.y;
            const len = Math.sqrt(dx * dx + dy * dy);
            const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
            return (
              <View
                key={`${s.label}-${i}`}
                style={[
                  styles.line,
                  {
                    left: pt.x,
                    top: pt.y,
                    width: len,
                    backgroundColor: s.color,
                    transform: [{ rotate: `${angle}deg` }],
                  },
                ]}
              />
            );
          });
        })}

        {progress > 0.85 &&
          series.map((s) => {
            const last = toPoint(s.data, s.data.length - 1);
            return (
              <View key={`final-${s.label}`} style={{ position: 'absolute', left: last.x + 4, top: last.y - 10 }}>
                {s.finalPercent && (
                  <Text style={[styles.finalPercent, { color: s.color }]}>{s.finalPercent}</Text>
                )}
              </View>
            );
          })}
      </View>

      {caption && progress > 0.9 && (
        <Text style={styles.caption}>{caption}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', width: '100%' },
  legend: { flexDirection: 'row', gap: 16, marginBottom: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { color: COLORS.white, fontSize: 11, fontWeight: '600' },
  chart: { position: 'relative' },
  line: {
    position: 'absolute',
    height: 2.5,
    transformOrigin: 'left center',
  },
  finalPercent: { fontSize: 14, fontWeight: '700' },
  caption: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 10,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
