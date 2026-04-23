import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/Button';
import InputField from '../../components/InputField';
import { useAuth } from '../../hooks/useAuth';
import { colors } from '../../theme/colors';
import { isValidEmail } from '../../utils/helpers';

const DEMO_USERS = [
  {
    label: 'Victim / Civilian',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    icon: '🆘',
    color: '#D32F2F',
    bg: '#FFF5F5',
    border: '#FFCDD2',
    role: 'Send SOS & track rescue',
  },
  {
    label: 'Volunteer',
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    icon: '🦺',
    color: '#1565C0',
    bg: '#E3F2FD',
    border: '#90CAF9',
    role: 'Accept & manage tasks',
  },
  {
    label: 'NGO Admin',
    name: 'Anjali Singh',
    email: 'anjali@ngo.org',
    icon: '🏛️',
    color: '#6A1B9A',
    bg: '#F3E5F5',
    border: '#CE93D8',
    role: 'Monitor all incidents',
  },
];

export default function LoginScreen({ navigation }) {
  const { login, loading } = useAuth();
  const insets = useSafeAreaInsets();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState({});
  const [demoLoading, setDemoLoading] = useState(null);

  const validate = () => {
    const e = {};
    if (!email) e.email = 'Email is required';
    else if (!isValidEmail(email)) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try { await login(email, password); }
    catch (err) { Alert.alert('Login Failed', err.message); }
  };

  const demoLogin = async (d) => {
    setDemoLoading(d.email);
    try { await login(d.email, 'demo123'); }
    catch (err) { Alert.alert('Error', err.message); }
    finally { setDemoLoading(null); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 28, paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Ionicons name="shield-checkmark" size={22} color="#fff" />
          </View>
          <View>
            <Text style={styles.logoText}>ReliefAI</Text>
            <Text style={styles.logoSub}>India Disaster Response</Text>
          </View>
        </View>

        <Text style={styles.heading}>Welcome back 🙏</Text>
        <Text style={styles.sub}>Sign in to your account</Text>

        <InputField
          label="Email" value={email} onChangeText={setEmail}
          placeholder="you@example.com" keyboardType="email-address"
          autoCapitalize="none" icon="mail-outline" error={errors.email}
        />
        <InputField
          label="Password" value={password} onChangeText={setPassword}
          placeholder="Your password" secureTextEntry
          icon="lock-closed-outline" error={errors.password}
        />

        <Button title="Sign In" onPress={handleLogin} loading={loading} style={styles.loginBtn} />

        {/* Demo section */}
        <View style={styles.demoSection}>
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Quick Demo Login</Text>
            <View style={styles.dividerLine} />
          </View>

          {DEMO_USERS.map(d => (
            <TouchableOpacity
              key={d.email}
              style={[styles.demoCard, { backgroundColor: d.bg, borderColor: d.border }]}
              onPress={() => demoLogin(d)}
              activeOpacity={0.75}
              disabled={!!demoLoading}
            >
              <Text style={styles.demoCardIcon}>{d.icon}</Text>
              <View style={styles.demoCardInfo}>
                <Text style={[styles.demoCardLabel, { color: d.color }]}>{d.label}</Text>
                <Text style={styles.demoCardName}>{d.name}</Text>
                <Text style={styles.demoCardRole}>{d.role}</Text>
              </View>
              <View style={[styles.demoCardArrow, { backgroundColor: d.color }]}>
                {demoLoading === d.email
                  ? <Ionicons name="hourglass-outline" size={13} color="#fff" />
                  : <Ionicons name="arrow-forward" size={13} color="#fff" />
                }
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Emergency note */}
        <View style={styles.emergencyNote}>
          <Ionicons name="alert-circle-outline" size={14} color={colors.primary} />
          <Text style={styles.emergencyNoteText}>
            Real emergency? Call <Text style={styles.emergencyNum}>112</Text> (National Emergency) immediately.
          </Text>
        </View>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  content:   { paddingHorizontal: 20 },

  logoRow:  { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 24 },
  logoIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  logoText: { fontSize: 20, fontWeight: '800', color: colors.primary, lineHeight: 22 },
  logoSub:  { fontSize: 10, color: '#9E9E9E', fontWeight: '600', letterSpacing: 0.3 },

  heading: { fontSize: 22, fontWeight: '700', color: '#212121', marginBottom: 3 },
  sub:     { fontSize: 13, color: '#757575', marginBottom: 20 },

  loginBtn: { marginTop: 4, marginBottom: 4 },

  // Demo section
  demoSection: { marginTop: 20 },
  dividerRow:  { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E0E0E0' },
  dividerText: { fontSize: 11, color: '#9E9E9E', fontWeight: '600', letterSpacing: 0.5 },

  demoCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 13, borderRadius: 14, borderWidth: 1.5,
    marginBottom: 10, gap: 12,
  },
  demoCardIcon:  { fontSize: 28 },
  demoCardInfo:  { flex: 1 },
  demoCardLabel: { fontSize: 13, fontWeight: '700', marginBottom: 1 },
  demoCardName:  { fontSize: 12, color: '#555', fontWeight: '500' },
  demoCardRole:  { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  demoCardArrow: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },

  emergencyNote: {
    flexDirection: 'row', alignItems: 'center', gap: 7,
    backgroundColor: '#FFF5F5', borderRadius: 10, padding: 10,
    marginTop: 14, borderWidth: 1, borderColor: '#FFCDD2',
  },
  emergencyNoteText: { fontSize: 11, color: '#555', flex: 1, lineHeight: 16 },
  emergencyNum:      { fontWeight: '800', color: colors.primary },

  signupRow:  { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  signupText: { fontSize: 13, color: '#757575' },
  signupLink: { fontSize: 13, color: colors.primary, fontWeight: '700' },
});
