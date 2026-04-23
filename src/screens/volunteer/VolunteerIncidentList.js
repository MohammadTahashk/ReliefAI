import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIncidents } from '../../hooks/useIncidents';
import IncidentCard from '../../components/IncidentCard';
import LoadingOverlay from '../../components/LoadingOverlay';
import EmptyState from '../../components/EmptyState';
import { colors } from '../../theme/colors';

const FILTERS = ['all', 'assigned', 'approaching', 'resolved'];

const VolunteerIncidentList = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('all');
  const { incidents, loading, refetch } = useIncidents(filter);
  const mine = incidents.filter(i => i.assignedTeam === 'NDRF Team Alpha' || i.assignedTeam === 'SDRF Team Beta');

  if (loading) return <LoadingOverlay message="Loading..." />;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Ionicons name="list" size={18} color={colors.secondary} />
        <Text style={styles.headerTitle}>My Incidents</Text>
      </View>
      <View style={styles.filterRow}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f} style={[styles.tab, filter === f && styles.tabActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.tabText, filter === f && styles.tabTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={mine} keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <IncidentCard incident={item} onPress={() => navigation.navigate('VolunteerIncidentDetail', { incidentId: item.id })} />
        )}
        contentContainerStyle={styles.list}
        onRefresh={refetch} refreshing={loading}
        ListEmptyComponent={<EmptyState icon="list-outline" title="No incidents" message="No incidents match this filter." />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE', gap: 6 },
  tab: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0' },
  tabActive: { backgroundColor: colors.secondary, borderColor: colors.secondary },
  tabText: { fontSize: 11, color: '#757575', fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  list: { padding: 12, paddingBottom: 32 },
});

export default VolunteerIncidentList;
