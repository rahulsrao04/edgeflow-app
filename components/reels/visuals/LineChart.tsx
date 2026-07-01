import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants';

type Props = {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showDots?: boolean;
  showFill?: boolean;
  axisLabels?: string[];
  isPaused?: boolean;
  elapsedMs?: number;
  drawDuration?: number;
  endLabels?: { text: string; index: number }[];
};

export default function LineChart({
  data,
  width: chartWidth = 280,
  height: chartHeight = 140,
  color = COLORS.green,
  showDots = true,
  showFill = true,
  axisLabels,
  elapsedMs = 0,
  drawDuration = 3000,
}: Props) {
  const { points, min, range } = useMemo(() => {
    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);
    const r = maxVal - minVal || 1;
    const pts = data.map((val, i) => ({
      x: 10 + (i / (data.length - 1)) * (chartWidth - 20),
      y: chartHeight - 20 - ((val - minVal) / r) * (chartHeight - 30),
      val,
    }));
    return { points: pts, min: minVal, range: r };
  }, [data, chartWidth, chartHeight]);

  const progress = Math.min(1, elapsedMs / drawDuration);
  const visibleCount = Math.max(2, Math.floor(progress * data.length));

  return (
    <View style={[styles.container, { width: chartWidth, height: chartHeight }]}>
      {showFill && (
        <View style={styles.fillArea}>
          {points.slice(0, visibleCount - 1).map((pt, i) => {
            const next = points[i + 1];
            if (!next) return null;
            const avgY = (pt.y + next.y) / 2;
            const segWidth = next.x - pt.x;
            return (
              <View
                key={`fill-${i}`}
                style={[
                  styles.fillSeg,
                  {
                    left: pt.x,
                    top: avgY,
                    width: segWidth,
                    height: chartHeight - 20 - avgY,
                    backgroundColor: color.replace(')', ',0.15)').replace('rgb', 'rgba').replace('#00ff88', 'rgba(0,255,136,0.15)'),
                  },
                ]}
              />
            );
          })}
        </View>
      )}

      {points.slice(0, visibleCount - 1).map((pt, i) => {
        const next = points[i + 1];
        if (!next) return null;
        const dx = next.x - pt.x;
        const dy = next.y - pt.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        return (
          <View
            key={`line-${i}`}
            style={[
              styles.lineSeg,
              {
                left: pt.x,
                top: pt.y,
                width: len,
                backgroundColor: color,
                transform: [{ rotate: `${angle}deg` }],
              },
            ]}
          />
        );
      })}

      {showDots &&
        points.slice(0, visibleCount).map((pt, i) => (
          <View
            key={`dot-${i}`}
            style={[
              styles.dot,
              { left: pt.x - 4, top: pt.y - 4, backgroundColor: color },
            ]}
          />
        ))}

      {axisLabels?.map((label, i) => (
        <Text
          key={label}
          style={[styles.axisLabel, { left: 10 + i * ((chartWidth - 20) / (axisLabels.length - 1)) - 20 }]}
        >
          {label}
        </Text>
      ))}

      {points.length >= 2 && progress > 0.9 && (
        <>
          <Text style={[styles.priceLabel, { left: points[0].x - 10, top: points[0].y - 22 }]}>
            ${data[0]}
          </Text>
          <Text
            style={[
              styles.priceLabel,
              { left: points[points.length - 1].x - 20, top: points[points.length - 1].y - 22 },
            ]}
          >
            ${data[data.length - 1]}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'relative' },
  fillArea: { ...StyleSheet.absoluteFillObject },
  fillSeg: { position: 'absolute', opacity: 0.4 },
  lineSeg: {
    position: 'absolute',
    height: 2.5,
    transformOrigin: 'left center',
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  axisLabel: {
    position: 'absolute',
    bottom: 0,
    color: 'rgba(255,255,255,0.4)',
    fontSize: 9,
  },
  priceLabel: {
    position: 'absolute',
    color: '#00ff88',
    fontSize: 10,
    fontWeight: '700',
  },
});
