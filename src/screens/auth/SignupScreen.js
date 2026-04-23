import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import InputField from '../../components/InputField';
import { useAuth } from '../../hooks/useAuth';
import { colors } from '../../theme/colors';
import { isValidEmail, isValidPhone } from '../../utils/helpers';

const ROLES = [
  { id: 'victim',    label: 'Victim / Civilian',  icon: '🆘', desc: 'I need help during a disaster' },
  { id: 'volunteer', label: 'Volunteer / Rescuer', icon: '🦺', desc: 'I want to help rescue people' },
  { id: 'admin',     label: 'NGO / Admin',         icon: '🏛️', desc: 'I manage rescue operations' },
];

const SignupScreen = ({ navigation }) => {
  const { signup, loading } = useAuth();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'victim' });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email || !isValidEmail(form.email)) e.email = 'Valid email required';
    if (!form.phone || !isValidPhone(form.phone)) e.phone = 'Valid phone required';
    if (!form.password || form.password.length < 6) e.password = 'Min 6 characters';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    try { await signup(form); }
    catch (err) { Alert.alert('Signup Failed', err.message); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.sub}>Join the rescue network</Text>

        <InputField label="Full Name"     value={form.name}     onChangeText={v => set('name', v)}     placeholder="Your full name"       icon="person-outline"      error={errors.name} />
        <InputField label="Email"         value={form.email}    onChangeText={v => set('email', v)}    placeholder="you@example.com"      icon="mail-outline"        error={errors.email}    keyboardType="email-address" autoCapitalize="none" />
        <InputField label="Phone"         value={form.phone}    onChangeText={v => set('phone', v)}    placeholder="+91-98765-43210"      icon="call-outline"        error={errors.phone}    keyboardType="phone-pad" />
        <InputField label="Password"      value={form.password} onChangeText={v => set('password', v)} placeholder="Min. 6 characters"    icon="lock-closed-outline" error={errors.password} secureTextEntry />

        <Text style={styles.roleLabel}>I am a...</Text>
        {ROLES.map(role => (
          <TouchableOpacity key={role.id} style={[styles.roleCard, form.role === role.id && styles.roleCardActive]} onPress={() => set('role', role.id)}>
            <Text style={styles.roleIcon}>{role.icon}</Text>
            <View style={styles.roleInfo}>
              <Text style={[styles.roleName, form.role === role.id && { color: colors.primary }]}>{role.label}</Text>
              <Text style={styles.roleDesc}>{role.desc}</Text>
            </View>
            {form.role === role.id && (
              <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
            )}
          </TouchableOpacity>
        ))}

        <Button title="Create Account" onPress={handleSignup} loading={loading} style={styles.btn} />

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  content:   { paddingHorizontal: 20 },
  back:      { marginBottom: 12 },
  backText:  { fontSize: 13, color: colors.primary, fontWeight: '600' },
  heading:   { fontSize: 22, fontWeight: '700', color: '#212121', marginBottom: 3 },
  sub:       { fontSize: 13, color: '#757575', marginBottom: 18 },
  roleLabel: { fontSize: 13, fontWeight: '600', color: '#212121', marginBottom: 8 },
  roleCard:  { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0E0E0', backgroundColor: '#fff', marginBottom: 8, gap: 10 },
  roleCardActive: { borderColor: colors.primary, backgroundColor: '#FFF5F5' },
  roleIcon:  { fontSize: 22 },
  roleInfo:  { flex: 1 },
  roleName:  { fontSize: 13, fontWeight: '600', color: '#212121' },
  roleDesc:  { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  check:     { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  checkText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  btn:       { marginTop: 14 },
  loginRow:  { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  loginText: { fontSize: 13, color: '#757575' },
  loginLink: { fontSize: 13, color: colors.primary, fontWeight: '700' },
});

export default SignupScreen;
