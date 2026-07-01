import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { height } = Dimensions.get('window');

const options = [
  { icon: '📈', text: "Yes, I've traded before" },
  { icon: '🌱', text: "No, I'm completely new" },
  { icon: '⚡', text: "I tried and lost money " },
];

export default function Step1() {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (i: number) => {
    setSelected(i);
    setTimeout(() => router.push('/onboarding/step2'), 400);
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid} />
      <View style={styles.glow} />

      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <View style={styles.questionSection}>
        <Text style={styles.question}>Have you ever traded before?</Text>
        <Text style={styles.subtext}>Your answer helps us personalize your experience.</Text>
      </View>

      <View style={styles.cards}>
        {options.map((opt, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.card, selected === i && styles.cardSelected]}
            onPress={() => handleSelect(i)}
            activeOpacity={0.8}
          >
            <View style={[styles.iconBox, selected === i && styles.iconBoxSelected]}>
              <Text style={styles.iconText}>{opt.icon}</Text>
            </View>
            <Text style={[styles.cardText, selected === i && styles.cardTextSelected]}>{opt.text}</Text>
            <Text style={[styles.chevron, selected === i && styles.checkmark]}>
              {selected === i ? '✓' : '›'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.brand}>EdgeFlow</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  glow: { position: 'absolute', top: '20%', left: '10%', right: '10%', bottom: '20%', backgroundColor: 'rgba(0,255,136,0.07)', borderRadius: 999 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 10, paddingTop: 64 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.15)' },
  dotActive: { backgroundColor: '#00ff88', shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 8, elevation: 4 },
  questionSection: { paddingHorizontal: 32, marginTop: 40 },
  question: { color: '#FFFFFF', fontSize: 26, fontWeight: '700', textAlign: 'center' },
  subtext: { color: 'rgba(255,255,255,0.35)', fontSize: 13, textAlign: 'center', marginTop: 10, lineHeight: 20 },
  cards: { paddingHorizontal: 24, marginTop: 40, gap: 14 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(0,255,136,0.04)',
    borderWidth: 1, borderColor: 'rgba(0,255,136,0.18)',
    borderRadius: 14, padding: 20,
    shadowColor: '#00ff88', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 24, elevation: 2,
  },
  cardSelected: {
    backgroundColor: 'rgba(0,255,136,0.10)',
    borderColor: 'rgba(0,255,136,0.6)',
    shadowOpacity: 0.15, shadowRadius: 20,
  },
  iconBox: { width: 36, height: 36, borderRadius: 8, backgroundColor: 'rgba(0,255,136,0.08)', alignItems: 'center', justifyContent: 'center' },
  iconBoxSelected: { backgroundColor: 'rgba(0,255,136,0.15)' },
  iconText: { fontSize: 16 },
  cardText: { flex: 1, color: '#FFFFFF', fontSize: 16, fontWeight: '600', marginLeft: 14 },
  cardTextSelected: { color: '#FFFFFF' },
  chevron: { color: 'rgba(255,255,255,0.25)', fontSize: 18 },
  checkmark: { color: '#00ff88', fontSize: 16, fontWeight: '700' },
  brand: { position: 'absolute', bottom: 32, alignSelf: 'center', color: 'rgba(255,255,255,0.12)', fontSize: 12, fontWeight: '300', letterSpacing: 2 },
});
