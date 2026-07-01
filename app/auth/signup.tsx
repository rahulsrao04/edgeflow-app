import * as AuthSession from 'expo-auth-session';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

WebBrowser.maybeCompleteAuthSession();

const { width, height } = Dimensions.get('window');

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null);
  const [isLogin, setIsLogin] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [passFocus, setPassFocus] = useState(false);

  const createUserProgress = async (userId: string) => {
    await supabase.from('user_progress').upsert({
      user_id: userId,
      current_level: 0,
      streak_days: 1,
      last_active: new Date().toISOString().split('T')[0],
      is_pro: false,
    });
  };

  const handleEmailAuth = async () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Minimum 6 characters.');
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user) await createUserProgress(data.user.id);
      }
      router.replace('/home');
    } catch (error: any) {
      Alert.alert('Error', error.message ?? 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocial = async (provider: 'google' | 'apple') => {
    setSocialLoading(provider);
    try {
      const redirectUrl = AuthSession.makeRedirectUri({ scheme: 'edgeflow2' });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: redirectUrl, skipBrowserRedirect: true },
      });
      if (error) throw error;
      if (!data.url) throw new Error('No auth URL returned');
      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);
      if (result.type === 'success') {
        const params = new URLSearchParams(
          result.url.includes('#')
            ? result.url.split('#')[1]
            : result.url.split('?')[1]
        );
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        if (accessToken && refreshToken) {
          const { data: sessionData, error: sessionError } =
            await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
          if (sessionError) throw sessionError;
          if (sessionData.user) {
            await createUserProgress(sessionData.user.id);
            router.replace('/home');
          }
        }
      }
    } catch (error: any) {
      Alert.alert(`${provider} Sign In Failed`, error.message ?? 'Please try again.');
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.grid} />
      <View style={styles.glow} />
      <Text style={styles.logo}>EdgeFlow</Text>
      <View style={styles.logoLine} />
      <View style={styles.main}>
        <Text style={styles.headline}>Enter the market.</Text>
        <Text style={styles.subtext}>
          {isLogin ? 'Sign in to continue your journey.' : 'Create your account to track your progress and scores.'}
        </Text>
        <View style={styles.form}>
          <Text style={styles.label}>EMAIL</Text>
          <TextInput
            style={[styles.input, emailFocus && styles.inputFocus]}
            placeholder="your@email.com" placeholderTextColor="rgba(255,255,255,0.2)"
            value={email} onChangeText={setEmail}
            keyboardType="email-address" autoCapitalize="none"
            onFocus={() => setEmailFocus(true)} onBlur={() => setEmailFocus(false)}
          />
          <Text style={[styles.label, { marginTop: 16 }]}>PASSWORD</Text>
          <View style={styles.passWrap}>
            <TextInput
              style={[styles.input, styles.passInput, passFocus && styles.inputFocus]}
              placeholder="••••••••" placeholderTextColor="rgba(255,255,255,0.2)"
              value={password} onChangeText={setPassword}
              secureTextEntry={!showPass}
              onFocus={() => setPassFocus(true)} onBlur={() => setPassFocus(false)}
            />
            <TouchableOpacity style={styles.showBtn} onPress={() => setShowPass(!showPass)}>
              <Text style={styles.showText}>{showPass ? 'HIDE' : 'SHOW'}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.continueBtn, loading && styles.btnDisabled]}
            onPress={handleEmailAuth} disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#000000" />
              : <Text style={styles.continueBtnText}>{isLogin ? 'Sign In →' : 'Continue →'}</Text>
            }
          </TouchableOpacity>
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>
          <TouchableOpacity
            style={[styles.socialBtn, socialLoading === 'google' && styles.btnDisabled]}
            onPress={() => handleSocial('google')} disabled={socialLoading !== null}
          >
            {socialLoading === 'google'
              ? <ActivityIndicator color="#FFFFFF" size="small" />
              : <><Text style={styles.googleG}>G</Text><Text style={styles.socialText}>Continue with Google</Text></>
            }
          </TouchableOpacity>
          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.socialBtn, styles.appleBtn, socialLoading === 'apple' && styles.btnDisabled]}
              onPress={() => handleSocial('apple')} disabled={socialLoading !== null}
            >
              {socialLoading === 'apple'
                ? <ActivityIndicator color="#000000" size="small" />
                : <><Text style={styles.appleA}></Text><Text style={styles.appleText}>Continue with Apple</Text></>
              }
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.switchText}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <Text style={styles.switchLink}>{isLogin ? 'Sign up' : 'Sign in'}</Text>
            </Text>
          </TouchableOpacity>
          <Text style={styles.privacy}>By continuing you agree to our Terms and Privacy Policy</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { minHeight: height },
  grid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 0.5, borderColor: 'rgba(0,255,136,0.06)' },
  glow: { position: 'absolute', top: height * 0.1, left: width * 0.1, right: width * 0.1, bottom: height * 0.3, backgroundColor: 'rgba(0,255,136,0.07)', borderRadius: 999 },
  logo: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', letterSpacing: 3, textAlign: 'center', marginTop: 56 },
  logoLine: { width: 32, height: 1, backgroundColor: '#00ff88', alignSelf: 'center', marginTop: 8 },
  main: { paddingHorizontal: 24, marginTop: 40 },
  headline: { color: '#FFFFFF', fontSize: 32, fontWeight: '700', textAlign: 'center' },
  subtext: { color: 'rgba(255,255,255,0.4)', fontSize: 14, textAlign: 'center', paddingHorizontal: 32, marginTop: 12, lineHeight: 20 },
  form: { marginTop: 36 },
  label: { color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: '500', letterSpacing: 2, marginBottom: 8 },
  input: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 16, color: '#FFFFFF', fontSize: 15 },
  inputFocus: { borderColor: 'rgba(0,255,136,0.5)' },
  passWrap: { position: 'relative' },
  passInput: { paddingRight: 60 },
  showBtn: { position: 'absolute', right: 16, top: 18 },
  showText: { color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: 1 },
  continueBtn: { backgroundColor: '#00ff88', borderRadius: 14, padding: 18, alignItems: 'center', marginTop: 24, shadowColor: '#00ff88', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 4 },
  btnDisabled: { opacity: 0.5 },
  continueBtnText: { color: '#000000', fontSize: 16, fontWeight: '700' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 24, marginBottom: 16 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.08)' },
  dividerText: { color: 'rgba(255,255,255,0.25)', fontSize: 13, paddingHorizontal: 16 },
  socialBtn: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  socialText: { color: '#FFFFFF', fontSize: 15, fontWeight: '500' },
  googleG: { color: '#00ff88', fontSize: 18, fontWeight: '700', marginRight: 12 },
  appleBtn: { backgroundColor: '#FFFFFF' },
  appleA: { color: '#000000', fontSize: 18, marginRight: 12 },
  appleText: { color: '#000000', fontSize: 15, fontWeight: '600' },
  switchText: { color: 'rgba(255,255,255,0.35)', fontSize: 14, textAlign: 'center', marginTop: 8 },
  switchLink: { color: 'rgba(0,255,136,0.8)' },
  privacy: { color: 'rgba(255,255,255,0.2)', fontSize: 11, textAlign: 'center', marginTop: 12, marginBottom: 40, lineHeight: 16 },
});