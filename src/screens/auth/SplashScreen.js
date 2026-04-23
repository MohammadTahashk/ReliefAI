import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const SplashScreen = ({ navigation }) => {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.75)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, tension: 70, friction: 8, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(() => navigation.replace('Onboarding'), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <Animated.View style={[styles.center, { opacity: fade, transform: [{ scale }] }]}>
        <View style={styles.iconCircle}>
          <Ionicons name="shield-checkmark" size={40} color="#fff" />
        </View>
        <Text style={styles.name}>ReliefAI</Text>
        <Text style={styles.tag}>Disaster Response. Faster.</Text>
      </Animated.View>
      <Animated.Text style={[styles.footer, { opacity: fade }]}>
        Powered by AI • Built for Emergencies
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  center: { alignItems: 'center' },
  iconCircle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)',
  },
  name: { fontSize: 34, fontWeight: '800', color: '#fff', letterSpacing: -1 },
  tag:  { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 6, letterSpacing: 0.5 },
  footer: { position: 'absolute', bottom: 32, fontSize: 11, color: 'rgba(255,255,255,0.4)' },
});

export default SplashScreen;
