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

const NGODashboard = ({ navigation }) => {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [analytics, setAnalytics] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([incidentService.getAnalytics(), incidentService.getAllIncidents('all')]).then(([stats, incs]) => {
      setAnalytics(stats); setRecent(incs.slice(0, 4)); setLoading(false);
    });
  }, []);

  if (loading) return <LoadingOverlay message="Loading..." />;

  const stats = [
    { label: 'Total',      value: analytics?.totalIncidents, color: colors.secondary, icon: 'list',             bg: '#F0F4FF' },
    { label: 'Pending',    value: analytics?.pending,        color: colors.statusPending, icon: 'time',         bg: '#FFF8F0' },
    { label: 'Assigned',   value: analytics?.assigned,       color: colors.statusAssigned, icon: 'person',      bg: '#F0F4FF' },
    { label: 'Resolved',   value: analytics?.resolved,       color: colors.statusResolved, icon: 'checkmark-circle', bg: '#F0FFF4' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Command Center</Text>
          <Text style={styles.sub}>{user?.organization || 'National Disaster Relief Foundation'}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={{ position: 'relative' }}>
          <Ionicons name="notifications-outline" size={22} color="#212121" />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Critical alert */}
        {analytics?.pending > 0 && (
          <TouchableOpacity style={styles.alert} onPress={() => navigation.navigate('Incidents')}>
            <Ionicons name="alert-circle" size={14} color="#fff" />
            <Text style={styles.alertText}>{analytics.pending} pending SOS need team assignment</Text>
            <Ionicons name="chevron-forward" size={13} color="#fff" />
          </TouchableOpacity>
        )}

        {/* Stats grid */}
        <Text style={styles.sectionTitle}>Live Overview</Text>
        <View style={styles.statsGrid}>
          {stats.map(s => (
            <Card key={s.label} style={[styles.statCard, { backgroundColor: s.bg }]}>
              <View style={[styles.statIcon, { backgroundColor: s.color + '22' }]}>
                <Ionicons name={s.icon} size={16} color={s.color} />
              </View>
              <Text style={[styles.statVal, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </Card>
          ))}
        </View>

        {/* Performance */}
        <Card style={styles.perfCard}>
          <Text style={styles.perfTitle}>Response Performance</Text>
          <View style={styles.perfRow}>
            {[
              { val: analytics?.avgResponseTime, label: 'Avg Response' },
              { val: analytics?.activeTeams,     label: 'Active Teams' },
              { val: analytics?.volunteersDeployed, label: 'Volunteers' },
            ].map((p, i) => (
              <React.Fragment key={p.label}>
                {i > 0 && <View style={styles.perfDivider} />}
                <View style={styles.perfStat}>
                  <Text style={styles.perfVal}>{p.val}</Text>
                  <Text style={styles.perfLabel}>{p.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </Card>

        {/* Recent */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Recent Incidents</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Incidents')}>
            <Text style={styles.seeAll}>View All</Text>
          </TouchableOpacity>
        </View>
        {recent.map(inc => (
          <IncidentCard key={inc.id} incident={inc}
            onPress={() => navigation.navigate('Incidents', { screen: 'NGOIncidentDetail', params: { incidentId: inc.id } })} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  greeting: { fontSize: 16, fontWeight: '700', color: '#212121' },
  sub:      { fontSize: 11, color: colors.secondary, marginTop: 1, fontWeight: '600' },
  notifDot: { position: 'absolute', top: 0, right: 0, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  scroll:   { padding: 12, paddingBottom: 32 },
  alert: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.primary, borderRadius: 10, padding: 10, marginBottom: 12 },
  alertText: { fontSize: 12, color: '#fff', flex: 1, fontWeight: '600' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#212121', marginBottom: 8 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  statCard:  { width: '47%', alignItems: 'center', gap: 4, borderWidth: 0 },
  statIcon:  { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  statVal:   { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 11, color: '#9E9E9E' },
  perfCard:  { marginBottom: 12 },
  perfTitle: { fontSize: 12, fontWeight: '600', color: '#9E9E9E', marginBottom: 10 },
  perfRow:   { flexDirection: 'row', justifyContent: 'space-around' },
  perfStat:  { alignItems: 'center' },
  perfVal:   { fontSize: 16, fontWeight: '700', color: '#212121' },
  perfLabel: { fontSize: 11, color: '#9E9E9E', marginTop: 2 },
  perfDivider: { width: 1, backgroundColor: '#EEEEEE' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  seeAll: { fontSize: 12, color: colors.secondary, fontWeight: '600' },
});

export default NGODashboard;
