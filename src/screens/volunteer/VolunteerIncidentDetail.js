import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIncident } from '../../hooks/useIncidents';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import LoadingOverlay from '../../components/LoadingOverlay';
import { colors } from '../../theme/colors';
import { formatDate, getDisasterIcon } from '../../utils/helpers';

const VolunteerIncidentDetail = ({ route, navigation }) => {
  const { incidentId } = route.params || {};
  const { incident, loading, updateStatus } = useIncident(incidentId);
  const insets = useSafeAreaInsets();
  const [updating, setUpdating] = useState(false);

  if (loading) return <LoadingOverlay message="Loading..." />;
  if (!incident) return null;

  const doUpdate = (status, label) => Alert.alert(`Mark as ${label}?`, '', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Confirm', onPress: async () => {
      setUpdating(true);
      await updateStatus(status);
      setUpdating(false);
      Alert.alert('Updated', `Marked as ${label}.`);
    }},
  ]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#212121" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Incident Detail</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.topCard}>
          <View style={styles.topRow}>
            <Text style={styles.disasterIcon}>{getDisasterIcon(incident.disasterType)}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.disasterType}>{incident.disasterType}</Text>
              <Text style={styles.incId}>#{incident.id}</Text>
            </View>
            <StatusBadge status={incident.status} />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Victim</Text>
        <Card style={styles.infoCard}>
          {[
            { icon: 'person-outline',   label: 'Name',     value: incident.victimName },
            { icon: 'call-outline',     label: 'Phone',    value: incident.phone, link: `tel:${incident.phone}` },
            { icon: 'time-outline',     label: 'Reported', value: formatDate(incident.createdAt) },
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

        <Text style={styles.sectionTitle}>Location</Text>
        <Card style={styles.infoCard}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={15} color={colors.primary} />
            <Text style={styles.locationText}>{incident.location}</Text>
          </View>
          <TouchableOpacity style={styles.mapsBtn} onPress={() => Linking.openURL(`https://maps.google.com/?q=${incident.latitude},${incident.longitude}`)}>
            <Ionicons name="navigate" size={13} color={colors.secondary} />
            <Text style={styles.mapsBtnText}>Open in Maps</Text>
          </TouchableOpacity>
        </Card>

        {incident.note && (
          <Card style={styles.noteCard}>
            <Text style={styles.noteText}>"{incident.note}"</Text>
          </Card>
        )}

        {incident.status !== 'resolved' && (
          <View style={styles.actions}>
            {incident.status === 'pending' && (
              <Button title="Accept Task" onPress={() => doUpdate('assigned', 'Assigned')} loading={updating} icon={<Ionicons name="person-add" size={15} color="#fff" />} />
            )}
            {incident.status === 'assigned' && (
              <Button title="Mark Approaching" variant="secondary" onPress={() => doUpdate('approaching', 'Approaching')} loading={updating} icon={<Ionicons name="navigate" size={15} color="#fff" />} />
            )}
            {(incident.status === 'assigned' || incident.status === 'approaching') && (
              <Button title="Mark Resolved" onPress={() => doUpdate('resolved', 'Resolved')} loading={updating} style={{ backgroundColor: colors.success }} icon={<Ionicons name="checkmark-circle" size={15} color="#fff" />} />
            )}
          </View>
        )}

        {incident.status === 'resolved' && (
          <Card style={styles.resolvedCard}>
            <Ionicons name="checkmark-circle" size={22} color={colors.success} />
            <Text style={styles.resolvedText}>Incident resolved.</Text>
          </Card>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  topCard: { marginBottom: 10 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  disasterIcon: { fontSize: 26 },
  disasterType: { fontSize: 14, fontWeight: '600', color: '#212121' },
  incId: { fontSize: 11, color: '#9E9E9E' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6, marginTop: 4 },
  infoCard: { marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  infoLabel: { fontSize: 11, color: '#9E9E9E', width: 65 },
  infoValue: { fontSize: 13, color: '#212121', flex: 1 },
  link: { color: colors.secondary, fontWeight: '600' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 6 },
  locationText: { fontSize: 13, color: '#212121', flex: 1 },
  mapsBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#EEEEEE' },
  mapsBtnText: { fontSize: 12, color: colors.secondary, fontWeight: '600' },
  noteCard: { marginBottom: 10, backgroundColor: '#F5F5F5' },
  noteText: { fontSize: 12, color: '#757575', fontStyle: 'italic', lineHeight: 18 },
  actions: { gap: 8, marginTop: 4 },
  resolvedCard: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#E8F5E9', borderColor: '#A5D6A7', marginTop: 8 },
  resolvedText: { fontSize: 14, fontWeight: '600', color: colors.success },
});

export default VolunteerIncidentDetail;
