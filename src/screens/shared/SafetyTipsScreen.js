import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';
import { mockSafetyTips } from '../../data/mockData';
import { colors } from '../../theme/colors';

const SafetyTipsScreen = () => {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(null);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={18} color={colors.success} />
        <Text style={styles.headerTitle}>Safety Tips</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.intro}>Know what to do before, during, and after a disaster.</Text>
        {mockSafetyTips.map(tip => (
          <Card key={tip.id} style={styles.card}>
            <TouchableOpacity style={styles.cardHeader} onPress={() => setExpanded(expanded === tip.id ? null : tip.id)} activeOpacity={0.8}>
              <Text style={styles.tipIcon}>{tip.icon}</Text>
              <View style={styles.tipTitleWrap}>
                <Text style={styles.tipCategory}>{tip.category}</Text>
                <Text style={styles.tipTitle}>{tip.title}</Text>
              </View>
              <Ionicons name={expanded === tip.id ? 'chevron-up' : 'chevron-down'} size={16} color="#9E9E9E" />
            </TouchableOpacity>
            {expanded === tip.id && (
              <View style={styles.tipsWrap}>
                <View style={styles.divider} />
                {tip.tips.map((t, i) => (
                  <View key={i} style={styles.tipRow}>
                    <View style={styles.bullet} />
                    <Text style={styles.tipText}>{t}</Text>
                  </View>
                ))}
              </View>
            )}
          </Card>
        ))}
        <Card style={styles.reminderCard}>
          <Text style={styles.reminderTitle}>📱 Be Prepared</Text>
          <Text style={styles.reminderText}>Keep your phone charged, have an emergency bag ready, and know your nearest shelter.</Text>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EEEEEE' },
  headerTitle: { fontSize: 15, fontWeight: '700', color: '#212121' },
  scroll: { padding: 12, paddingBottom: 32 },
  intro: { fontSize: 12, color: '#757575', marginBottom: 10, lineHeight: 18 },
  card: { marginBottom: 8 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  tipIcon: { fontSize: 22 },
  tipTitleWrap: { flex: 1 },
  tipCategory: { fontSize: 10, color: '#9E9E9E', fontWeight: '600', letterSpacing: 0.8, textTransform: 'uppercase' },
  tipTitle: { fontSize: 13, fontWeight: '600', color: '#212121' },
  divider: { height: 1, backgroundColor: '#EEEEEE', marginVertical: 8 },
  tipsWrap: {},
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  bullet: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.primary, marginTop: 6 },
  tipText: { fontSize: 12, color: '#212121', flex: 1, lineHeight: 18 },
  reminderCard: { marginTop: 4, backgroundColor: '#FFF8E1', borderColor: '#FFE082' },
  reminderTitle: { fontSize: 13, fontWeight: '700', color: '#795548', marginBottom: 4 },
  reminderText: { fontSize: 12, color: '#795548', lineHeight: 18 },
});

export default SafetyTipsScreen;
