import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';
import { mockEmergencyContacts } from '../../data/mockData';
import { colors } from '../../theme/colors';

const EmergencyContactsScreen = () => {
  const insets = useSafeAreaInsets();
  const call = (number, name) => Alert.alert(`Call ${name}?`, number, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Call', onPress: () => Linking.openURL(`tel:${number}`) },
  ]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Ionicons name="call" size={18} color={colors.secondary} />
        <Text style={styles.headerTitle}>Emergency Contacts</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.alertBanner}>
          <Ionicons name="alert-circle" size={15} color={colors.primary} />
          <Text style={styles.alertText}>Life-threatening emergency? Call <Text style={{ fontWeight: '800' }}>112</Text> immediately.</Text>
        </View>
        <Text style={styles.sectionLabel}>National Helplines</Text>
        {mockEmergencyContacts.map(c => (
          <Card key={c.id} style={styles.contactCard}>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>{c.icon}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{c.name}</Text>
                <Text style={styles.contactNumber}>{c.number}</Text>
              </View>
              <TouchableOpacity style={styles.callBtn} onPress={() => call(c.number, c.name)}>
                <Ionicons name="call" size={15} color="#fff" />
              </TouchableOpacity>
            </View>
          </Card>
        ))}
        <Text style={styles.note}>Tap any contact to call directly.</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  alertBanner: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#FFF5F5', borderRadius: 10, padding: 10, marginBottom: 14, borderWidth: 1, borderColor: '#FFCDD2' },
  alertText: { fontSize: 12, color: colors.primary, flex: 1, fontWeight: '600' },
  sectionLabel: { fontSize: 10, color: '#9E9E9E', fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 },
  contactCard: { marginBottom: 8 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  contactIcon: { fontSize: 22 },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 13, fontWeight: '600', color: '#212121' },
  contactNumber: { fontSize: 15, fontWeight: '700', color: colors.secondary, marginTop: 1 },
  callBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.success, justifyContent: 'center', alignItems: 'center' },
  note: { fontSize: 11, color: '#BDBDBD', textAlign: 'center', marginTop: 10 },
});

export default EmergencyContactsScreen;
