import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { mockNotifications } from '../../data/mockData';
import Card from '../../components/Card';
import { colors } from '../../theme/colors';
import { timeAgo } from '../../utils/helpers';

const TYPE_CONFIG = {
  sos_received: { icon: 'radio-button-on', color: colors.primary,   bg: '#FFF5F5' },
  team_assigned:{ icon: 'person-add',      color: colors.secondary, bg: '#E3F2FD' },
  approaching:  { icon: 'navigate',        color: '#7B1FA2',        bg: '#F3E5F5' },
  resolved:     { icon: 'checkmark-circle',color: colors.success,   bg: '#E8F5E9' },
};

const NotificationsScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={22} color="#212121" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 22 }} />
      </View>
      <FlatList
        data={mockNotifications}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const cfg = TYPE_CONFIG[item.type] || TYPE_CONFIG.sos_received;
          return (
            <Card style={[styles.card, !item.read && styles.unread]}>
              <View style={styles.row}>
                <View style={[styles.icon, { backgroundColor: cfg.bg }]}>
                  <Ionicons name={cfg.icon} size={17} color={cfg.color} />
                </View>
                <View style={styles.content}>
                  <Text style={styles.msg}>{item.message}</Text>
                  <Text style={styles.time}>{timeAgo(item.timestamp)}</Text>
                </View>
                {!item.read && <View style={styles.dot} />}
              </View>
            </Card>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={40} color="#BDBDBD" />
            <Text style={styles.emptyText}>No notifications</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  list: { padding: 12, paddingBottom: 32 },
  card: { marginBottom: 8 },
  unread: { borderLeftWidth: 3, borderLeftColor: colors.primary },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  icon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1 },
  msg:  { fontSize: 12, color: '#212121', lineHeight: 17 },
  time: { fontSize: 11, color: '#BDBDBD', marginTop: 3 },
  dot:  { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary, marginTop: 5 },
  empty: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyText: { fontSize: 13, color: '#9E9E9E' },
});

export default NotificationsScreen;
