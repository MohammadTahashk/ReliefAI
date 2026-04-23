import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIncident } from '../../hooks/useIncidents';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import LoadingOverlay from '../../components/LoadingOverlay';
import { colors } from '../../theme/colors';
import { formatDate, getDisasterIcon, getPriorityColor } from '../../utils/helpers';

const NGOIncidentDetail = ({ route, navigation }) => {
  const { incidentId } = route.params || {};
  const { incident, loading } = useIncident(incidentId);
  const insets = useSafeAreaInsets();

  if (loading) return <LoadingOverlay message="Loading..." />;
  if (!incident) return null;

  const priorityColor = getPriorityColor(incident.priority);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#212121" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Incident #{incident.id}</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Priority banner */}
        <View style={[styles.priorityBanner, { backgroundColor: priorityColor }]}>
          <Ionicons name="alert-circle" size={13} color="#fff" />
          <Text style={styles.priorityText}>{incident.priority?.toUpperCase()} PRIORITY — {incident.disasterType}</Text>
        </View>

        <Card style={styles.statusCard}>
          <View style={styles.statusRow}>
            <Text style={styles.disasterIcon}>{getDisasterIcon(incident.disasterType)}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.disasterType}>{incident.disasterType}</Text>
              <Text style={styles.reportedAt}>{formatDate(incident.createdAt)}</Text>
            </View>
            <StatusBadge status={incident.status} />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Victim Details</Text>
        <Card style={styles.infoCard}>
          {[
            { icon: 'person-outline',   label: 'Name',     value: incident.victimName },
            { icon: 'call-outline',     label: 'Phone',    value: incident.phone, link: `tel:${incident.phone}` },
            { icon: 'location-outline', label: 'Location', value: incident.location },
          ].map(item => (
            <View key={item.label} style={styles.infoRow}>
              <Ionicons name={item.icon} size={14} color="#9E9E9E" />
              <Text style={styles.infoLabel}>{item.label}</Text>
              {item.link
                ? <TouchableOpacity onPress={() => Linking.openURL(item.link)}><Text style={[styles.infoValue, styles.link]}>{item.value}</Text></TouchableOpacity>
                : <Text style={styles.infoValue}>{item.value}</Text>}
            </View>
          ))}
        </Card>

        {incident.note && (
          <Card style={styles.noteCard}>
            <Text style={styles.noteLabel}>Victim's Note</Text>
            <Text style={styles.noteText}>"{incident.note}"</Text>
          </Card>
        )}

        <Text style={styles.sectionTitle}>Assignment</Text>
        <Card style={styles.assignCard}>
          {incident.assignedTeam
            ? <>
                <View style={styles.assignRow}>
                  <Ionicons name="people" size={15} color={colors.secondary} />
                  <Text style={styles.assignTeam}>{incident.assignedTeam}</Text>
                </View>
                {incident.etaMin && <Text style={styles.etaText}>ETA: {incident.etaMin}–{incident.etaMax} min</Text>}
              </>
            : <Text style={styles.noAssign}>No team assigned yet</Text>
          }
        </Card>

        <View style={styles.actions}>
          <Button title="Assign Team" onPress={() => navigation.navigate('TeamAssignment', { incidentId: incident.id })}
            variant={incident.assignedTeam ? 'outline' : 'primary'}
            icon={<Ionicons name="people" size={15} color={incident.assignedTeam ? colors.primary : '#fff'} />} />
          <Button title="View on Map" variant="secondary" style={{ backgroundColor: colors.secondary }}
            onPress={() => Linking.openURL(`https://maps.google.com/?q=${incident.latitude},${incident.longitude}`)}
            icon={<Ionicons name="navigate" size={15} color="#fff" />} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  priorityBanner: { flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 10, padding: 10, marginBottom: 10 },
  priorityText: { fontSize: 11, color: '#fff', fontWeight: '700', letterSpacing: 0.8 },
  statusCard: { marginBottom: 10 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  disasterIcon: { fontSize: 26 },
  disasterType: { fontSize: 14, fontWeight: '600', color: '#212121' },
  reportedAt: { fontSize: 11, color: '#9E9E9E' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6, marginTop: 4 },
  infoCard: { marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  infoLabel: { fontSize: 11, color: '#9E9E9E', width: 65 },
  infoValue: { fontSize: 13, color: '#212121', flex: 1 },
  link: { color: colors.secondary, fontWeight: '600' },
  noteCard: { marginBottom: 10, backgroundColor: '#F5F5F5' },
  noteLabel: { fontSize: 10, color: '#9E9E9E', fontWeight: '600', marginBottom: 3 },
  noteText: { fontSize: 12, color: '#757575', fontStyle: 'italic', lineHeight: 18 },
  assignCard: { marginBottom: 12 },
  assignRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 3 },
  assignTeam: { fontSize: 14, fontWeight: '600', color: colors.secondary },
  etaText: { fontSize: 12, color: '#757575' },
  noAssign: { fontSize: 12, color: '#BDBDBD', fontStyle: 'italic' },
  actions: { gap: 8 },
});

export default NGOIncidentDetail;
