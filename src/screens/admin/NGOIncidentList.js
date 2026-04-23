import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useIncidents } from '../../hooks/useIncidents';
import IncidentCard from '../../components/IncidentCard';
import LoadingOverlay from '../../components/LoadingOverlay';
import EmptyState from '../../components/EmptyState';
import { colors } from '../../theme/colors';

const FILTERS = ['all', 'pending', 'assigned', 'approaching', 'resolved'];

const NGOIncidentList = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const { incidents, loading, refetch } = useIncidents(filter);

  const filtered = incidents.filter(i =>
    i.victimName.toLowerCase().includes(search.toLowerCase()) ||
    i.disasterType.toLowerCase().includes(search.toLowerCase()) ||
    i.location.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingOverlay message="Loading..." />;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Incidents</Text>
        <View style={styles.countBadge}><Text style={styles.countText}>{filtered.length}</Text></View>
      </View>
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={15} color="#BDBDBD" />
        <TextInput style={styles.searchInput} value={search} onChangeText={setSearch} placeholder="Search..." placeholderTextColor="#BDBDBD" />
        {search ? <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={15} color="#BDBDBD" /></TouchableOpacity> : null}
      </View>
      <View style={styles.filterRow}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f} style={[styles.tab, filter === f && styles.tabActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.tabText, filter === f && styles.tabTextActive]}>{f.charAt(0).toUpperCase() + f.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filtered} keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <IncidentCard incident={item} onPress={() => navigation.navigate('NGOIncidentDetail', { incidentId: item.id })} />
        )}
        contentContainerStyle={styles.list}
        onRefresh={refetch} refreshing={loading}
        ListEmptyComponent={<EmptyState icon="search-outline" title="No incidents found" message="Try adjusting your search or filter." />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE', gap: 8 },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121', flex: 1 },
  countBadge: { backgroundColor: colors.secondary, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  countText: { fontSize: 11, color: '#fff', fontWeight: '700' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE', paddingHorizontal: 14, paddingVertical: 8, gap: 7 },
  searchInput: { flex: 1, fontSize: 13, color: '#212121', paddingVertical: 4 },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE', gap: 6 },
  tab: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E0E0E0' },
  tabActive: { backgroundColor: colors.secondary, borderColor: colors.secondary },
  tabText: { fontSize: 11, color: '#757575', fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  list: { padding: 12, paddingBottom: 32 },
});

export default NGOIncidentList;
