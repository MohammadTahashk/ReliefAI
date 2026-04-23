import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { incidentService } from '../../services/incidentService';
import Card from '../../components/Card';
import IncidentCard from '../../components/IncidentCard';
import LoadingOverlay from '../../components/LoadingOverlay';
import { colors } from '../../theme/colors';

const VolunteerDashboard = ({ navigation }) => {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    incidentService.getVolunteerIncidents('NDRF Team Alpha').then(d => { setIncidents(d); setLoading(false); });
  }, []);

  if (loading) return <LoadingOverlay message="Loading..." />;

  const active   = incidents.filter(i => i.status !== 'resolved');
  const resolved = incidents.filter(i => i.status === 'resolved');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hey, {user?.name?.split(' ')[0]} 🦺</Text>
          <Text style={styles.sub}>NDRF Team Alpha</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="notifications-outline" size={22} color="#212121" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Status */}
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Available for rescue tasks</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Active',   value: active.length,   color: colors.primary,   icon: 'alert-circle' },
            { label: 'Resolved', value: resolved.length, color: colors.success,   icon: 'checkmark-circle' },
            { label: 'Total',    value: incidents.length, color: colors.secondary, icon: 'list' },
          ].map(s => (
            <Card key={s.label} style={[styles.statCard, { borderTopColor: s.color, borderTopWidth: 2 }]}>
              <Ionicons name={s.icon} size={18} color={s.color} />
              <Text style={[styles.statVal, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </Card>
          ))}
        </View>

        {/* Active assignments */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Active Assignments</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Incidents')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {active.length === 0
          ? <Card style={styles.emptyCard}>
              <Ionicons name="checkmark-circle" size={26} color={colors.success} />
              <Text style={styles.emptyTitle}>All clear!</Text>
              <Text style={styles.emptyText}>No active assignments.</Text>
            </Card>
          : active.slice(0, 3).map(inc => (
            <IncidentCard key={inc.id} incident={inc}
              onPress={() => navigation.navigate('Incidents', { screen: 'VolunteerIncidentDetail', params: { incidentId: inc.id } })} />
          ))
        }

        <Card style={styles.tipCard}>
          <Text style={styles.tipTitle}>🦺 Safety First</Text>
          <Text style={styles.tipText}>Confirm your safety before approaching. Wear protective gear and stay in contact with your team.</Text>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  greeting: { fontSize: 16, fontWeight: '700', color: '#212121' },
  sub:      { fontSize: 11, color: colors.secondary, marginTop: 1, fontWeight: '600' },
  scroll:   { padding: 12, paddingBottom: 32 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#E8F5E9', borderRadius: 10, padding: 10, marginBottom: 12 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  statusText: { fontSize: 12, color: colors.success, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  statCard: { flex: 1, alignItems: 'center', gap: 3 },
  statVal:  { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 11, color: '#9E9E9E' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#212121' },
  seeAll: { fontSize: 12, color: colors.secondary, fontWeight: '600' },
  emptyCard: { alignItems: 'center', paddingVertical: 20, gap: 6 },
  emptyTitle: { fontSize: 14, fontWeight: '600', color: colors.success },
  emptyText:  { fontSize: 12, color: '#9E9E9E' },
  tipCard: { marginTop: 4, backgroundColor: '#E3F2FD', borderColor: '#90CAF9' },
  tipTitle: { fontSize: 12, fontWeight: '700', color: colors.secondary, marginBottom: 4 },
  tipText:  { fontSize: 12, color: colors.secondary, lineHeight: 17 },
});

export default VolunteerDashboard;
