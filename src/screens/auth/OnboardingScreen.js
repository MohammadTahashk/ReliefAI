import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', icon: 'alert-circle', color: colors.primary,   bg: '#FFF5F5', title: 'Send SOS Instantly',     desc: 'One tap sends your location and emergency details to the nearest rescue team.' },
  { id: '2', icon: 'people',       color: colors.secondary, bg: '#F0F4FF', title: 'Coordinated Rescue',     desc: 'Volunteers and NGOs work together in real-time to reach you fast.' },
  { id: '3', icon: 'navigate',     color: '#7B1FA2',        bg: '#F9F0FF', title: 'Track Your Rescue',      desc: 'Follow every step of your rescue operation live — from assignment to arrival.' },
  { id: '4', icon: 'shield-checkmark', color: colors.success, bg: '#F0FFF4', title: 'Stay Safe & Informed', desc: 'Access safety tips, emergency contacts, and real-time updates.' },
];

const OnboardingScreen = ({ navigation }) => {
  const [idx, setIdx] = useState(0);
  const ref = useRef(null);
  const insets = useSafeAreaInsets();

  const next = () => {
    if (idx < slides.length - 1) {
      ref.current?.scrollToIndex({ index: idx + 1 });
      setIdx(idx + 1);
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 16 }]}>
      <FlatList
        ref={ref} data={slides} horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={i => i.id}
        onMomentumScrollEnd={e => setIdx(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { backgroundColor: item.bg }]}>
            <View style={[styles.iconCircle, { backgroundColor: item.color + '18' }]}>
              <Ionicons name={item.icon} size={52} color={item.color} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === idx && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.actions}>
        <Button title={idx === slides.length - 1 ? 'Get Started' : 'Next'} onPress={next} />
        {idx < slides.length - 1 && (
          <TouchableOpacity onPress={() => navigation.replace('Login')} style={styles.skip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  slide: {
    width, flex: 1,
    justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 28,
  },
  iconCircle: {
    width: 110, height: 110, borderRadius: 55,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 28,
  },
  title: { fontSize: 20, fontWeight: '700', color: '#212121', textAlign: 'center', marginBottom: 10 },
  desc:  { fontSize: 14, color: '#757575', textAlign: 'center', lineHeight: 21 },
  dots:  { flexDirection: 'row', justifyContent: 'center', gap: 6, marginVertical: 18 },
  dot:   { width: 7, height: 7, borderRadius: 4, backgroundColor: '#E0E0E0' },
  dotActive: { width: 20, backgroundColor: colors.primary },
  actions: { paddingHorizontal: 20 },
  skip: { alignItems: 'center', paddingVertical: 10, marginTop: 4 },
  skipText: { fontSize: 13, color: '#9E9E9E' },
});

export default OnboardingScreen;
