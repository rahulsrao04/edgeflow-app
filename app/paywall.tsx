import { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { purchasePro, restorePurchases, checkProAccess } from '../lib/purchases';
import { supabase } from '../lib/supabase';

type Region = 'india' | 'international' | null;

async function detectRegion(): Promise<Region> {
  try {
    const r = await fetch('https://ipapi.co/json/');
    const d = await r.json();
    return d.country_code === 'IN' ? 'india' : 'international';
  } catch {
    try {
      const r = await fetch('https://ip-api.com/json/?fields=countryCode');
      const d = await r.json();
      return d.countryCode === 'IN' ? 'india' : 'international';
    } catch {
      return 'international';
    }
  }
}

export default function Paywall() {
  const router = useRouter();
  const [region, setRegion] = useState<Region>(null);
  const [loading, setLoading] = useState(false);
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    detectRegion().then(setRegion);
    // Check if already pro — skip paywall
    checkProAccess().then(isPro => {
      if (isPro) router.replace('/home');
    });
  }, []);

  const markProInDB = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('user_progress')
        .update({ is_pro: true })
        .eq('user_id', user.id);
    }
  };

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const { success, cancelled } = await purchasePro();
      if (success) {
        await markProInDB();
        Alert.alert('Welcome to Pro! 🎉', 'Levels 2–7 are now unlocked.', [
          { text: "Let's go →", onPress: () => router.replace('/home') }
        ]);
      } else if (!cancelled) {
        Alert.alert('Purchase failed', 'Please try again.');
      }
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async () => {
    setRestoring(true);
    try {
      const success = await restorePurchases();
      if (success) {
        await markProInDB();
        Alert.alert('Restored!', 'Your purchase has been restored.', [
          { text: 'Continue', onPress: () => router.replace('/home') }
        ]);
      } else {
        Alert.alert('Nothing to restore', 'No previous purchase found.');
      }
    } catch {
      Alert.alert('Error', 'Could not restore. Please try again.');
    } finally {
      setRestoring(false);
    }
  };

  if (region === null) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#00ff88" size="large" />
        <Text style={styles.loadingText}>INITIALIZING...</Text>
      </View>
    );
  }

  const isIndia = region === 'india';
  const price = isIndia ? '₹199' : '$4.99';
  const ctaText = isIndia ? 'UNLOCK FOR ₹199 →' : 'UNLOCK FOR $4.99 →';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.grid} />
      <View style={styles.lockWrap}>
        <Text style={styles.lockIcon}>🔒</Text>
      </View>
      <Text style={styles.headline}>You've found{'\n'}your edge.</Text>
      <Text style={styles.sub}>Level 2 is waiting.</Text>
      <View style={styles.hookBox}>
        <Text style={styles.hookText}>
          Most people never make it past Level 1.{'\n'}You did.{'\n\n'}
          That means you have something rare —{'\n'}
          <Text style={styles.hookGreen}>the discipline to learn.</Text>
          {'\n\n'}Level 2 is where real traders are made.{'\n\n'}
          One decision now.{'\n'}
          <Text style={styles.hookGreen}>Infinite edge forever.</Text>
        </Text>
      </View>
      {[
        { title: 'Levels 2–7', sub: 'Full progression through the entire trading mastery curriculum.' },
        { title: 'Daily Market Mood', sub: 'Daily scenarios based on live institutional order flow.' },
        { title: 'Behavior Analytics', sub: 'Deep psychological profiling of your trading habits.' },
        { title: 'Real-Time Simulation', sub: 'Zero-latency environment to test complex strategies.' },
      ].map((f, i) => (
        <View key={i} style={styles.feature}>
          <Text style={styles.check}>✓</Text>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>{f.title}</Text>
            <Text style={styles.featureSub}>{f.sub}</Text>
          </View>
        </View>
      ))}
      <View style={styles.priceBox}>
        <Text style={styles.priceLabel}>FULL ACCESS — ONE TIME</Text>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.priceSub}>
          {isIndia
            ? 'एक बार का भुगतान। कोई सदस्यता नहीं।'
            : 'One-time payment. No subscription. No bullshit.'}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.cta, loading && styles.ctaDisabled]}
        onPress={handlePurchase} disabled={loading}
      >
        {loading
          ? <ActivityIndicator color="#000000" />
          : <Text style={styles.ctaText}>{ctaText}</Text>
        }
      </TouchableOpacity>
      <Text style={styles.guarantee}>
        {isIndia
          ? 'संतुष्ट नहीं? 24 घंटे में पूरा रिफंड।'
          : 'Not satisfied? Full refund within 24 hours. No questions.'}
      </Text>
      <TouchableOpacity onPress={handleRestore} disabled={restoring}>
        <Text style={styles.restore}>
          {restoring ? 'Restoring...' : 'Restore previous purchase'}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.skip}>Maybe later</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { padding: 24, paddingTop: 60, alignItems: 'center', paddingBottom: 48 },
  loading: { flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center', gap: 16 },
  loadingText: { color: '#00ff88', letterSpacing: 4, fontSize: 12 },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  lockWrap: { width: 80, height: 80, borderRadius: 20, backgroundColor: 'rgba(255,215,0,0.08)', borderWidth: 1, borderColor: 'rgba(255,215,0,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  lockIcon: { fontSize: 32 },
  headline: { color: '#FFFFFF', fontSize: 36, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  sub: { color: 'rgba(255,255,255,0.5)', fontSize: 18, textAlign: 'center', marginBottom: 32 },
  hookBox: { borderWidth: 1, borderColor: '#1A1A1A', borderRadius: 12, padding: 24, marginBottom: 32, width: '100%' },
  hookText: { color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 26, textAlign: 'center' },
  hookGreen: { color: '#00ff88', fontWeight: '700' },
  feature: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20, width: '100%' },
  check: { color: '#00ff88', fontSize: 16, marginRight: 12, marginTop: 2 },
  featureText: { flex: 1 },
  featureTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', marginBottom: 2 },
  featureSub: { color: 'rgba(255,255,255,0.4)', fontSize: 13 },
  priceBox: { borderWidth: 1, borderColor: '#00ff88', borderRadius: 12, padding: 24, alignItems: 'center', marginTop: 8, marginBottom: 24, width: '100%' },
  priceLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 10, letterSpacing: 2, marginBottom: 8 },
  price: { color: '#FFFFFF', fontSize: 48, fontWeight: '700', marginBottom: 8 },
  priceSub: { color: 'rgba(255,255,255,0.3)', fontSize: 13, textAlign: 'center' },
  cta: { backgroundColor: '#00ff88', borderRadius: 14, padding: 20, alignItems: 'center', width: '100%', marginBottom: 16, shadowColor: '#00ff88', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 4 },
  ctaDisabled: { opacity: 0.5 },
  ctaText: { color: '#000000', fontWeight: '700', fontSize: 18, letterSpacing: 1 },
  guarantee: { color: 'rgba(255,255,255,0.3)', fontSize: 12, textAlign: 'center', marginBottom: 16 },
  restore: { color: 'rgba(255,255,255,0.3)', fontSize: 13, marginBottom: 12 },
  skip: { color: 'rgba(255,255,255,0.2)', fontSize: 13, marginBottom: 20 },
});