import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Modal, Animated, Alert, TextInput, ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { incidentService } from '../../services/incidentService';
import { mockIncidents } from '../../data/mockData';
import StatusBadge from '../../components/StatusBadge';
import { colors } from '../../theme/colors';
import { timeAgo, getDisasterIcon } from '../../utils/helpers';

const DISASTER_TYPES = ['Flood', 'Earthquake', 'Fire', 'Medical Emergency', 'Landslide', 'Other'];

export default function VictimHomeScreen({ navigation }) {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();

  // Pulse ring animation
  const ring1 = useRef(new Animated.Value(1)).current;
  const ring2 = useRef(new Animated.Value(1)).current;
  const ring1Opacity = useRef(new Animated.Value(0.6)).current;
  const ring2Opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(ring1, { toValue: 1.35, duration: 1200, useNativeDriver: true }),
            Animated.timing(ring1Opacity, { toValue: 0, duration: 1200, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(ring1, { toValue: 1, duration: 0, useNativeDriver: true }),
            Animated.timing(ring1Opacity, { toValue: 0.6, duration: 0, useNativeDriver: true }),
          ]),
        ])
      ).start();
      setTimeout(() => {
        Animated.loop(
          Animated.sequence([
            Animated.parallel([
              Animated.timing(ring2, { toValue: 1.6, duration: 1200, useNativeDriver: true }),
              Animated.timing(ring2Opacity, { toValue: 0, duration: 1200, useNativeDriver: true }),
            ]),
            Animated.parallel([
              Animated.timing(ring2, { toValue: 1, duration: 0, useNativeDriver: true }),
              Animated.timing(ring2Opacity, { toValue: 0.3, duration: 0, useNativeDriver: true }),
            ]),
          ])
        ).start();
      }, 400);
    };
    pulse();
  }, []);

  const [sosModal, setSosModal]   = useState(false);
  const [sosStep, setSosStep]     = useState('confirm');
  const [disasterType, setDisasterType] = useState('Flood');
  const [note, setNote]           = useState('');
  const [created, setCreated]     = useState(null);

  const myIncidents = mockIncidents.filter(i => i.victimName === user?.name).slice(0, 3);
  const activeInc   = myIncidents.find(i => i.status !== 'resolved');

  const sendSOS = async () => {
    setSosStep('sending');
    try {
      const inc = await incidentService.createSOS({
        victimName: user?.name || 'Unknown', phone: user?.phone || '',
        disasterType, location: user?.location || 'Unknown',
        latitude: 24.8607, longitude: 67.0104, note,
      });
      setCreated(inc);
      setSosStep('done');
    } catch {
      Alert.alert('Error', 'Failed to send SOS. Try again.');
      setSosModal(false);
    }
  };

  const openSOS = () => { setSosStep('confirm'); setNote(''); setSosModal(true); };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Top bar ── */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.topName}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
          <Text style={styles.topSub}>Stay safe. Help is always near.</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn} onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="notifications-outline" size={22} color="#212121" />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Active incident banner */}
        {activeInc && (
          <TouchableOpacity style={styles.activeBanner}
            onPress={() => navigation.navigate('IncidentTracking', { incidentId: activeInc.id })}>
            <View style={styles.activeDot} />
            <Text style={styles.activeBannerText}>Active SOS in progress — Tap to track</Text>
            <Ionicons name="chevron-forward" size={14} color="#fff" />
          </TouchableOpacity>
        )}

        {/* ── Emergency SOS Card ── */}
        <View style={styles.sosCard}>
          <Text style={styles.sosCardLabel}>EMERGENCY SOS</Text>

          {/* Pulse rings + button */}
          <View style={styles.sosCenter}>
            <Animated.View style={[styles.ring, { transform: [{ scale: ring2 }], opacity: ring2Opacity }]} />
            <Animated.View style={[styles.ring, styles.ringInner, { transform: [{ scale: ring1 }], opacity: ring1Opacity }]} />
            <TouchableOpacity style={styles.sosBtn} onPress={openSOS} activeOpacity={0.85}>
              <Ionicons name="alert-circle" size={28} color="#fff" />
              <Text style={styles.sosBtnText}>SOS</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sosHint}>Tap to send emergency alert with your location</Text>

          {/* Quick actions row */}
          <View style={styles.quickRow}>
            {[
              { icon: 'shield-checkmark', label: 'Safety Tips', screen: 'Safety',   color: '#2E7D32', bg: '#E8F5E9' },
              { icon: 'call',             label: 'Contacts',    screen: 'Contacts',  color: '#1565C0', bg: '#E3F2FD' },
              { icon: 'person',           label: 'Profile',     screen: 'Profile',   color: '#6A1B9A', bg: '#F3E5F5' },
            ].map(a => (
              <TouchableOpacity key={a.label} style={[styles.quickCard, { backgroundColor: a.bg }]}
                onPress={() => navigation.navigate(a.screen)} activeOpacity={0.8}>
                <View style={[styles.quickIconWrap, { backgroundColor: a.color + '22' }]}>
                  <Ionicons name={a.icon} size={18} color={a.color} />
                </View>
                <Text style={[styles.quickLabel, { color: a.color }]}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── My Incidents ── */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>My Incidents</Text>
          {myIncidents.length > 0 && (
            <TouchableOpacity onPress={() => navigation.navigate('IncidentTracking', { incidentId: myIncidents[0].id })}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          )}
        </View>

        {myIncidents.length === 0
          ? <View style={styles.emptyCard}>
              <Ionicons name="checkmark-circle-outline" size={28} color="#BDBDBD" />
              <Text style={styles.emptyText}>No incidents yet. Stay safe!</Text>
            </View>
          : myIncidents.map(inc => (
            <TouchableOpacity key={inc.id} style={styles.incCard}
              onPress={() => navigation.navigate('IncidentTracking', { incidentId: inc.id })} activeOpacity={0.8}>
              <View style={[styles.incStrip, { backgroundColor: inc.status === 'resolved' ? colors.success : colors.primary }]} />
              <View style={styles.incBody}>
                <View style={styles.incRow}>
                  <Text style={styles.incIcon}>{getDisasterIcon(inc.disasterType)}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.incType}>{inc.disasterType}</Text>
                    <Text style={styles.incTime}>{timeAgo(inc.createdAt)}</Text>
                  </View>
                  <StatusBadge status={inc.status} size="sm" />
                </View>
                {inc.note ? <Text style={styles.incNote} numberOfLines={1}>{inc.note}</Text> : null}
              </View>
            </TouchableOpacity>
          ))
        }

        {/* Safety tip */}
        <View style={styles.tipCard}>
          <Ionicons name="information-circle" size={16} color={colors.secondary} />
          <Text style={styles.tipText}>Keep your phone charged and location services enabled. In real emergency call <Text style={{ fontWeight: '800' }}>112</Text>.</Text>
        </View>

      </ScrollView>

      {/* ── SOS Modal ── */}
      <Modal visible={sosModal} transparent animationType="slide" statusBarTranslucent>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            {sosStep === 'confirm' && <>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetIconWrap}><Ionicons name="alert-circle" size={30} color={colors.primary} /></View>
              <Text style={styles.sheetTitle}>Send Emergency SOS?</Text>
              <Text style={styles.sheetDesc}>This will immediately alert the nearest rescue team with your GPS location. Only use in a real emergency.</Text>
              <TouchableOpacity style={styles.confirmBtn} onPress={() => setSosStep('form')}>
                <Ionicons name="alert-circle" size={16} color="#fff" />
                <Text style={styles.confirmBtnText}>  Yes, I Need Help</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setSosModal(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </>}

            {sosStep === 'form' && <>
              <View style={styles.sheetHandle} />
              <Text style={styles.sheetTitle}>Emergency Details</Text>
              <Text style={styles.formLabel}>Type of Emergency</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
                {DISASTER_TYPES.map(t => (
                  <TouchableOpacity key={t} style={[styles.chip, disasterType === t && styles.chipActive]} onPress={() => setDisasterType(t)}>
                    <Text style={[styles.chipText, disasterType === t && styles.chipTextActive]}>{getDisasterIcon(t)} {t}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <Text style={styles.formLabel}>Additional Note (optional)</Text>
              <TextInput style={styles.noteInput} value={note} onChangeText={setNote}
                placeholder="e.g. Trapped on rooftop, need medical help..."
                placeholderTextColor="#BDBDBD" multiline numberOfLines={3} />
              <TouchableOpacity style={styles.confirmBtn} onPress={sendSOS}>
                <Text style={styles.confirmBtnText}>🆘 Send SOS Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setSosModal(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </>}

            {sosStep === 'sending' && (
              <View style={styles.sendingWrap}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.sendingText}>Sending SOS...</Text>
                <Text style={styles.sendingSub}>Locating nearest rescue team</Text>
              </View>
            )}

            {sosStep === 'done' && <>
              <View style={styles.sheetHandle} />
              <View style={[styles.sheetIconWrap, { backgroundColor: '#E8F5E9' }]}>
                <Ionicons name="checkmark-circle" size={30} color={colors.success} />
              </View>
              <Text style={styles.sheetTitle}>SOS Sent!</Text>
              <View style={styles.confirmBox}>
                <Text style={styles.confirmBoxText}>📍 SOS received by central system. Locating nearest available team.</Text>
              </View>
              <TouchableOpacity style={styles.confirmBtn} onPress={() => {
                setSosModal(false);
                if (created) navigation.navigate('IncidentTracking', { incidentId: created.id });
              }}>
                <Text style={styles.confirmBtnText}>Track My Rescue →</Text>
              </TouchableOpacity>
            </>}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: '#F5F5F5' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  topName: { fontSize: 15, fontWeight: '700', color: '#212121' },
  topSub:  { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  notifBtn: { position: 'relative', padding: 4 },
  notifDot: { position: 'absolute', top: 4, right: 4, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  scroll: { padding: 14, paddingBottom: 32 },

  activeBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.secondary, borderRadius: 12, padding: 11, marginBottom: 14 },
  activeDot:    { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' },
  activeBannerText: { fontSize: 12, color: '#fff', flex: 1, fontWeight: '600' },

  // SOS Card
  sosCard: { backgroundColor: '#fff', borderRadius: 18, padding: 20, marginBottom: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  sosCardLabel: { fontSize: 10, fontWeight: '800', color: '#9E9E9E', letterSpacing: 2, marginBottom: 20 },
  sosCenter: { width: 120, height: 120, justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  ring: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(211,47,47,0.15)' },
  ringInner: { backgroundColor: 'rgba(211,47,47,0.25)' },
  sosBtn: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: colors.primary,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5, shadowRadius: 12, elevation: 8,
  },
  sosBtnText: { fontSize: 22, fontWeight: '900', color: '#fff', letterSpacing: 2, marginTop: 2 },
  sosHint: { fontSize: 11, color: '#9E9E9E', marginBottom: 18, textAlign: 'center' },

  quickRow: { flexDirection: 'row', gap: 10, width: '100%' },
  quickCard: { flex: 1, borderRadius: 12, padding: 12, alignItems: 'center', gap: 6 },
  quickIconWrap: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  quickLabel: { fontSize: 11, fontWeight: '700', textAlign: 'center' },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#212121' },
  seeAll: { fontSize: 12, color: colors.secondary, fontWeight: '600' },

  emptyCard: { backgroundColor: '#fff', borderRadius: 14, padding: 20, alignItems: 'center', gap: 8, marginBottom: 12 },
  emptyText: { fontSize: 13, color: '#9E9E9E' },

  incCard: { backgroundColor: '#fff', borderRadius: 14, marginBottom: 8, flexDirection: 'row', overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  incStrip: { width: 3 },
  incBody: { flex: 1, padding: 12 },
  incRow:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  incIcon: { fontSize: 20 },
  incType: { fontSize: 13, fontWeight: '600', color: '#212121' },
  incTime: { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  incNote: { fontSize: 11, color: '#9E9E9E', marginTop: 5, fontStyle: 'italic' },

  tipCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: '#E3F2FD', borderRadius: 12, padding: 12, marginTop: 4 },
  tipText: { fontSize: 12, color: colors.secondary, flex: 1, lineHeight: 17 },

  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  sheet:   { backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20, paddingBottom: 36, alignItems: 'center' },
  sheetHandle: { width: 36, height: 4, backgroundColor: '#E0E0E0', borderRadius: 2, marginBottom: 16 },
  sheetIconWrap: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  sheetTitle: { fontSize: 17, fontWeight: '700', color: '#212121', marginBottom: 6, textAlign: 'center' },
  sheetDesc:  { fontSize: 13, color: '#757575', textAlign: 'center', marginBottom: 18, lineHeight: 19 },
  formLabel:  { fontSize: 12, fontWeight: '600', color: '#212121', alignSelf: 'flex-start', marginBottom: 7 },
  chip:       { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5, borderColor: '#E0E0E0', marginRight: 7, backgroundColor: '#fff' },
  chipActive: { borderColor: colors.primary, backgroundColor: '#FFF5F5' },
  chipText:   { fontSize: 12, color: '#757575', fontWeight: '600' },
  chipTextActive: { color: colors.primary },
  noteInput:  { width: '100%', borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 10, padding: 10, fontSize: 13, color: '#212121', height: 72, textAlignVertical: 'top', marginBottom: 14 },
  confirmBtn: { width: '100%', backgroundColor: colors.primary, borderRadius: 12, padding: 13, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginBottom: 8 },
  confirmBtnText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  cancelBtn:  { padding: 8 },
  cancelBtnText: { fontSize: 13, color: '#9E9E9E' },
  sendingWrap: { alignItems: 'center', paddingVertical: 28 },
  sendingText: { fontSize: 16, fontWeight: '700', color: '#212121', marginTop: 14 },
  sendingSub:  { fontSize: 12, color: '#9E9E9E', marginTop: 4 },
  confirmBox:  { backgroundColor: '#E8F5E9', borderRadius: 10, padding: 12, marginBottom: 14, width: '100%' },
  confirmBoxText: { fontSize: 13, color: colors.success, textAlign: 'center', lineHeight: 18 },
});
