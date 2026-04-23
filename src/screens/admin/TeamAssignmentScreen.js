import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { incidentService } from '../../services/incidentService';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';

const TEAMS = [
  { id: 't1', name: 'NDRF Team Alpha',      members: 8,  status: 'available', skills: ['Search & Rescue', 'First Aid'],    distance: '2.3 km' },
  { id: 't2', name: 'SDRF Team Beta',       members: 6,  status: 'available', skills: ['Medical', 'Evacuation'],           distance: '4.1 km' },
  { id: 't3', name: 'Medical Team Gamma',   members: 4,  status: 'busy',      skills: ['Medical', 'Trauma Care'],          distance: '5.8 km' },
  { id: 't4', name: 'Flood Response Delta', members: 10, status: 'available', skills: ['Flood Rescue', 'Boat Operations'], distance: '3.2 km' },
];

const ETAS = [
  { label: '15–30 min', min: 15, max: 30 },
  { label: '30–60 min', min: 30, max: 60 },
  { label: '45–90 min', min: 45, max: 90 },
  { label: '1–2 hours', min: 60, max: 120 },
];

const TeamAssignmentScreen = ({ route, navigation }) => {
  const { incidentId } = route.params || {};
  const insets = useSafeAreaInsets();
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedEta, setSelectedEta] = useState(ETAS[0]);
  const [assigning, setAssigning] = useState(false);

  const handleAssign = async () => {
    if (!selectedTeam) { Alert.alert('Select a Team', 'Please select a rescue team.'); return; }
    Alert.alert('Confirm', `Assign ${selectedTeam.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Assign', onPress: async () => {
        setAssigning(true);
        await incidentService.assignTeam(incidentId, selectedTeam.name, selectedEta.min, selectedEta.max);
        setAssigning(false);
        Alert.alert('Assigned!', `${selectedTeam.name} assigned.`, [{ text: 'OK', onPress: () => navigation.goBack() }]);
      }},
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#212121" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Assign Team</Text>
        <View style={{ width: 22 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>Available Teams</Text>
        {TEAMS.map(team => (
          <TouchableOpacity key={team.id} onPress={() => team.status === 'available' && setSelectedTeam(team)} activeOpacity={team.status === 'available' ? 0.8 : 1}>
            <Card style={[styles.teamCard, selectedTeam?.id === team.id && styles.teamCardSelected, team.status === 'busy' && styles.teamCardBusy]}>
              <View style={styles.teamHeader}>
                <View style={[styles.teamAvatar, { backgroundColor: selectedTeam?.id === team.id ? colors.secondary : '#F5F5F5' }]}>
                  <Ionicons name="people" size={17} color={selectedTeam?.id === team.id ? '#fff' : '#9E9E9E'} />
                </View>
                <View style={styles.teamInfo}>
                  <Text style={styles.teamName}>{team.name}</Text>
                  <Text style={styles.teamMembers}>{team.members} members · {team.distance}</Text>
                </View>
                <View style={styles.teamStatus}>
                  <View style={[styles.statusDot, { backgroundColor: team.status === 'available' ? colors.success : colors.warning }]} />
                  <Text style={[styles.statusText, { color: team.status === 'available' ? colors.success : colors.warning }]}>{team.status}</Text>
                </View>
              </View>
              <View style={styles.skillsRow}>
                {team.skills.map(s => (
                  <View key={s} style={styles.skillChip}><Text style={styles.skillText}>{s}</Text></View>
                ))}
              </View>
              {selectedTeam?.id === team.id && (
                <View style={styles.selectedRow}>
                  <Ionicons name="checkmark-circle" size={13} color={colors.secondary} />
                  <Text style={styles.selectedText}>Selected</Text>
                </View>
              )}
            </Card>
          </TouchableOpacity>
        ))}

        <Text style={styles.sectionTitle}>Estimated Arrival</Text>
        <View style={styles.etaRow}>
          {ETAS.map(eta => (
            <TouchableOpacity key={eta.label} style={[styles.etaChip, selectedEta.label === eta.label && styles.etaChipActive]} onPress={() => setSelectedEta(eta)}>
              <Text style={[styles.etaText, selectedEta.label === eta.label && styles.etaTextActive]}>{eta.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="Confirm Assignment" onPress={handleAssign} loading={assigning} disabled={!selectedTeam}
          icon={<Ionicons name="people" size={15} color="#fff" />} style={styles.assignBtn} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#9E9E9E', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8, marginTop: 4 },
  teamCard: { marginBottom: 8 },
  teamCardSelected: { borderColor: colors.secondary, borderWidth: 1.5 },
  teamCardBusy: { opacity: 0.55 },
  teamHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  teamAvatar: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  teamInfo: { flex: 1 },
  teamName: { fontSize: 13, fontWeight: '600', color: '#212121' },
  teamMembers: { fontSize: 11, color: '#9E9E9E', marginTop: 1 },
  teamStatus: { alignItems: 'center', gap: 2 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: 10, fontWeight: '600', textTransform: 'capitalize' },
  skillsRow: { flexDirection: 'row', gap: 5 },
  skillChip: { paddingHorizontal: 8, paddingVertical: 2, backgroundColor: '#E3F2FD', borderRadius: 10 },
  skillText: { fontSize: 10, color: colors.secondary },
  selectedRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#EEEEEE' },
  selectedText: { fontSize: 11, color: colors.secondary, fontWeight: '600' },
  etaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  etaChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0E0E0', backgroundColor: '#fff' },
  etaChipActive: { borderColor: colors.secondary, backgroundColor: '#E3F2FD' },
  etaText: { fontSize: 12, color: '#757575', fontWeight: '600' },
  etaTextActive: { color: colors.secondary },
  assignBtn: { marginTop: 4 },
});

export default TeamAssignmentScreen;
