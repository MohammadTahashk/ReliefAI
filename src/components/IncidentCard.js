import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import StatusBadge from './StatusBadge';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { timeAgo, getDisasterIcon, getPriorityColor } from '../utils/helpers';

const IncidentCard = ({ incident, onPress }) => {
  const priorityColor = getPriorityColor(incident.priority);
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.82}>
      <Card style={styles.card}>
        <View style={[styles.strip, { backgroundColor: priorityColor }]} />
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View style={styles.typeRow}>
              <Text style={styles.typeIcon}>{getDisasterIcon(incident.disasterType)}</Text>
              <Text style={styles.disasterType}>{incident.disasterType}</Text>
            </View>
            <StatusBadge status={incident.status} size="sm" />
          </View>
          <Text style={styles.victimName}>{incident.victimName}</Text>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={11} color={colors.textSecondary} />
            <Text style={styles.infoText} numberOfLines={1}>{incident.location}</Text>
          </View>
          {incident.note
            ? <Text style={styles.note} numberOfLines={1}>{incident.note}</Text>
            : null}
          <View style={styles.footer}>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={10} color={colors.textLight} />
              <Text style={styles.timeText}>{timeAgo(incident.createdAt)}</Text>
            </View>
            {incident.assignedTeam && (
              <View style={styles.infoRow}>
                <Ionicons name="people-outline" size={10} color={colors.secondary} />
                <Text style={styles.teamText}>{incident.assignedTeam}</Text>
              </View>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { marginBottom: spacing.sm, padding: 0, overflow: 'hidden', flexDirection: 'row' },
  strip: { width: 3, borderTopLeftRadius: 14, borderBottomLeftRadius: 14 },
  content: { flex: 1, padding: spacing.md },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  typeIcon: { fontSize: 13 },
  disasterType: { ...typography.subtitle2, color: colors.textPrimary },
  victimName: { ...typography.subtitle1, color: colors.textPrimary, marginBottom: 3 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 2 },
  infoText: { ...typography.caption, color: colors.textSecondary, flex: 1 },
  note: { ...typography.caption, color: colors.textSecondary, marginTop: 3, fontStyle: 'italic' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  timeText: { ...typography.caption, color: colors.textLight },
  teamText: { ...typography.caption, color: colors.secondary },
});

export default IncidentCard;
