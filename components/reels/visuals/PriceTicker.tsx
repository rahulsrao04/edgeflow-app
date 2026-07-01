import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants';

type Props = {
  symbol: string;
  startPrice: number;
  endPrice: number;
  elapsedMs?: number;
  duration?: number;
};

export default function PriceTicker({
  symbol,
  startPrice,
  endPrice,
  elapsedMs = 0,
  duration = 5000,
}: Props) {
  const [price, setPrice] = useState(startPrice);
  const progress = Math.min(1, elapsedMs / duration);

  useEffect(() => {
    const volatility = Math.sin(elapsedMs / 200) * 0.5;
    const base = startPrice + (endPrice - startPrice) * progress;
    setPrice(base + volatility);
  }, [elapsedMs, progress, startPrice, endPrice]);

  const isUp = price >= startPrice;
  const change = ((price - startPrice) / startPrice) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.symbol}>{symbol}</Text>
      <Text style={[styles.price, { color: isUp ? COLORS.green : COLORS.red }]}>
        ${price.toFixed(2)}
      </Text>
      <Text style={[styles.change, { color: isUp ? COLORS.green : COLORS.red }]}>
        {change >= 0 ? '+' : ''}{change.toFixed(2)}%
      </Text>
      <View style={styles.tickerBar}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.tick,
              {
                height: 8 + Math.random() * 20,
                backgroundColor:
                  i / 20 < progress
                    ? isUp
                      ? COLORS.green
                      : COLORS.red
                    : 'rgba(255,255,255,0.1)',
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 12 },
  symbol: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: '700',
    marginBottom: 4,
  },
  price: { fontSize: 36, fontWeight: '700', fontVariant: ['tabular-nums'] },
  change: { fontSize: 14, fontWeight: '600', marginTop: 4, marginBottom: 12 },
  tickerBar: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 30 },
  tick: { width: 4, borderRadius: 1 },
});
