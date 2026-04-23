import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIncident } from '../../hooks/useIncidents';
import LoadingOverlay from '../../components/LoadingOverlay';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import { colors } from '../../theme/colors';
import { formatDate, getDisasterIcon } from '../../utils/helpers';

const STEPS = [
  { key: 'pending',    label: 'SOS Received',    icon: 'radio-button-on', msg: 'SOS received. Locating nearest available team.' },
  { key: 'assigned',   label: 'Team Assigned',   icon: 'person-add',      msg: 'Help assigned. A rescue team is on the way.' },
  { key: 'approaching',label: 'Approaching',     icon: 'navigate',        msg: 'Rescue team is in your area. Make yourself visible.' },
  { key: 'resolved',   label: 'Resolved',        icon: 'checkmark-circle',msg: 'Incident resolved. You are safe.' },
];
const ORDER = ['pending', 'assigned', 'approaching', 'resolved'];

const IncidentTrackingScreen = ({ route, navigation }) => {
  const { incidentId } = route.params || {};
  const { incident, loading } = useIncident(incidentId);
  const insets = useSafeAreaInsets();

  if (loading) return <LoadingOverlay message="Loading..." />;
  if (!incident) return <View style={styles.container}><Text style={styles.err}>Not found.</Text></View>;

  const curIdx = ORDER.indexOf(incident.status);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#212121" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Rescue Tracking</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Summary */}
        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.disasterIcon}>{getDisasterIcon(incident.disasterType)}</Text>
            <View style={styles.summaryInfo}>
              <Text style={styles.disasterType}>{incident.disasterType}</Text>
              <Text style={styles.incId}>#{incident.id}</Text>
            </View>
            <StatusBadge status={incident.status} />
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={13} color="#9E9E9E" />
            <Text style={styles.detailText}>{incident.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={13} color="#9E9E9E" />
            <Text style={styles.detailText}>{formatDate(incident.createdAt)}</Text>
          </View>
          {incident.note && <Text style={styles.note}>"{incident.note}"</Text>}
        </Card>

        {/* ETA */}
        {(incident.status === 'assigned' || incident.status === 'approaching') && (
          <Card style={styles.etaCard}>
            <View style={styles.etaRow}>
              <Ionicons name="time" size={18} color={colors.secondary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.etaLabel}>Estimated Arrival</Text>
                <Text style={styles.etaValue}>
                  {incident.status === 'approaching' ? 'Team is nearby!' : `${incident.etaMin}–${incident.etaMax} min`}
                </Text>
              </View>
            </View>
            {incident.assignedTeam && (
              <View style={styles.teamRow}>
                <Ionicons name="people" size={13} color="#9E9E9E" />
                <Text style={styles.teamText}>{incident.assignedTeam}</Text>
              </View>
            )}
          </Card>
        )}

        {/* Timeline */}
        <Text style={styles.sectionTitle}>Rescue Timeline</Text>
        <Card>
          {STEPS.map((step, i) => {
            const si = ORDER.indexOf(step.key);
            const done = si <= curIdx;
            const current = si === curIdx;
            return (
              <View key={step.key} style={styles.timelineItem}>
                {i < STEPS.length - 1 && (
                  <View style={[styles.connector, done && i < curIdx && styles.connectorDone]} />
                )}
                <View style={[styles.stepDot, done && styles.stepDotDone, current && styles.stepDotCurrent]}>
                  <Ionicons name={done ? step.icon : 'ellipse-outline'} size={14} color={done ? '#fff' : '#BDBDBD'} />
                </View>
                <View style={styles.stepContent}>
                  <Text style={[styles.stepLabel, done && styles.stepLabelDone]}>{step.label}</Text>
                  {current && <Text style={styles.stepMsg}>{step.msg}</Text>}
                </View>
              </View>
            );
          })}
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  summaryCard: { marginBottom: 10 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  disasterIcon: { fontSize: 26 },
  summaryInfo: { flex: 1 },
  disasterType: { fontSize: 14, fontWeight: '600', color: '#212121' },
  incId: { fontSize: 11, color: '#9E9E9E' },
  divider: { height: 1, backgroundColor: '#EEEEEE', marginBottom: 8 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  detailText: { fontSize: 12, color: '#757575', flex: 1 },
  note: { fontSize: 12, color: '#757575', fontStyle: 'italic', marginTop: 6 },
  etaCard: { marginBottom: 10, backgroundColor: '#E3F2FD', borderColor: '#90CAF9' },
  etaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  etaLabel: { fontSize: 11, color: colors.secondary },
  etaValue: { fontSize: 15, fontWeight: '700', color: colors.secondary },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  teamText: { fontSize: 12, color: '#757575' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#212121', marginBottom: 8 },
  timelineItem: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8, position: 'relative' },
  connector: { position: 'absolute', left: 14, top: 30, width: 2, height: 26, backgroundColor: '#E0E0E0', zIndex: 0 },
  connectorDone: { backgroundColor: colors.success },
  stepDot: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E0E0E0', justifyContent: 'center', alignItems: 'center', marginRight: 12, zIndex: 1 },
  stepDotDone: { backgroundColor: colors.success },
  stepDotCurrent: { backgroundColor: colors.secondary },
  stepContent: { flex: 1, paddingTop: 5 },
  stepLabel: { fontSize: 13, fontWeight: '600', color: '#BDBDBD' },
  stepLabelDone: { color: '#212121' },
  stepMsg: { fontSize: 12, color: colors.secondary, marginTop: 3, fontStyle: 'italic' },
  err: { fontSize: 14, color: '#9E9E9E', textAlign: 'center', marginTop: 40 },
});

export default IncidentTrackingScreen;
